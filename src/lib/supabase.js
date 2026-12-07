import { createClient } from '@supabase/supabase-js';

// Les deux valeurs viennent du fichier .env.local (voir .env.example).
// Vite n'expose au navigateur que les variables qui commencent par VITE_.
const url = import.meta.env.VITE_SUPABASE_URL;
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

// Si Supabase n'est pas encore configuré, on exporte null :
// le site continue de fonctionner avec les données locales (src/data).
export const supabase = url && anonKey ? createClient(url, anonKey) : null;
