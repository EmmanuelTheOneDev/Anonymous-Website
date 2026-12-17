-- Anon phones/gadgets V1 schema
-- Source-of-truth: admin dashboard + Supabase DB. Public reads only published+available products.

create extension if not exists pgcrypto;

do $$ begin
  create type publication_status as enum ('draft', 'published');
exception when duplicate_object then null; end $$;

do $$ begin
  create type availability_status as enum ('available', 'reserved', 'sold', 'unavailable');
exception when duplicate_object then null; end $$;

do $$ begin
  create type pricing_mode as enum ('fixed', 'negotiable', 'price_on_request');
exception when duplicate_object then null; end $$;

do $$ begin
  create type service_request_type as enum ('swap', 'source', 'repair');
exception when duplicate_object then null; end $$;

do $$ begin
  create type service_request_status as enum ('prepared', 'handoff_initiated', 'contacted', 'closed');
exception when duplicate_object then null; end $$;

create table if not exists public.admin_profiles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  display_name text,
  role text not null default 'admin' check (role in ('admin')),
  created_at timestamptz not null default now()
);

create table if not exists public.categories (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  sort_order int not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

insert into public.categories (name, slug, sort_order)
values ('Phone', 'phone', 1), ('Gadget', 'gadget', 2)
on conflict (slug) do nothing;

create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  category_id uuid references public.categories(id) on delete set null,
  brand text,
  model text,
  description text,
  specifications jsonb not null default '{}'::jsonb,
  condition_label text not null default 'Used',
  pricing_mode pricing_mode not null default 'price_on_request',
  price_amount integer check (price_amount is null or price_amount >= 0),
  currency_code text not null default 'NGN',
  publication_status publication_status not null default 'draft',
  availability_status availability_status not null default 'available',
  created_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint products_fixed_price_requires_amount
    check (pricing_mode <> 'fixed' or price_amount is not null)
);

create table if not exists public.product_images (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products(id) on delete cascade,
  storage_path text not null,
  public_url text,
  alt_text text,
  sort_order int not null default 0,
  is_cover boolean not null default false,
  created_at timestamptz not null default now()
);

create index if not exists product_images_product_id_idx on public.product_images(product_id);

create table if not exists public.site_settings (
  id boolean primary key default true check (id = true),
  brand_name text not null default 'Anonymous phones/gadgets',
  whatsapp_number text not null default '+2348127934591',
  currency_code text not null default 'NGN',
  address text default E'23, Ola Ayeni street\nComputer village ikeja',
  opening_hours text,
  delivery_note text,
  updated_at timestamptz not null default now()
);

insert into public.site_settings (id) values (true) on conflict (id) do nothing;

-- Service request records are saved before WhatsApp handoff (owner-approved).
create table if not exists public.service_requests (
  id uuid primary key default gen_random_uuid(),
  type service_request_type not null,
  status service_request_status not null default 'prepared',
  customer_name text,
  customer_phone text,
  payload jsonb not null default '{}'::jsonb,
  whatsapp_message text,
  whatsapp_url text,
  internal_notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists service_requests_type_created_idx on public.service_requests(type, created_at desc);

-- Basic inspection record (simple V1).
create table if not exists public.device_inspections (
  id uuid primary key default gen_random_uuid(),
  service_request_id uuid references public.service_requests(id) on delete set null,
  device_label text not null,
  customer_name text,
  condition_notes text,
  faults_found text,
  inspection_notes text,
  inspected_by uuid references auth.users(id) on delete set null,
  inspected_at timestamptz not null default now(),
  created_at timestamptz not null default now()
);

-- Basic transaction record (simple V1). No online payments.
create table if not exists public.transactions (
  id uuid primary key default gen_random_uuid(),
  service_request_id uuid references public.service_requests(id) on delete set null,
  product_id uuid references public.products(id) on delete set null,
  inspection_id uuid references public.device_inspections(id) on delete set null,
  type text not null check (type in ('sale','swap','sourcing','repair')),
  status text not null default 'pending' check (status in ('pending','completed','cancelled')),
  amount_naira integer check (amount_naira is null or amount_naira >= 0),
  currency_code text not null default 'NGN',
  notes text,
  created_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create or replace function public.set_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end $$;

drop trigger if exists set_products_updated_at on public.products;
create trigger set_products_updated_at before update on public.products
for each row execute function public.set_updated_at();

drop trigger if exists set_service_requests_updated_at on public.service_requests;
create trigger set_service_requests_updated_at before update on public.service_requests
for each row execute function public.set_updated_at();

drop trigger if exists set_transactions_updated_at on public.transactions;
create trigger set_transactions_updated_at before update on public.transactions
for each row execute function public.set_updated_at();

-- Helper: admin check
create or replace function public.is_admin()
returns boolean language sql stable as $$
  select exists (
    select 1 from public.admin_profiles ap
    where ap.user_id = auth.uid() and ap.role = 'admin'
  );
$$;

-- RLS
alter table public.admin_profiles enable row level security;
alter table public.categories enable row level security;
alter table public.products enable row level security;
alter table public.product_images enable row level security;
alter table public.site_settings enable row level security;
alter table public.service_requests enable row level security;
alter table public.device_inspections enable row level security;
alter table public.transactions enable row level security;

-- admin_profiles: admin can read own profile; admins can read all (simple)
drop policy if exists "admin_profiles_select_own" on public.admin_profiles;
create policy "admin_profiles_select_own" on public.admin_profiles
for select using (auth.uid() = user_id or public.is_admin());

-- categories: public can read active categories; admin manage
drop policy if exists "categories_public_read" on public.categories;
create policy "categories_public_read" on public.categories
for select using (is_active = true);
drop policy if exists "categories_admin_all" on public.categories;
create policy "categories_admin_all" on public.categories
for all using (public.is_admin()) with check (public.is_admin());

-- products: public read only published+available; admin manage
drop policy if exists "products_public_read" on public.products;
create policy "products_public_read" on public.products
for select using (publication_status = 'published' and availability_status = 'available');
drop policy if exists "products_admin_all" on public.products;
create policy "products_admin_all" on public.products
for all using (public.is_admin()) with check (public.is_admin());

-- product_images: public read only for images of public products; admin manage
drop policy if exists "product_images_public_read" on public.product_images;
create policy "product_images_public_read" on public.product_images
for select using (
  exists (
    select 1 from public.products p
    where p.id = product_images.product_id
      and p.publication_status = 'published'
      and p.availability_status = 'available'
  )
);
drop policy if exists "product_images_admin_all" on public.product_images;
create policy "product_images_admin_all" on public.product_images
for all using (public.is_admin()) with check (public.is_admin());

-- site_settings: public read, admin manage
drop policy if exists "site_settings_public_read" on public.site_settings;
create policy "site_settings_public_read" on public.site_settings
for select using (true);
drop policy if exists "site_settings_admin_all" on public.site_settings;
create policy "site_settings_admin_all" on public.site_settings
for all using (public.is_admin()) with check (public.is_admin());

-- service_requests: no public read; inserts happen via server (service role) or admin; admin manage
drop policy if exists "service_requests_admin_all" on public.service_requests;
create policy "service_requests_admin_all" on public.service_requests
for all using (public.is_admin()) with check (public.is_admin());

-- inspections/transactions: admin only
drop policy if exists "device_inspections_admin_all" on public.device_inspections;
create policy "device_inspections_admin_all" on public.device_inspections
for all using (public.is_admin()) with check (public.is_admin());

drop policy if exists "transactions_admin_all" on public.transactions;
create policy "transactions_admin_all" on public.transactions
for all using (public.is_admin()) with check (public.is_admin());

-- Storage bucket for product images (run in Supabase SQL editor as needed)
insert into storage.buckets (id, name, public)
values ('product-images', 'product-images', true)
on conflict (id) do nothing;

-- Storage policies (storage.objects RLS is enabled by Supabase)
drop policy if exists "product_images_public_read_storage" on storage.objects;
create policy "product_images_public_read_storage" on storage.objects
for select using (bucket_id = 'product-images');

drop policy if exists "product_images_admin_insert_storage" on storage.objects;
create policy "product_images_admin_insert_storage" on storage.objects
for insert with check (bucket_id = 'product-images' and public.is_admin());

drop policy if exists "product_images_admin_update_storage" on storage.objects;
create policy "product_images_admin_update_storage" on storage.objects
for update using (bucket_id = 'product-images' and public.is_admin());

drop policy if exists "product_images_admin_delete_storage" on storage.objects;
create policy "product_images_admin_delete_storage" on storage.objects
for delete using (bucket_id = 'product-images' and public.is_admin());

-- Table grants: publishable/anon keys can read public catalog data; signed-in
-- admins can write, with RLS above enforcing the admin-only restriction.
grant usage on schema public to anon, authenticated;
grant select on public.categories, public.products, public.product_images, public.site_settings to anon, authenticated;
grant all on public.admin_profiles, public.categories, public.products, public.product_images,
  public.site_settings, public.service_requests, public.device_inspections, public.transactions
  to authenticated;
grant usage on schema public to service_role;
grant all on public.admin_profiles, public.categories, public.products, public.product_images,
  public.site_settings, public.service_requests, public.device_inspections, public.transactions
  to service_role;
