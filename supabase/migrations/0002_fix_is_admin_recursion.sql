-- Fix RLS recursion in the admin check.
--
-- The original public.is_admin() queried public.admin_profiles under RLS.
-- The SELECT policy on admin_profiles ("admin_profiles_select_own") itself
-- called public.is_admin(), so evaluating the policy invoked the function
-- again. Depending on row order, this recursed until PostgreSQL raised
-- "stack depth limit exceeded" (54001), breaking admin writes for some users.
--
-- SECURITY DEFINER makes the function read admin_profiles as its owner, which
-- bypasses RLS for that internal lookup and removes the recursion. auth.uid()
-- still scopes the check to the signed-in caller.

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public, pg_temp
as $$
  select exists (
    select 1
    from public.admin_profiles ap
    where ap.user_id = auth.uid()
      and ap.role = 'admin'
  );
$$;

revoke all on function public.is_admin() from public;
grant execute on function public.is_admin() to anon, authenticated, service_role;
