-- Pilot interest signups for FlockIQ (separate from Valire tables)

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

-- Admins can read; writes go through the service role from Next.js server actions.
drop policy if exists "flockiq_pilot_select_admin" on public.flockiq_pilot_signups;
create policy "flockiq_pilot_select_admin"
  on public.flockiq_pilot_signups for select
  using (public.flockiq_is_admin());

drop policy if exists "flockiq_pilot_update_admin" on public.flockiq_pilot_signups;
create policy "flockiq_pilot_update_admin"
  on public.flockiq_pilot_signups for update
  using (public.flockiq_is_admin())
  with check (public.flockiq_is_admin());
