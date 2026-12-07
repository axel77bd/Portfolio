import { useEffect, useState } from 'react';
import { contenuEnCache, lireContenu } from '../lib/contenu';

// Contenu d'un bloc du site : la version enregistrée depuis l'admin si elle existe,
// sinon le contenu de départ (src/data/contenu.js).
export function useContenu(cle, defaut) {
    const [valeur, setValeur] = useState(() => contenuEnCache(cle) ?? null);

    useEffect(() => {
        let actif = true;
        lireContenu(cle).then((v) => { if (actif) setValeur(v); });
        return () => { actif = false; };
    }, [cle]);

    return Array.isArray(valeur) ? valeur : defaut;
}
