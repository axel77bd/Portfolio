-- =====================================================================
-- Contenu du site modifiable depuis l'admin (stages, certifications,
-- articles de veille, page À propos).
-- Une ligne par bloc : "cle" = nom du bloc, "valeur" = liste en JSON.
-- Tant qu'un bloc n'est pas enregistré, le site affiche le contenu de
-- départ écrit dans src/data/contenu.js.
-- Supabase > SQL Editor > New query > coller > Run.
-- =====================================================================
create table if not exists public.site_content (
    cle        text primary key,
    valeur     jsonb not null,
    updated_at timestamptz not null default now()
);

alter table public.site_content enable row level security;

drop policy if exists "Lecture publique du contenu" on public.site_content;
create policy "Lecture publique du contenu"
    on public.site_content for select
    using (true);

-- Seul le compte admin peut écrire (même e-mail que pour les projets)
drop policy if exists "Écriture du contenu par l'admin" on public.site_content;
create policy "Écriture du contenu par l'admin"
    on public.site_content for all
    to authenticated
    using ((auth.jwt() ->> 'email') = 'didier4boussou@gmail.com')
    with check ((auth.jwt() ->> 'email') = 'didier4boussou@gmail.com');
