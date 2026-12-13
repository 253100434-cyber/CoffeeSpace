-- CoffeeSpace — skema database Supabase
-- Cara pakai: dashboard Supabase -> SQL Editor -> tempel semua isi file ini -> Run.
-- Akun pengguna dikelola Supabase Auth (tabel auth.users bawaan).

create table if not exists public.bookings (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  code text not null,
  shop_id text not null,
  date_iso date not null,
  time text not null,
  duration int not null default 2,
  guests int not null default 2,
  area text not null,
  table_name text not null,
  table_note text,
  view_title text,
  customer_name text,
  customer_phone text,
  items jsonb not null default '[]'::jsonb,
  order_note text default '',
  deposit int not null default 0,
  menu_subtotal int not null default 0,
  tax int not null default 0,
  total int not null default 0,
  payment_method text,
  payment_status text,
  status text not null default 'dikonfirmasi',
  created_at timestamptz not null default now(),
  unique (user_id, code)
);

alter table public.bookings enable row level security;

-- Izin akses tabel untuk pengguna yang sudah masuk (RLS tetap membatasi per pengguna).
grant select, insert, update on public.bookings to authenticated;

drop policy if exists "pengguna melihat booking sendiri" on public.bookings;
create policy "pengguna melihat booking sendiri"
  on public.bookings for select
  using (auth.uid() = user_id);

drop policy if exists "pengguna membuat booking sendiri" on public.bookings;
create policy "pengguna membuat booking sendiri"
  on public.bookings for insert
  with check (auth.uid() = user_id);

drop policy if exists "pengguna mengubah booking sendiri" on public.bookings;
create policy "pengguna mengubah booking sendiri"
  on public.bookings for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);
