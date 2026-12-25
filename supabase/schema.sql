-- ════════════════════════════════════════════════════════════════════════════
-- Elemark Impex LLP — Supabase schema
-- Run this whole file once in Supabase → SQL Editor → New query → Run.
-- It is safe to re-run.
-- ════════════════════════════════════════════════════════════════════════════

-- ─── Admins ─────────────────────────────────────────────────────────────────
-- Only users listed here can manage products and read enquiries.
create table if not exists public.admins (
  user_id uuid primary key references auth.users (id) on delete cascade,
  created_at timestamptz not null default now()
);
alter table public.admins enable row level security;

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (select 1 from public.admins where user_id = auth.uid());
$$;

drop policy if exists "admins can read admins" on public.admins;
create policy "admins can read admins" on public.admins
  for select to authenticated using (public.is_admin());

-- ─── Products ───────────────────────────────────────────────────────────────
create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  short_code text not null default '',
  vertical text not null check (vertical in ('construction-chemicals', 'industrial-minerals', 'welding-solutions')),
  tagline text not null default '',
  short_description text not null default '',
  overview text not null default '',
  highlights jsonb not null default '[]'::jsonb,
  image_url text,
  grades jsonb not null default '[]'::jsonb,
  specifications jsonb not null default '[]'::jsonb,
  spec_note text not null default '',
  applications jsonb not null default '[]'::jsonb,
  packaging jsonb not null default '[]'::jsonb,
  packaging_note text not null default '',
  sort_order integer not null default 0,
  is_published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create or replace function public.touch_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists products_touch_updated_at on public.products;
create trigger products_touch_updated_at
  before update on public.products
  for each row execute function public.touch_updated_at();

alter table public.products enable row level security;

drop policy if exists "public can read published products" on public.products;
create policy "public can read published products" on public.products
  for select using (is_published or public.is_admin());

drop policy if exists "admins manage products" on public.products;
create policy "admins manage products" on public.products
  for all to authenticated using (public.is_admin()) with check (public.is_admin());

-- ─── Enquiries ──────────────────────────────────────────────────────────────
create table if not exists public.enquiries (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 1 and 200),
  company text not null default '' check (char_length(company) <= 200),
  email text not null check (char_length(email) between 3 and 320),
  phone text not null default '' check (char_length(phone) <= 50),
  country text not null default '' check (char_length(country) <= 100),
  product text not null default '' check (char_length(product) <= 200),
  quantity text not null default '' check (char_length(quantity) <= 200),
  message text not null check (char_length(message) between 1 and 5000),
  source text not null default '' check (char_length(source) <= 300),
  status text not null default 'new' check (status in ('new', 'in_progress', 'closed')),
  created_at timestamptz not null default now()
);
alter table public.enquiries enable row level security;

-- Anyone may submit an enquiry, but only as "new"; nobody but admins can read them.
drop policy if exists "public can submit enquiries" on public.enquiries;
create policy "public can submit enquiries" on public.enquiries
  for insert to anon, authenticated with check (status = 'new');

drop policy if exists "admins read enquiries" on public.enquiries;
create policy "admins read enquiries" on public.enquiries
  for select to authenticated using (public.is_admin());

drop policy if exists "admins update enquiries" on public.enquiries;
create policy "admins update enquiries" on public.enquiries
  for update to authenticated using (public.is_admin()) with check (public.is_admin());

drop policy if exists "admins delete enquiries" on public.enquiries;
create policy "admins delete enquiries" on public.enquiries
  for delete to authenticated using (public.is_admin());

-- ─── Table privileges ───────────────────────────────────────────────────────
-- Newer Supabase projects don't grant API roles access to tables created in
-- SQL automatically ("permission denied for table ..."). Grants open the door;
-- the row-level security policies above still decide which rows each role can touch.
grant usage on schema public to anon, authenticated;

grant select on public.products to anon, authenticated;
grant insert, update, delete on public.products to authenticated;

grant insert on public.enquiries to anon, authenticated;
grant select, update, delete on public.enquiries to authenticated;

grant select on public.admins to authenticated;

grant execute on function public.is_admin() to anon, authenticated;

-- ─── Storage: product images ────────────────────────────────────────────────
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('product-images', 'product-images', true, 5242880,
        array['image/jpeg', 'image/png', 'image/webp', 'image/avif'])
on conflict (id) do update
  set public = excluded.public,
      file_size_limit = excluded.file_size_limit,
      allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "public can view product images" on storage.objects;
create policy "public can view product images" on storage.objects
  for select using (bucket_id = 'product-images');

drop policy if exists "admins upload product images" on storage.objects;
create policy "admins upload product images" on storage.objects
  for insert to authenticated with check (bucket_id = 'product-images' and public.is_admin());

drop policy if exists "admins update product images" on storage.objects;
create policy "admins update product images" on storage.objects
  for update to authenticated using (bucket_id = 'product-images' and public.is_admin());

drop policy if exists "admins delete product images" on storage.objects;
create policy "admins delete product images" on storage.objects
  for delete to authenticated using (bucket_id = 'product-images' and public.is_admin());

-- ─── Make yourself an admin ─────────────────────────────────────────────────
-- 1. Supabase → Authentication → Users → "Add user" (email + password, auto-confirm).
-- 2. Then run (replace the email):
--
-- insert into public.admins (user_id)
-- select id from auth.users where email = 'you@example.com'
-- on conflict do nothing;
