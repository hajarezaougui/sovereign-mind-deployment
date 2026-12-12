-- Sovereign Mind — multi-tenant schema. Run in the Supabase SQL editor.
create table organizations (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  created_at timestamptz not null default now()
);
create table memberships (
  org_id uuid references organizations on delete cascade,
  user_id uuid references auth.users on delete cascade,
  role text not null check (role in ('owner','admin','analyst','viewer')),
  primary key (org_id, user_id)
);
create table entities (
  id uuid primary key default gen_random_uuid(),
  org_id uuid not null references organizations on delete cascade,
  name text not null,
  sector text,
  level int not null default 1,
  revenue numeric,
  created_at timestamptz not null default now()
);
create table relationships (
  id uuid primary key default gen_random_uuid(),
  org_id uuid not null references organizations on delete cascade,
  source_id uuid not null references entities on delete cascade,
  target_id uuid not null references entities on delete cascade,
  kind text not null check (kind in ('ownership','exposure')),
  weight numeric not null default 0 check (weight >= 0 and weight <= 1)
);
create table analyses (
  id uuid primary key default gen_random_uuid(),
  org_id uuid not null references organizations on delete cascade,
  created_by uuid references auth.users,
  scenario_id text,
  provider text,
  model text,
  result jsonb not null,
  created_at timestamptz not null default now()
);

create or replace function is_member(o uuid) returns boolean
language sql stable security definer set search_path = public as
$$ select exists (select 1 from memberships m where m.org_id = o and m.user_id = auth.uid()) $$;

alter table organizations enable row level security;
alter table memberships   enable row level security;
alter table entities      enable row level security;
alter table relationships enable row level security;
alter table analyses      enable row level security;

create policy org_read    on organizations for select using (is_member(id));
create policy mem_read    on memberships   for select using (user_id = auth.uid());
create policy ent_all     on entities      for all using (is_member(org_id)) with check (is_member(org_id));
create policy rel_all     on relationships for all using (is_member(org_id)) with check (is_member(org_id));
create policy ana_all     on analyses      for all using (is_member(org_id)) with check (is_member(org_id));
