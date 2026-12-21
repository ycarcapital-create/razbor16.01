alter table registrations alter column email drop not null;

drop index if exists registrations_email_uidx;

create unique index if not exists registrations_email_uidx
  on registrations (lower(email))
  where email is not null and email <> '';

create unique index if not exists registrations_phone_uidx
  on registrations (regexp_replace(phone, '[^0-9]', '', 'g'));
