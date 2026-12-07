import fleteo from '../assets/fleteo.webp';

// Compétences du bloc 1 du référentiel BTS SIO
export const competencesBTS = [
    { id: 'patrimoine', title: 'Gérer le patrimoine informatique' },
    { id: 'incidents', title: "Répondre aux incidents et aux demandes d'assistance et d'évolution" },
    { id: 'presence', title: "Développer la présence en ligne de l'organisation" },
    { id: 'projet', title: 'Travailler en mode projet' },
    { id: 'service', title: 'Mettre à disposition des utilisateurs un service informatique' },
    { id: 'developpement-pro', title: 'Organiser son développement professionnel' },
];

// Pour ajouter un projet : copier un bloc et adapter les champs.
// "competences" reprend les id de competencesBTS ci-dessus.
export const projects = [
    {
        id: 1,
        type: 'Stage',
        category: 'Application Web',
        year: 2026,
        title: 'Fleteo-ressources',
        description: "Site web ressources de l'entreprise fleteo, pour partager des astuces et des tutos entre chauffeurs.",
        technologies: ['Html', 'Tailwind', 'css', 'javascript', 'php'],
        image: fleteo,
        github: 'https://github.com/Fleteo/fleteo-ressources',
        website: 'https://ressources.fleteo.fr/',
        competences: ['presence', 'projet', 'service', 'developpement-pro'],
    },
    {
        id: 2,
        type: 'Scolaire',
        category: 'Application Web',
        year: 2025,
        title: 'Projet boite livrables',
        description: 'Application web et mobile développée dans le cadre de ma formation SLAM.',
        technologies: ['Html', 'css', 'php'],
        image: null,
        github: '#',
        website: '#',
        competences: ['projet', 'service'],
    },
    {
        id: 3,
        type: 'Scolaire',
        category: 'Application Web',
        year: 2026,
        title: 'Blog PHP avec Twig',
        description: "Site de blog réalisé en cours de PHP : articles avec image, commentaires, comptes utilisateurs avec profil, espace d'administration (catégories, utilisateurs) et formulaire de contact. Le HTML est séparé du PHP grâce à Twig, les requêtes SQL sont préparées avec PDO et les mots de passe hashés.",
        technologies: ['PHP 8', 'Twig', 'MySQL / MariaDB', 'PDO', 'Bootstrap 5', 'Composer'],
        // Capture d'écran hébergée dans le dépôt GitHub du projet (docs/apercu.png)
        image: 'https://github.com/axel77bd/php/raw/main/docs/apercu.png',
        github: 'https://github.com/axel77bd/php',
        website: '#',
        competences: ['service', 'developpement-pro'],
    },
    {
        id: 5,
        type: 'Scolaire',
        category: 'Infrastructure / Réseau',
        year: 2026,
        title: "Installation d'une infrastructure système Web",
        description: "Mise en place d'une infrastructure complète pour héberger un site web : domaine Active Directory avec DNS et DHCP sous Windows Server 2022, serveur LAMP sous Debian 12 hébergeant WordPress, et sécurisation avec pare-feu, SSH, SFTP et Fail2ban.",
        technologies: ['Windows Server 2022', 'Active Directory', 'DNS', 'DHCP', 'Debian 12', 'Apache2', 'MariaDB', 'PHP', 'WordPress', 'SSH / SFTP', 'Fail2ban'],
        image: null,
        github: '#',
        website: '#',
        competences: ['patrimoine', 'service', 'projet'],
        fichiers: [
            { nom: 'Presentation-infrastructure-web.pdf', url: '/documents/Presentation-infrastructure-web.pdf', taille: 15256929 },
        ],
    },
];
