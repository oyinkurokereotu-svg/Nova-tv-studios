-- Nova TV Studios — Supabase Database Schema (Streaming & Paywall Only)
-- Paste this into your Supabase SQL Editor (https://supabase.com/dashboard)

create table if not exists public.series_unlocks (
  id uuid primary key default gen_random_uuid(),
  email text not null,
  series_slug text not null,
  episode_number integer, -- NULL means Full Series Pass unlocked; integer means single episode unlocked
  lemonsqueezy_order_id text unique,
  amount_cents integer not null default 499,
  currency text not null default 'USD',
  created_at timestamptz not null default now()
);

create index if not exists idx_series_unlocks_email_slug
  on public.series_unlocks (email, series_slug);

alter table public.series_unlocks enable row level security;

create policy "Users can view own unlocks"
  on public.series_unlocks for select
  using (auth.jwt() ->> 'email' = email);
