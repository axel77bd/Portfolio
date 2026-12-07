import { useCallback, useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { projects as localProjects } from '../data/projects';

// Données locales de secours : mêmes champs que la base, sans preuves
const fallback = localProjects.map((p) => ({ ...p, preuves: [] }));

// Récupère les projets ET leurs preuves depuis Supabase.
// "preuves(*)" demande à Supabase de joindre la table preuves grâce à la
// clé étrangère project_id (équivalent d'un LEFT JOIN en SQL).
export function useProjects() {
    const [projects, setProjects] = useState(supabase ? [] : fallback);
    const [loading, setLoading] = useState(Boolean(supabase));
    const [error, setError] = useState(null);

    const reload = useCallback(async () => {
        if (!supabase) return;
        setLoading(true);

        const query = (columns) =>
            supabase
                .from('projects')
                .select(columns)
                .order('year', { ascending: false })
                .order('id', { ascending: true });

        let { data, error } = await query('*, preuves(*)');

        // Si la table preuves n'existe pas encore (preuves.sql pas lancé),
        // on charge quand même les projets, sans preuves.
        if (error) {
            ({ data, error } = await query('*'));
            if (data) data = data.map((p) => ({ ...p, preuves: [] }));
        }

        if (error) {
            console.error('Supabase :', error.message);
            setError(error.message);
            setProjects(fallback);
        } else {
            setError(null);
            setProjects(data);
        }
        setLoading(false);
    }, []);

    useEffect(() => {
        reload();
    }, [reload]);

    return { projects, loading, error, reload };
}
