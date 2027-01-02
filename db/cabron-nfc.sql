-- Run in a NEW Supabase project dedicated to CABRÓN NFC. Safe to rerun.
create table if not exists public.nfc_quotes (
 id uuid primary key default gen_random_uuid(), owner_id uuid not null references auth.users(id), email text not null,
 details text not null, status text not null default 'requested' check(status in ('requested','quoted','paid')),
 price_cents integer check(price_cents between 100 and 1000000), stripe_session_id text unique,
 created_at timestamptz not null default now()
);
create table if not exists public.nfc_cards (
 id uuid primary key default gen_random_uuid(), owner_id uuid not null references auth.users(id), email text not null,
 stripe_session_id text not null unique, quote_id uuid unique references public.nfc_quotes(id),
 tier text not null check(tier in ('standard','exclusive')), amount_cents integer not null,
 profile jsonb not null default '{}'::jsonb, published boolean not null default false,
 fulfillment text not null default 'pending' check(fulfillment in ('pending','programmed','shipped')),
 created_at timestamptz not null default now()
);
create index if not exists nfc_cards_owner_idx on public.nfc_cards(owner_id);
create index if not exists nfc_quotes_owner_idx on public.nfc_quotes(owner_id);
create unique index if not exists nfc_one_open_quote on public.nfc_quotes(owner_id) where status <> 'paid';
alter table public.nfc_cards enable row level security;
alter table public.nfc_quotes enable row level security;
-- No anonymous/authenticated table policies: API validates ownership and exposes only published profile fields.
revoke all on public.nfc_cards, public.nfc_quotes from anon, authenticated;
grant select, insert, update, delete on public.nfc_cards, public.nfc_quotes to service_role;
