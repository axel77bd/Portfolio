import { useEffect } from 'react';

// Effet "slide" au scroll (comme Fleteo Ressources) :
// les blocs de la page montent de 30px en apparaissant quand ils entrent à l'écran.
// Cible : les <section>, les <article> et tout élément marqué data-anim dans <main>.
const SELECTEUR = 'main section, main article, main [data-anim]';

export function useScrollReveal(cle) {
    useEffect(() => {
        // Respecte le réglage "réduire les animations" du système
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

        const verifier = () => {
            const seuil = window.innerHeight * 0.9; // un peu avant le bas de l'écran
            document.querySelectorAll(SELECTEUR).forEach((el) => {
                if (!el.dataset.reveal) el.dataset.reveal = 'out';
                const haut = el.getBoundingClientRect().top;
                // Visible dès qu'il passe le seuil ; caché à nouveau s'il repasse sous l'écran
                el.dataset.reveal = haut < seuil ? 'in' : 'out';
            });
        };

        let attente = null;
        const auScroll = () => {
            if (attente) return;
            attente = requestAnimationFrame(() => { attente = null; verifier(); });
        };

        verifier();
        window.addEventListener('scroll', auScroll, { passive: true });
        window.addEventListener('resize', auScroll);
        // Le contenu chargé plus tard (projets Supabase, etc.) est pris en compte aussi
        const observateur = new MutationObserver(auScroll);
        const main = document.querySelector('main');
        if (main) observateur.observe(main, { childList: true, subtree: true });

        return () => {
            window.removeEventListener('scroll', auScroll);
            window.removeEventListener('resize', auScroll);
            observateur.disconnect();
            if (attente) cancelAnimationFrame(attente);
        };
    }, [cle]);
}
