-- =====================================================================
-- Portfolio Axel Boussou — schéma Supabase (PostgreSQL)
-- À coller dans Supabase > SQL Editor > New query, puis "Run".
-- Le script peut être relancé : il supprime et recrée la table.
-- =====================================================================

drop table if exists public.projects;

-- 1) TABLE -------------------------------------------------------------
create table public.projects (
    id           bigint generated always as identity primary key,
    created_at   timestamptz not null default now(),
    type         text not null check (type in ('Stage', 'Scolaire', 'Personnel')),
    category     text not null,
    year         int  not null,
    title        text not null,
    description  text,
    technologies text[] not null default '{}',   -- tableau de textes
    image        text,                           -- URL ou chemin (/images/...)
    github       text,
    website      text,
    competences  text[] not null default '{}'    -- id des compétences BTS
);

-- 2) SÉCURITÉ : Row Level Security ------------------------------------
-- Sans RLS, n'importe qui possédant la clé "anon" (visible dans le
-- navigateur) pourrait modifier la table. Avec RLS, chaque requête est
-- refusée sauf si une "policy" l'autorise explicitement.
alter table public.projects enable row level security;

-- Tout le monde (visiteurs non connectés) peut LIRE les projets.
create policy "Lecture publique"
    on public.projects for select
    using (true);

-- Seul le compte admin (connecté avec cet e-mail) peut écrire.
create policy "Ajout par l'admin"
    on public.projects for insert
    to authenticated
    with check ((auth.jwt() ->> 'email') = 'didier4boussou@gmail.com');

create policy "Modification par l'admin"
    on public.projects for update
    to authenticated
    using ((auth.jwt() ->> 'email') = 'didier4boussou@gmail.com')
    with check ((auth.jwt() ->> 'email') = 'didier4boussou@gmail.com');

create policy "Suppression par l'admin"
    on public.projects for delete
    to authenticated
    using ((auth.jwt() ->> 'email') = 'didier4boussou@gmail.com');

-- 3) DONNÉES DE DÉPART (reprises de src/data/projects.js) --------------
insert into public.projects
    (type, category, year, title, description, technologies, image, github, website, competences)
values
(
    'Stage', 'Application Web', 2026, 'Fleteo-ressources',
    'Site web ressources de l''entreprise fleteo, pour partager des astuces et des tutos entre chauffeurs.',
    array['Html', 'Tailwind', 'css', 'javascript', 'php'],
    '/images/fleteo.webp',
    'https://github.com/Fleteo/fleteo-ressources',
    'https://ressources.fleteo.fr/',
    array['presence', 'projet', 'service', 'developpement-pro']
),
(
    'Scolaire', 'Application Web', 2025, 'Projet boite livrables',
    'Application web et mobile développée dans le cadre de ma formation SLAM.',
    array['Html', 'css', 'php'],
    null, '#', '#',
    array['projet', 'service']
),
(
    'Scolaire', 'Application Web', 2026, 'Blog PHP avec Twig',
    'Site de blog réalisé en cours de PHP : articles avec image, commentaires, comptes utilisateurs avec profil, espace d''administration (catégories, utilisateurs) et formulaire de contact. Le HTML est séparé du PHP grâce à Twig, les requêtes SQL sont préparées avec PDO et les mots de passe hashés.',
    array['PHP 8', 'Twig', 'MySQL / MariaDB', 'PDO', 'Bootstrap 5', 'Composer'],
    'https://github.com/axel77bd/php/raw/main/docs/apercu.png',
    'https://github.com/axel77bd/php',
    '#',
    array['service', 'developpement-pro']
);
