-- MAGHAU — Initial auth schema
-- Run via `supabase db push` or paste into the Supabase SQL editor.
-- Prepares the role system for Customer / Rider / Merchant / Admin without
-- building any role-specific tables yet (orders, stores, deliveries, etc.
-- come later, once those features are built).

-- 1. Role enum -----------------------------------------------------------
create type public.user_role as enum ('customer', 'rider', 'merchant', 'admin');

-- 2. Profiles table -------------------------------------------------------
-- One row per authenticated user, 1:1 with auth.users. We keep this
-- separate from auth.users (which Supabase owns and you should not modify
-- directly) so we can store app-specific fields and query them with normal
-- Postgres/RLS instead of the admin-only auth schema.
create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  full_name text,
  email text not null,
  phone text unique,
  role public.user_role not null default 'customer',
  avatar_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

comment on table public.profiles is
  'One row per user, extending auth.users with app-specific profile data and role.';

-- 3. updated_at trigger ----------------------------------------------------
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger set_profiles_updated_at
  before update on public.profiles
  for each row
  execute function public.set_updated_at();

-- 4. Auto-create a profile row whenever a new auth user is created --------
-- Reads optional metadata (full_name) passed at signup via
-- supabase.auth.signUp({ options: { data: { full_name } } }).
-- Role always defaults to 'customer' here — self-signup can never grant
-- rider/merchant/admin. Those roles are assigned later by an authorized
-- admin action (see docs/AUTH_SETUP.md, "Provisioning non-customer roles").
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into public.profiles (id, email, full_name)
  values (
    new.id,
    new.email,
    new.raw_user_meta_data ->> 'full_name'
  );
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row
  execute function public.handle_new_user();

-- 5. Row-Level Security -----------------------------------------------------
alter table public.profiles enable row level security;

-- Users can read their own profile.
create policy "Users can view their own profile"
  on public.profiles for select
  using (auth.uid() = id);

-- Users can update their own profile, but NOT their own role — role changes
-- must go through a privileged path (service role / admin RPC), never a
-- direct client update, otherwise a user could grant themselves "admin".
create policy "Users can update their own profile (not role)"
  on public.profiles for update
  using (auth.uid() = id)
  with check (
    auth.uid() = id
    and role = (select role from public.profiles where id = auth.uid())
  );

-- Admins can view and manage every profile. Uses a SECURITY DEFINER helper
-- to avoid infinite recursion (a plain subquery on profiles inside a
-- profiles policy would recheck the same policy against itself).
create or replace function public.is_admin(uid uuid)
returns boolean
language sql
security definer set search_path = public
stable
as $$
  select exists (
    select 1 from public.profiles where id = uid and role = 'admin'
  );
$$;

create policy "Admins can view all profiles"
  on public.profiles for select
  using (public.is_admin(auth.uid()));

create policy "Admins can update all profiles"
  on public.profiles for update
  using (public.is_admin(auth.uid()));

-- 6. Indexes -----------------------------------------------------------------
create index profiles_role_idx on public.profiles (role);
