import fleteoImg from '../assets/fleteo.webp';

export const stagesData = [
    {
        id: 'fleteo',
        period: '21 avril 2026 - 26 mai 2026',
        duration: '5 semaines',
        year: '1ère année BTS SIO',
        title: 'Développeur Web',
        company: 'Fleteo',
        location: 'Télétravail (Occitanie)',
        website: 'https://ressources.fleteo.fr/',
        websiteLabel: 'ressources.fleteo.fr',
        image: fleteoImg,

        // Résumé court pour la liste
        summary: "Conception et développement de A à Z de la plateforme « Fleteo Ressources », un site de partage de connaissances orienté SEO pour les gestionnaires de flotte automobile.",

        // Détail complet pour la page dédiée
        introduction: "À l'issue de ma première année de BTS SIO option SLAM, j'ai effectué un stage de cinq semaines dans le domaine du développement web, du 21 avril au 26 mai 2026, au sein de l'entreprise Fleteo. Ce stage s'est déroulé intégralement en télétravail. Ma mission principale consistait à concevoir et développer une plateforme web dynamique de centralisation de ressources pour l'entreprise.",

        entreprise: {
            description: "Fleteo est une startup spécialisée dans la gestion de flotte automobile, basée en région Occitanie, fondée par 2 développeurs indépendants. Leurs solutions SaaS permettent aux gestionnaires de parcs de réduire leurs coûts opérationnels, de planifier l'entretien des véhicules et de suivre les réglementations en temps réel.",
            contexte: "L'organisation repose sur une structure agile où les décisions numériques et de communication sont stratégiques pour capter de nouveaux clients. C'est dans ce contexte d'Inbound Marketing que s'est inscrit mon stage : développer un environnement satellite de partage de connaissances.",
        },

        projet: {
            titre: "Fleteo Ressources",
            description: "Création complète d'un site web de guide de connaissances, baptisé « Fleteo Ressources », conçu pour être techniquement et structurellement indépendant du site principal fleteo.fr. L'objectif était de développer une plateforme de 4 à 6 pages cibles pour les PME détenant des flottes automobiles.",
            objectifEntreprise: "Générer du trafic qualifié via le référencement naturel (SEO) sur des mots-clés spécifiques recherchés par les gestionnaires de parcs, sans dépendre du domaine principal.",
            objectifUtilisateur: "Offrir un accès gratuit, rapide et sans inscription à des fiches pratiques et outils d'aide à la décision, optimisé pour les professionnels en déplacement (mobile-first).",
        },

        missions: [
            'Analyse des besoins et rédaction du cahier des charges avec les tuteurs de stage',
            'Conception de 4 à 6 pages thématiques orientées SEO (min. 600 mots/page) sur la gestion de flotte en Occitanie, les logiciels de suivi, les coûts de gestion et les checklists d\'entretien',
            'Développement back-end structuré en PHP 8 avec architecture orientée pages',
            'Intégration front-end responsive avec Tailwind CSS et JavaScript (menu Hamburger mobile)',
            'Déploiement des fichiers sur le serveur de production via FileZilla (protocole FTP)',
            'Optimisation des images au format .webp avec Squoosh pour améliorer le temps de chargement',
            'Audit des performances et du SEO avec Google Lighthouse et Google Search Console',
            'Versionnement du code source avec Git et GitHub',
        ],

        stack: {
            'Langages': ['PHP 8', 'HTML5', 'CSS3', 'JavaScript'],
            'Framework CSS': ['Tailwind CSS'],
            'Environnement': ['XAMPP', 'Visual Studio Code', 'FileZilla'],
            'SEO & Design': ['Google Lighthouse', 'Google Search Console', 'Squoosh', 'Coolors', 'Photopea', 'Unsplash'],
            'Versionnement': ['Git', 'GitHub'],
        },

        defis: [
            {
                titre: 'Stratégie de contenu SEO',
                description: 'Mener une phase de recherche d\'idées basée sur les besoins réels des gestionnaires de parcs automobiles tout en respectant la contrainte stricte : fournir un contenu dense d\'au moins 600 mots par page pour maximiser le référencement naturel.',
            },
            {
                titre: 'Responsive Design complet',
                description: 'Le site devait être 100% Responsive Design et s\'adapter automatiquement à toutes les résolutions d\'écran sans perte d\'information ni déformation des images. Cela imposait de concevoir un menu "Hamburger" intelligent pour le mobile.',
            },
            {
                titre: 'Optimisation des performances',
                description: 'Le site ayant un but d\'Inbound Marketing, la vitesse de chargement était une contrainte stricte surveillée par Google Lighthouse. L\'utilisation de Tailwind CSS après compilation a permis de rester léger et performant.',
            },
        ],

        bilan: "Ce stage m'a permis de mener un projet web de A à Z en conditions réelles, depuis l'analyse des besoins jusqu'au déploiement en production. J'ai renforcé mes compétences en développement PHP, en intégration Tailwind CSS, en optimisation SEO et en déploiement FTP. Le télétravail m'a également appris à communiquer efficacement avec les tuteurs à distance et à m'organiser de manière autonome.",
    },
];

