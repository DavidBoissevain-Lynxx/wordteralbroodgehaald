-- Plak dit bestand in de Supabase SQL Editor en klik op Run.

-- Eén tabel met één rij: haalt iemand brood?
create table public.bread (
  id int primary key,
  is_getting_bread boolean not null default false
);

insert into public.bread (id) values (1);

-- Zet row level security aan: zonder policy mag niemand rijen lezen of aanpassen.
alter table public.bread enable row level security;

-- Geef de rol anon (de publishable key) leesrecht op de tabel
-- en schrijfrecht op alleen de kolom is_getting_bread.
grant select, update (is_getting_bread) on public.bread to anon;

-- Policy: anon mag alle rijen lezen.
create policy "Everyone can read"
  on public.bread for select
  to anon
  using (true);

-- Policy: anon mag alle rijen aanpassen, naar elke waarde.
create policy "Everyone can update"
  on public.bread for update
  to anon
  using (true)
  with check (true);

-- Stuur wijzigingen in deze tabel via Realtime naar open browsers.
alter publication supabase_realtime add table public.bread;

-- Elke nacht om 03:00 GMT springt de knop terug naar Nee.
create extension pg_cron with schema pg_catalog;

select cron.schedule(
  'reset-bread',
  '0 3 * * *',
  $$ update public.bread set is_getting_bread = false $$
);
