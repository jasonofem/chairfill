-- Run this once in the Neon SQL Editor.

create table if not exists leads (
  id            bigserial primary key,
  created_at    timestamptz not null default now(),
  clinic        text not null,
  owner         text not null,
  email         text not null,
  phone         text,
  city          text not null,
  monthly_volume text,
  status        text not null default 'New'
                check (status in ('New','Contacted','Pilot running','Won','Lost')),
  notes         text not null default ''
);

create table if not exists demo_chats (
  session_id  text primary key,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now(),
  fields      jsonb not null default '{}'::jsonb,
  transcript  jsonb not null default '[]'::jsonb,
  booked      boolean not null default false,
  urgent      boolean not null default false
);

create table if not exists rate_limits (
  key         text primary key,
  count       integer not null default 0,
  expires_at  timestamptz not null
);

create index if not exists leads_created_idx on leads (created_at desc);
create index if not exists demo_chats_updated_idx on demo_chats (updated_at desc);
