import React from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Eye } from 'lucide-react';
import ContenuEditor from './ContenuEditor';
import * as defaut from '../data/contenu';

// ---------------------------------------------------------------------
// Pages de l'admin pour modifier le contenu du site (hors projets).
// Chaque page regroupe un ou plusieurs blocs (une clé dans site_content).
// ---------------------------------------------------------------------

const couleurs = [
    { value: 'bg-brand', label: 'Vert (couleur du site)' },
    { value: 'bg-amber-400', label: 'Jaune' },
    { value: 'bg-lime-400', label: 'Vert clair' },
    { value: 'bg-sky-400', label: 'Bleu' },
    { value: 'bg-violet-400', label: 'Violet' },
    { value: 'bg-rose-400', label: 'Rose' },
    { value: 'bg-base-content/30', label: 'Gris' },
];

const teintes = [
    { value: 'bg-slate-100', label: 'Gris' },
    { value: 'bg-blue-50', label: 'Bleu' },
    { value: 'bg-sky-50', label: 'Bleu ciel' },
    { value: 'bg-cyan-50', label: 'Cyan' },
    { value: 'bg-indigo-50', label: 'Indigo' },
    { value: 'bg-emerald-50', label: 'Vert' },
    { value: 'bg-yellow-50', label: 'Jaune' },
    { value: 'bg-amber-50', label: 'Ambre' },
    { value: 'bg-orange-50', label: 'Orange' },
    { value: 'bg-red-50', label: 'Rouge' },
    { value: 'bg-pink-50', label: 'Rose' },
];

const champsParcours = [
    { key: 'titre', label: 'Titre' },
    { key: 'date', label: 'Dates', aide: '2025 - 2027' },
    { key: 'role', label: 'Rôle', aide: 'Stage développeur web' },
    { key: 'lieu', label: 'Lieu (si pas de rôle)' },
    { key: 'texte', label: 'Texte court', large: true },
    { key: 'points', label: 'Détails', type: 'lignes', large: true },
    { key: 'couleur', label: 'Couleur de la pastille', type: 'select', options: couleurs },
];

const pagesContenu = {
    stages: {
        titre: 'Stages',
        lien: '/stages',
        blocs: [{
            cle: 'stages',
            titre: 'Stages',
            description: 'Chaque stage apparaît sur la frise de la page Stages, avec sa fenêtre de détails.',
            defaut: defaut.stages,
            titreItem: (s) => (s.title ? `${s.annee ?? ''} · ${s.title} chez ${s.company}` : ''),
            nouvelItem: { highlights: [], missions: [], challenges: [], stack: {} },
            champs: [
                { key: 'title', label: 'Poste', aide: 'Développeur Web' },
                { key: 'company', label: 'Entreprise' },
                { key: 'annee', label: 'Année affichée sur la frise', aide: '2026' },
                { key: 'year', label: 'Niveau', aide: '1ère année BTS SIO' },
                { key: 'period', label: 'Période', aide: '21 avril 2026 - 26 mai 2026' },
                { key: 'duration', label: 'Durée', aide: '5 semaines' },
                { key: 'location', label: 'Lieu' },
                { key: 'projectId', label: 'N° du projet lié (page /projets/N)', type: 'nombre' },
                { key: 'website', label: 'Site web (URL)' },
                { key: 'websiteLabel', label: 'Texte du lien du site' },
                { key: 'image', label: 'Image', aide: '/images/mon-image.webp ou URL', large: true },
                { key: 'context', label: 'Contexte', type: 'textarea', large: true },
                { key: 'entreprise', label: "Présentation de l'entreprise", type: 'textarea', large: true },
                { key: 'highlights', label: 'Points forts (frise)', type: 'lignes', large: true },
                { key: 'missions', label: 'Missions', type: 'lignes', large: true },
                { key: 'stack', label: 'Technologies', type: 'groupes', large: true },
                { key: 'challenges', label: 'Défis', type: 'lignes', large: true },
            ],
        }],
    },
    certifications: {
        titre: 'Certifications',
        lien: '/certifications',
        blocs: [{
            cle: 'certifications',
            titre: "Modules de l'Atelier RGPD (CNIL)",
            description: "La moyenne et le nombre de modules se recalculent seuls. Le PDF doit être dans public/certificats ou à une URL.",
            defaut: defaut.certifications,
            titreItem: (c) => c.title,
            nouvelItem: { issuer: "CNIL - L'Atelier RGPD" },
            champs: [
                { key: 'title', label: 'Titre', aide: 'Module 7 : ...', large: true },
                { key: 'issuer', label: 'Organisme' },
                { key: 'score', label: 'Score', aide: '100 %' },
                { key: 'date', label: "Date d'obtention", aide: '1 octobre 2026' },
                { key: 'file', label: 'Fichier PDF', aide: '/certificats/Certificat1.pdf' },
                { key: 'description', label: 'Description', type: 'textarea', large: true },
            ],
        }],
    },
    veille: {
        titre: 'Veille technologique',
        lien: '/veille',
        blocs: [{
            cle: 'veille-articles',
            titre: 'Articles de veille',
            description: "Les articles affichés en bas de la page Veille. Mets les plus récents en haut.",
            defaut: defaut.veilleArticles,
            titreItem: (a) => `Axe ${a.axe} · ${a.title}`,
            nouvelItem: { axe: 1, tags: [] },
            champs: [
                { key: 'title', label: "Titre de l'article", large: true },
                { key: 'source', label: 'Source', aide: 'Redis Blog' },
                { key: 'date', label: 'Date', aide: '2 novembre 2026' },
                { key: 'url', label: 'Lien (URL)', large: true },
                {
                    key: 'axe', label: 'Axe', type: 'select', nombre: true,
                    options: [
                        { value: '1', label: '1 · Architecture et intégration' },
                        { value: '2', label: '2 · Performance et optimisation' },
                        { value: '3', label: '3 · Sécurité et gestion des clés' },
                    ],
                },
                { key: 'tags', label: 'Mots-clés', type: 'tags' },
                { key: 'summary', label: 'Résumé', type: 'textarea', large: true },
            ],
        }],
    },
    formations: {
        titre: 'Formations', lien: '/a-propos',
        blocs: [{
            cle: 'about-formations', titre: 'Mon parcours', description: 'Section « Mon parcours » de la page À propos.',
            defaut: defaut.formations, titreItem: (f) => `${f.titre} · ${f.date}`, nouvelItem: { couleur: 'bg-brand' }, champs: champsParcours,
        }],
    },
    experiences: {
        titre: 'Expériences', lien: '/a-propos',
        blocs: [{
            cle: 'about-experiences', titre: 'Mes expériences', description: 'Section « Mes expériences » de la page À propos.',
            defaut: defaut.experiences, titreItem: (f) => `${f.titre} · ${f.date}`, nouvelItem: { couleur: 'bg-brand' }, champs: champsParcours,
        }],
    },
    'projets-scolaires': {
        titre: 'Projets scolaires', lien: '/a-propos',
        blocs: [{
            cle: 'about-projets', titre: 'Projets scolaires', description: 'Section « Projets scolaires » de la page À propos.',
            defaut: defaut.projetsScolaires, titreItem: (f) => `${f.titre} · ${f.date}`, nouvelItem: { couleur: 'bg-sky-400' }, champs: champsParcours,
        }],
    },
    technologies: {
        titre: 'Technologies', lien: '/a-propos',
        blocs: [{
            cle: 'about-stack', titre: 'Ma stack',
            description: 'Section « Ma stack » de la page À propos. Le logo est trouvé à partir du nom (PHP, JavaScript, Git...).',
            defaut: defaut.stack, titreItem: (t) => `${t.nom} · ${t.sous}`, nouvelItem: { teinte: 'bg-slate-100' },
            champs: [
                { key: 'nom', label: 'Technologie' },
                { key: 'sous', label: 'Sous-titre', aide: 'Back-end' },
                { key: 'teinte', label: 'Couleur de fond du logo', type: 'select', options: teintes },
            ],
        }],
    },
    'soft-skills': {
        titre: 'Soft skills', lien: '/a-propos',
        blocs: [{
            cle: 'about-softskills', titre: 'Soft skills', description: 'Section « Soft skills » de la page À propos.',
            defaut: defaut.softSkills, titreItem: (x) => x.nom, champs: [{ key: 'nom', label: 'Qualité' }],
        }],
    },
};

const AdminContenu = ({ page }) => {
    const config = pagesContenu[page];
    // /admin/stages?nouveau=1 : ouvre directement un nouvel élément (actions rapides)
    const [searchParams, setSearchParams] = useSearchParams();
    const nouveau = searchParams.get('nouveau') === '1';
    return (
        <>
            <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                <h1 className="font-display text-3xl md:text-4xl font-bold text-slate-900">{config.titre}</h1>
                <Link to={config.lien} target="_blank" className="btn btn-sm btn-ghost gap-2">
                    <Eye className="w-4 h-4" /> Voir la page
                </Link>
            </div>
            {config.blocs.map((b, i) => (
                <ContenuEditor key={b.cle} {...b}
                    ajouterAuChargement={nouveau && i === 0}
                    onAjoute={() => setSearchParams({}, { replace: true })} />
            ))}
        </>
    );
};

export default AdminContenu;
