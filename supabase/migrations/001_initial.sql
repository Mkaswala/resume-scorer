-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- Usage tracking table
create table if not exists public.usage (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references auth.users(id) on delete cascade not null,
  count integer default 0 not null,
  date date default current_date not null,
  is_pro boolean default false not null,
  created_at timestamptz default now(),
  updated_at timestamptz default now(),
  unique(user_id, date)
);

-- Row Level Security
alter table public.usage enable row level security;

-- Users can only read/update their own rows
create policy "Users can view own usage"
  on public.usage for select
  using (auth.uid() = user_id);

create policy "Users can insert own usage"
  on public.usage for insert
  with check (auth.uid() = user_id);

create policy "Users can update own usage"
  on public.usage for update
  using (auth.uid() = user_id);

-- Auto-update updated_at timestamp
create or replace function update_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger usage_updated_at
  before update on public.usage
  for each row execute function update_updated_at();

-- Function to atomically increment usage
create or replace function increment_usage(target_user_id uuid, target_date date)
returns void as $$
begin
  insert into public.usage (user_id, date, count)
  values (target_user_id, target_date, 1)
  on conflict (user_id, date)
  do update set 
    count = public.usage.count + 1,
    updated_at = now();
end;
$$ language plpgsql security definer;
