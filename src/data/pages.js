// Liste centrale des pages : utilisée par la navbar, le pied de page,
// le plan du site et le titre de l'onglet.
export const mainPages = [
    { to: '/', label: 'Accueil', group: 'Pages principales' },
    { to: '/a-propos', label: 'À propos', group: 'Pages principales' },
    { to: '/competences', label: 'Compétences', group: 'Compétences & Formations' },
    { to: '/projets', label: 'Projets', group: 'Réalisations' },
    { to: '/stages', label: 'Stages', group: 'Réalisations' },
    { to: '/certifications', label: 'Certifications', group: 'Compétences & Formations' },
    { to: '/veille', label: 'Veille', group: 'Réalisations' },
];

export const contactPage = { to: '/contact', label: 'Contact', group: 'Pages principales' };

export const legalPages = [
    { to: '/plan-du-site', label: 'Plan du site', group: 'Informations légales' },
    { to: '/mentions-legales', label: 'Mentions légales', group: 'Informations légales' },
    { to: '/confidentialite', label: 'Politique de confidentialité', group: 'Informations légales' },
];

export const allPages = [...mainPages, contactPage, ...legalPages];

export const SITE_NAME = 'Axel Boussou';
export const EMAIL = 'didier4boussou@gmail.com';
export const GITHUB_URL = 'https://github.com/axel77bd';
export const CV_URL = '/CV_Axel_Boussou.pdf';
export const LINKEDIN_URL = 'https://www.linkedin.com/in/axel-didier-boussou-45a380384/';
