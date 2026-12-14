-- CoffeeSpace — akses admin/barista
-- Jalankan sekali di Supabase: SQL Editor -> tempel -> Run.
-- Setelah itu daftarkan email admin di baris paling bawah.

create table if not exists public.admins (
  email text primary key,
  created_at timestamptz not null default now()
);
alter table public.admins enable row level security;
grant select on public.admins to authenticated;

drop policy if exists "admin melihat daftar admin" on public.admins;
create policy "admin melihat daftar admin"
  on public.admins for select
  using (email = auth.jwt()->>'email');

-- Admin boleh melihat & mengubah status semua booking.
drop policy if exists "admin melihat semua booking" on public.bookings;
create policy "admin melihat semua booking"
  on public.bookings for select
  using (exists (select 1 from public.admins a where a.email = auth.jwt()->>'email'));

drop policy if exists "admin mengubah semua booking" on public.bookings;
create policy "admin mengubah semua booking"
  on public.bookings for update
  using (exists (select 1 from public.admins a where a.email = auth.jwt()->>'email'))
  with check (exists (select 1 from public.admins a where a.email = auth.jwt()->>'email'));


-- Nyalakan pembaruan real-time untuk tabel booking (halaman admin).
do $$
begin
  alter publication supabase_realtime add table public.bookings;
exception when duplicate_object then null;
end $$;

-- Email admin tidak perlu dimasukkan manual:
-- karyawan mendaftar sendiri di website memakai kode undangan di bawah.

-- ===== Kode undangan admin coffee shop =====
create table if not exists public.invite_codes (
  code text primary key,
  created_at timestamptz not null default now()
);
alter table public.invite_codes enable row level security;
-- Tanpa policy: kode tidak bisa dibaca siapa pun dari website.

create or replace function public.claim_admin(invite_code text)
returns boolean
language plpgsql
security definer
set search_path = public
as $$
declare
  user_email text := auth.jwt()->>'email';
begin
  if user_email is null then return false; end if;
  if not exists (select 1 from public.invite_codes where code = invite_code) then
    return false;
  end if;
  insert into public.admins (email) values (user_email)
  on conflict (email) do nothing;
  return true;
end;
$$;
grant execute on function public.claim_admin(text) to authenticated;

-- GANTI kode di bawah ini dengan kode undangan rahasia coffee shop kamu:
insert into public.invite_codes (code) values ('KODE_UNDANGAN_KAMU')
on conflict (code) do nothing;

-- ===== Status menu & meja (diatur admin/barista) =====
create table if not exists public.shop_state (
  id int primary key default 1,
  menu_off text[] not null default '{}',
  table_occupied text[] not null default '{}',
  updated_at timestamptz not null default now(),
  constraint shop_state_singleton check (id = 1)
);
insert into public.shop_state (id) values (1) on conflict (id) do nothing;
alter table public.shop_state enable row level security;
grant select on public.shop_state to anon, authenticated;
grant update on public.shop_state to authenticated;

drop policy if exists "semua bisa melihat status menu meja" on public.shop_state;
create policy "semua bisa melihat status menu meja"
  on public.shop_state for select using (true);

drop policy if exists "admin mengubah status menu meja" on public.shop_state;
create policy "admin mengubah status menu meja"
  on public.shop_state for update
  using (exists (select 1 from public.admins a where a.email = auth.jwt()->>'email'))
  with check (exists (select 1 from public.admins a where a.email = auth.jwt()->>'email'));

-- ===== Admin per coffee shop =====
alter table public.admins add column if not exists shop_id text;
alter table public.invite_codes add column if not exists shop_id text;

-- Kode undangan menentukan coffee shop adminnya (null = semua coffee shop).
create or replace function public.claim_admin(invite_code text)
returns boolean
language plpgsql
security definer
set search_path = public
as $$
declare
  user_email text := auth.jwt()->>'email';
  code_shop text;
begin
  if user_email is null then return false; end if;
  select shop_id into code_shop from public.invite_codes where code = invite_code;
  if not found then return false; end if;
  insert into public.admins (email, shop_id) values (user_email, code_shop)
  on conflict (email) do update set shop_id = excluded.shop_id;
  return true;
end;
$$;

-- Admin hanya melihat/mengubah booking coffee shop-nya (shop_id null = semua).
drop policy if exists "admin melihat semua booking" on public.bookings;
create policy "admin melihat semua booking"
  on public.bookings for select
  using (exists (select 1 from public.admins a
                 where a.email = auth.jwt()->>'email'
                   and (a.shop_id is null or a.shop_id = bookings.shop_id)));
drop policy if exists "admin mengubah semua booking" on public.bookings;
create policy "admin mengubah semua booking"
  on public.bookings for update
  using (exists (select 1 from public.admins a
                 where a.email = auth.jwt()->>'email'
                   and (a.shop_id is null or a.shop_id = bookings.shop_id)))
  with check (exists (select 1 from public.admins a
                 where a.email = auth.jwt()->>'email'
                   and (a.shop_id is null or a.shop_id = bookings.shop_id)));

-- Status menu & meja per coffee shop.
alter table public.shop_state drop constraint if exists shop_state_singleton;
alter table public.shop_state add column if not exists shop_id text;
update public.shop_state set shop_id = 'kohi' where shop_id is null;
insert into public.shop_state (id, shop_id) values
  (2,'28coffee'),(3,'kopiteduh'),(4,'ruangsenja'),(5,'omahkopi'),(6,'terasara')
on conflict (id) do nothing;
drop policy if exists "admin mengubah status menu meja" on public.shop_state;
create policy "admin mengubah status menu meja"
  on public.shop_state for update
  using (exists (select 1 from public.admins a
                 where a.email = auth.jwt()->>'email'
                   and (a.shop_id is null or a.shop_id = shop_state.shop_id)))
  with check (exists (select 1 from public.admins a
                 where a.email = auth.jwt()->>'email'
                   and (a.shop_id is null or a.shop_id = shop_state.shop_id)));

-- Panji hanya admin Kohi Coffee House & Space:
update public.admins set shop_id = 'kohi'
where email in (
  select email from auth.users
  where raw_user_meta_data->>'name' ilike '%panji%'
);
