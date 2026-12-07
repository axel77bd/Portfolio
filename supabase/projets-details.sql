-- =====================================================================
-- Dates et fichiers des projets (à lancer APRÈS schema.sql)
-- Supabase > SQL Editor > New query > coller > Run.
-- Ajoute des colonnes : les projets et preuves existants sont conservés.
-- =====================================================================

-- 1) NOUVELLES COLONNES ----------------------------------------------
-- start_date / end_date : période du projet ("Du 8 octobre au 12 décembre")
-- fichiers : liste de documents en JSON, ex.
--   [{"nom": "Fiche-E6.pdf", "url": "https://...", "taille": 547940}]
alter table public.projects
    add column if not exists start_date date,
    add column if not exists end_date   date,
    add column if not exists fichiers   jsonb not null default '[]'::jsonb;

-- 2) STOCKAGE DES DOCUMENTS (fiches projet, cahiers des charges…) -------
insert into storage.buckets (id, name, public)
values ('fichiers', 'fichiers', true)
on conflict (id) do nothing;

drop policy if exists "Envoi des fichiers par l'admin" on storage.objects;
create policy "Envoi des fichiers par l'admin"
    on storage.objects for insert
    to authenticated
    with check (bucket_id = 'fichiers' and (auth.jwt() ->> 'email') = 'didier4boussou@gmail.com');

drop policy if exists "Suppression des fichiers par l'admin" on storage.objects;
create policy "Suppression des fichiers par l'admin"
    on storage.objects for delete
    to authenticated
    using (bucket_id = 'fichiers' and (auth.jwt() ->> 'email') = 'didier4boussou@gmail.com');
