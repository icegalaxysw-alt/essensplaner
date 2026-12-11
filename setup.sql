-- Einmalig in Supabase ausführen: SQL Editor → New query → einfügen → Run

create table if not exists public.app_state (
  key        text primary key,
  data       jsonb,
  updated_at timestamptz not null default now(),
  updated_by uuid default auth.uid()
);

alter table public.app_state enable row level security;

-- Nur angemeldete Nutzer (= nur eure zwei Konten, da freie Registrierung abgeschaltet wird)
drop policy if exists "nur angemeldete" on public.app_state;
create policy "nur angemeldete" on public.app_state
  for all to authenticated using (true) with check (true);

-- Neue Supabase-Projekte geben Tabellen nicht automatisch frei → nur für angemeldete Nutzer freigeben
grant select, insert, update, delete on public.app_state to authenticated;

-- Live-Aktualisierung zwischen den Handys
alter publication supabase_realtime add table public.app_state;
