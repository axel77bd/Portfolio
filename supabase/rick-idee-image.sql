-- =====================================================================
-- Image du projet "Boîte Rick-idée" (projet n°4)
-- Le fichier est dans public/images/rick-idee.jpg (couverture du PDF de présentation).
-- Supabase > SQL Editor > New query > coller > Run.
-- =====================================================================
update public.projects
set image = '/images/rick-idee.jpg'
where id = 4;
