create extension if not exists "pgcrypto";

create table if not exists public.analyses (
  id uuid primary key default gen_random_uuid(),
  product_name text not null,
  pros jsonb not null default '[]'::jsonb,
  cons jsonb not null default '[]'::jsonb,
  feature_requests jsonb not null default '[]'::jsonb,
  sentiment_positive int not null check (sentiment_positive between 0 and 100),
  sentiment_negative int not null check (sentiment_negative between 0 and 100),
  decision text not null check (decision in ('Buy', 'Consider', 'Avoid')),
  reason text not null,
  created_at timestamp with time zone not null default timezone('utc', now())
);
