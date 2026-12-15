create table if not exists public.events (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  date date,
  location text,
  status text not null default 'Akan datang',
  rundown jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now()
);

alter table public.events enable row level security;

revoke all on public.events from anon, authenticated;
