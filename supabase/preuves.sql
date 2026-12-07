-- =====================================================================
-- Preuves par compétence (à lancer APRÈS schema.sql)
-- Supabase > SQL Editor > New query > coller > Run.
-- Ce script ne touche pas à la table projects : tes projets restent.
-- =====================================================================

-- 1) TABLE -------------------------------------------------------------
-- Une preuve relie UN projet à UNE compétence du bloc 1, avec un texte
-- qui explique ce que tu as fait et une capture d'écran.
create table if not exists public.preuves (
    id           bigint generated always as identity primary key,
    created_at   timestamptz not null default now(),
    project_id   bigint not null references public.projects (id) on delete cascade,
    competence   text not null check (competence in (
                     'patrimoine', 'incidents', 'presence',
                     'projet', 'service', 'developpement-pro')),
    titre        text not null,
    description  text not null,
    image        text            -- URL publique de la capture (Supabase Storage)
);

create index if not exists preuves_project_id_idx on public.preuves (project_id);

-- 2) SÉCURITÉ (mêmes règles que projects) -----------------------------
alter table public.preuves enable row level security;

drop policy if exists "Lecture publique des preuves" on public.preuves;
create policy "Lecture publique des preuves"
    on public.preuves for select
    using (true);

drop policy if exists "Écriture des preuves par l'admin" on public.preuves;
create policy "Écriture des preuves par l'admin"
    on public.preuves for all
    to authenticated
    using ((auth.jwt() ->> 'email') = 'didier4boussou@gmail.com')
    with check ((auth.jwt() ->> 'email') = 'didier4boussou@gmail.com');

-- 3) STOCKAGE DES CAPTURES (Supabase Storage) --------------------------
-- Un "bucket" = un dossier de fichiers. Public = les images s'affichent
-- pour tout le monde, mais seul l'admin peut en envoyer ou en supprimer.
insert into storage.buckets (id, name, public)
values ('preuves', 'preuves', true)
on conflict (id) do nothing;

drop policy if exists "Envoi des captures par l'admin" on storage.objects;
create policy "Envoi des captures par l'admin"
    on storage.objects for insert
    to authenticated
    with check (bucket_id = 'preuves' and (auth.jwt() ->> 'email') = 'didier4boussou@gmail.com');

drop policy if exists "Suppression des captures par l'admin" on storage.objects;
create policy "Suppression des captures par l'admin"
    on storage.objects for delete
    to authenticated
    using (bucket_id = 'preuves' and (auth.jwt() ->> 'email') = 'didier4boussou@gmail.com');
