import { supabase } from './supabase';

// Lecture / écriture des blocs de contenu (table site_content, voir supabase/contenu.sql)
const TABLE = 'site_content';

// Cache en mémoire : une page déjà visitée s'affiche sans recharger
const cache = new Map();

export const contenuEnCache = (cle) => cache.get(cle);

// Renvoie la valeur enregistrée, ou null si le bloc n'a jamais été enregistré
export async function lireContenu(cle) {
    if (!supabase) return null;
    const { data, error } = await supabase.from(TABLE).select('valeur').eq('cle', cle).maybeSingle();
    if (error) {
        // Table pas encore créée : on garde le contenu de départ sans bruit
        console.warn(`Contenu « ${cle} » :`, error.message);
        return null;
    }
    const valeur = data?.valeur ?? null;
    cache.set(cle, valeur);
    return valeur;
}

export async function enregistrerContenu(cle, valeur) {
    const { error } = await supabase
        .from(TABLE)
        .upsert({ cle, valeur, updated_at: new Date().toISOString() });
    if (!error) cache.set(cle, valeur);
    return error;
}

// Supprime la version enregistrée : le site revient au contenu de départ
export async function reinitialiserContenu(cle) {
    const { error } = await supabase.from(TABLE).delete().eq('cle', cle);
    if (!error) cache.set(cle, null);
    return error;
}
