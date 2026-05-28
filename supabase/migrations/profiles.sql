-- ─── Profiles table ───────────────────────────────────────────────────────────
create table if not exists profiles (
  id        uuid references auth.users(id) on delete cascade primary key,
  role      text not null default 'PATIENT'
              check (role in ('PATIENT', 'RECEPTIONIST', 'ADMIN', 'DOCTOR')),
  created_at timestamptz default now()
);

-- Auto-create a PATIENT profile for every new signup
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into public.profiles (id, role)
  values (new.id, 'PATIENT')
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- ─── RLS ───────────────────────────────────────────────────────────────────────
alter table profiles enable row level security;

-- Users can read their own profile
create policy "Users read own profile"
  on profiles for select
  to authenticated
  using (auth.uid() = id);

-- Only service_role can insert/update (middleware & trigger handle this)
create policy "Service role full access"
  on profiles for all
  to service_role
  using (true);

-- ─── Add a receptionist manually ──────────────────────────────────────────────
-- 1. Go to Supabase → Authentication → Users → Add User
-- 2. Copy the user's UUID, then run:
--
-- insert into profiles (id, role)
-- values ('<paste-uuid-here>', 'RECEPTIONIST')
-- on conflict (id) do update set role = 'RECEPTIONIST';