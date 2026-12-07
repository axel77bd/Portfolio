-- =====================================================================
-- Présentation détaillée des projets (page /projets/:id)
-- À lancer APRÈS projets-details.sql. Ajoute des colonnes, n'efface rien.
-- =====================================================================
-- Chaque colonne correspond à une partie de la page du projet :
--   contexte    : pour qui, dans quel cadre (stage, AP, E6…), quel besoin
--   objectifs   : ce que le projet devait permettre
--   realisation : ce que TU as fait concrètement, étape par étape
--   bilan       : résultat, difficultés, ce que tu as appris
alter table public.projects
    add column if not exists contexte    text,
    add column if not exists objectifs   text,
    add column if not exists realisation text,
    add column if not exists bilan       text;
