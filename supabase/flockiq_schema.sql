-- FlockIQ admin schema (separate from Valire public.profiles / companies)
-- Safe to run on the shared Supabase project — does not alter Valire tables or triggers.

create extension if not exists "pgcrypto";

create table if not exists public.flockiq_profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  email text,
  full_name text,
  role text not null default 'admin'
    check (role in ('admin', 'super_admin')),
  avatar_url text,
  must_change_password boolean not null default false,
  created_at timestamptz not null default now()
);

create or replace function public.flockiq_is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.flockiq_profiles p
    where p.id = auth.uid() and p.role in ('admin', 'super_admin')
  );
$$;

create or replace function public.flockiq_is_super_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.flockiq_profiles p
    where p.id = auth.uid() and p.role = 'super_admin'
  );
$$;

alter table public.flockiq_profiles enable row level security;

drop policy if exists "flockiq_profiles_select_own_or_admin" on public.flockiq_profiles;
create policy "flockiq_profiles_select_own_or_admin"
  on public.flockiq_profiles for select
  using (auth.uid() = id or public.flockiq_is_admin());

drop policy if exists "flockiq_profiles_super_admin_insert" on public.flockiq_profiles;
create policy "flockiq_profiles_super_admin_insert"
  on public.flockiq_profiles for insert
  with check (public.flockiq_is_super_admin());

drop policy if exists "flockiq_profiles_super_admin_update" on public.flockiq_profiles;
create policy "flockiq_profiles_super_admin_update"
  on public.flockiq_profiles for update
  using (public.flockiq_is_super_admin() or auth.uid() = id)
  with check (public.flockiq_is_super_admin() or auth.uid() = id);

drop policy if exists "flockiq_profiles_super_admin_delete" on public.flockiq_profiles;
create policy "flockiq_profiles_super_admin_delete"
  on public.flockiq_profiles for delete
  using (public.flockiq_is_super_admin());

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'flockiq-avatars',
  'flockiq-avatars',
  true,
  5242880,
  array['image/jpeg', 'image/png', 'image/webp']
)
on conflict (id) do update set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

-- Pilot signups (also in flockiq_pilot_signups.sql for incremental apply)
create table if not exists public.flockiq_pilot_signups (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  phone text,
  role text not null default 'farmer'
    check (role in ('farmer', 'vet', 'agrovet', 'partner', 'other')),
  message text not null,
  status text not null default 'new'
    check (status in ('new', 'contacted', 'forwarded', 'archived')),
  created_at timestamptz not null default now()
);

create index if not exists flockiq_pilot_signups_created_at_idx
  on public.flockiq_pilot_signups (created_at desc);

alter table public.flockiq_pilot_signups enable row level security;

drop policy if exists "flockiq_pilot_select_admin" on public.flockiq_pilot_signups;
create policy "flockiq_pilot_select_admin"
  on public.flockiq_pilot_signups for select
  using (public.flockiq_is_admin());

drop policy if exists "flockiq_pilot_update_admin" on public.flockiq_pilot_signups;
create policy "flockiq_pilot_update_admin"
  on public.flockiq_pilot_signups for update
  using (public.flockiq_is_admin())
  with check (public.flockiq_is_admin());
