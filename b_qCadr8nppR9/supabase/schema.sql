-- Users profile table
create table public.users (
  id uuid primary key default gen_random_uuid(),
  auth_id uuid unique not null,
  full_name text not null,
  email text unique not null,
  avatar_url text,
  created_at timestamp default now()
);

-- OTP logs table
create table public.otp_logs (
  id uuid primary key default gen_random_uuid(),
  email text not null,
  otp_code text,
  is_verified boolean default false,
  created_at timestamp default now(),
  expires_at timestamp
);

-- Sessions table
create table public.sessions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.users(id) on delete cascade,
  login_time timestamp default now(),
  logout_time timestamp,
  is_active boolean default true
);

-- Enable Row Level Security
alter table public.users enable row level security;
alter table public.otp_logs enable row level security;
alter table public.sessions enable row level security;

-- Users policy
create policy "Users can view own profile"
  on public.users
  for select
  using (auth.uid() = auth_id);

create policy "Allow user insert during signup"
  on public.users
  for insert
  with check (true);

-- OTP policy
create policy "Allow OTP insert"
  on public.otp_logs
  for insert
  with check (true);

-- Sessions policy
create policy "Allow session tracking"
  on public.sessions
  for insert
  with check (true);
