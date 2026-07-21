-- In Supabase unter SQL Editor ausführen

create table if not exists public.projects (
  id text primary key,
  title text not null,
  short text default '',
  color text default '#1686a0',
  start_date date not null,
  end_date date not null,
  status text default 'geplant',
  owner text default '',
  category text default '',
  notes text default '',
  updated_at timestamptz default now()
);

alter table public.projects enable row level security;

-- Einfache Team-Freigabe:
-- Jeder mit dem Link und dem Supabase-Key kann lesen und bearbeiten.
-- Für sensible Daten später eine Anmeldung und strengere Policies ergänzen.

create policy "projects_select"
on public.projects for select
to anon, authenticated
using (true);

create policy "projects_insert"
on public.projects for insert
to anon, authenticated
with check (true);

create policy "projects_update"
on public.projects for update
to anon, authenticated
using (true)
with check (true);

create policy "projects_delete"
on public.projects for delete
to anon, authenticated
using (true);

alter publication supabase_realtime add table public.projects;
