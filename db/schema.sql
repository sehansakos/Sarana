-- Safe to run again: every statement only adds what is missing.
create table if not exists settings (key text primary key, value text not null);

create table if not exists plans (
  id text primary key,
  name_en text not null, name_si text not null, name_ta text not null,
  perks_en text not null default '', perks_si text not null default '', perks_ta text not null default '',
  price int not null check (price >= 0),
  free_km int not null check (free_km >= 0),
  active boolean not null default true,
  sort int not null default 0
);

alter table plans add column if not exists badge_en text not null default '';
alter table plans add column if not exists badge_si text not null default '';
alter table plans add column if not exists badge_ta text not null default '';
alter table plans add column if not exists note_en text not null default '';
alter table plans add column if not exists note_si text not null default '';
alter table plans add column if not exists note_ta text not null default '';

create table if not exists staff (
  id serial primary key,
  name text not null,
  email text not null unique,
  phone text not null default '',
  role text not null check (role in ('admin','dispatcher','agent')),
  password_hash text not null,
  commission_pct numeric(5,2) not null default 0 check (commission_pct between 0 and 100),
  active boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists sessions (
  token_hash text primary key,
  staff_id int not null references staff(id) on delete cascade,
  expires_at timestamptz not null
);

create table if not exists enquiries (
  id serial primary key,
  kind text not null check (kind in ('member','carrier','garage')),
  name text not null, phone text not null, email text not null default '',
  district text not null, address text not null default '',
  details jsonb not null default '{}',
  lang text not null default 'si',
  status text not null default 'new' check (status in ('new','contacted','converted','closed')),
  note text not null default '',
  handled_by int references staff(id),
  created_at timestamptz not null default now()
);
create index if not exists enquiries_status on enquiries(status, created_at desc);

create sequence if not exists member_no_seq start 1001;
create table if not exists members (
  id serial primary key,
  member_no text not null unique default ('M' || nextval('member_no_seq')),
  name text not null, phone text not null, email text not null default '',
  district text not null, address text not null default '',
  vehicle_no text not null,
  vehicle_type text not null, make text not null default '', model text not null default '', year text not null default '',
  plan_id text not null references plans(id),
  starts_on date not null, ends_on date not null,
  cancelled boolean not null default false,
  card_token text not null unique,
  lang text not null default 'si',
  agent_id int references staff(id),
  created_at timestamptz not null default now()
);
-- A vehicle can hold one membership record; renewals extend it.
create unique index if not exists members_vehicle on members(vehicle_no) where not cancelled;

create table if not exists payments (
  id serial primary key,
  member_id int not null references members(id),
  plan_id text not null references plans(id),
  amount int not null check (amount >= 0),
  method text not null check (method in ('cash','bank','card')),
  reference text not null default '',
  commission int not null default 0,
  staff_id int references staff(id),
  created_at timestamptz not null default now()
);
create index if not exists payments_created on payments(created_at);

create table if not exists carriers (
  id serial primary key,
  name text not null, phone text not null,
  vehicle_no text not null unique,
  type text not null, capacity text not null default '',
  district text not null, areas text not null default '',
  status text not null default 'offline' check (status in ('available','busy','offline','disabled')),
  created_at timestamptz not null default now()
);

create table if not exists garages (
  id serial primary key,
  name text not null, contact text not null default '', phone text not null,
  district text not null, address text not null default '',
  hours text not null default '', services text not null default '',
  active boolean not null default true,
  created_at timestamptz not null default now()
);

create sequence if not exists job_no_seq start 101;
create table if not exists jobs (
  id serial primary key,
  code text not null unique default ('J' || nextval('job_no_seq')),
  track_token text not null unique,
  driver_token text unique,
  name text not null, phone text not null,
  vehicle_no text not null, vehicle_type text not null,
  member_id int references members(id),
  district text not null, place text not null default '',
  lat double precision, lng double precision,
  problem text not null, destination text not null default '', note text not null default '',
  status text not null default 'new' check (status in ('new','assigned','enroute','arrived','loaded','done','cancelled')),
  carrier_id int references carriers(id),
  eta_min int, distance_km int, charge int,
  lang text not null default 'si',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists jobs_status on jobs(status, created_at desc);

create table if not exists job_log (
  id serial primary key,
  job_id int not null references jobs(id) on delete cascade,
  status text not null, by_whom text not null,
  at timestamptz not null default now()
);

create table if not exists events (
  id serial primary key,
  title_en text not null default '', title_si text not null default '', title_ta text not null default '',
  body_en text not null default '', body_si text not null default '', body_ta text not null default '',
  image_url text not null default '',
  event_date date not null,
  published boolean not null default false
);

create table if not exists rate_limits (
  key text primary key, count int not null, resets_at timestamptz not null
);
