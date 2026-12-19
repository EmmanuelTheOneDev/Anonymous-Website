-- Correct published showroom categories and clean up product display names.
-- The Dell Latitude is a gadget; the iPhone 17 Air is a phone.
update public.categories
set name = 'Gadget', slug = 'gadget'
where lower(name) = 'gadget';

update public.categories
set name = 'Phone', slug = 'phone'
where lower(name) = 'phone';

update public.products
set category_id = (select id from public.categories where slug = 'phone')
where slug = 'iphone-17-air';

update public.products
set category_id = (select id from public.categories where slug = 'gadget')
where slug like 'dell-latitude-7410-2-in-1%';

update public.products
set name = 'Dell Latitude 7410 2-in-1 · i7 · 16GB · 256GB',
    description = coalesce(nullif(description, ''), '10th Gen Intel Core i7, 16GB RAM, 256GB SSD, 14-inch touch screen, Windows 11 Pro. UK used and checked before listing.')
where slug like 'dell-latitude-7410-2-in-1%';

update public.products
set name = 'iPhone 17 Air'
where slug = 'iphone-17-air';
