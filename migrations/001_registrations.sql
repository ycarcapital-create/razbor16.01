create table if not exists registrations (
  id bigserial primary key,
  created_at timestamptz not null default now(),
  name text not null,
  phone text not null,
  email text not null,
  instagram text,
  business text not null,
  intent text not null,
  comment text,
  ip_hash text
);

create unique index if not exists registrations_email_uidx on registrations (lower(email));
create index if not exists registrations_created_at_idx on registrations (created_at desc);
create index if not exists registrations_ip_hash_idx on registrations (ip_hash, created_at desc);
