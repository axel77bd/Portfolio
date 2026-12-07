-- =====================================================================
-- Correctif : permettre à l'admin de supprimer ses fichiers dans Storage
-- Supabase > SQL Editor > New query > coller > Run.
-- =====================================================================
-- Pour supprimer un fichier, Supabase Storage doit d'abord pouvoir le
-- "lire" via l'API : il faut donc une règle SELECT en plus de DELETE.
-- (Les visiteurs n'en ont pas besoin : ils passent par l'URL publique.)
drop policy if exists "Lecture des fichiers par l'admin" on storage.objects;
create policy "Lecture des fichiers par l'admin"
    on storage.objects for select
    to authenticated
    using (
        bucket_id in ('preuves', 'fichiers')
        and (auth.jwt() ->> 'email') = 'didier4boussou@gmail.com'
    );
