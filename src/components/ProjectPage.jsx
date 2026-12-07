import React, { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { CalendarDays, ExternalLink } from 'lucide-react';
import { useProjects } from '../hooks/useProjects';
import { CompetencesPreuves, FichiersProjet } from './ProjectDetails';
import { formatPeriode } from '../lib/format';
import GithubIcon from './GithubIcon';
import { NotFound } from './LegalPages';
import { SITE_NAME } from '../data/pages';
import TechBadge from './TechBadge';

// Les parties de la présentation, dans l'ordre d'affichage.
// Une partie vide dans la base n'est simplement pas affichée.
const sections = [
    { key: 'contexte', titre: 'Contexte' },
    { key: 'objectifs', titre: 'Objectifs' },
    { key: 'realisation', titre: "Ce que j'ai réalisé" },
    { key: 'bilan', titre: 'Bilan' },
];

const Section = ({ titre, children }) => (
    <section className="flex flex-col gap-3">
        <h2 className="text-xl md:text-2xl font-bold">{titre}</h2>
        {children}
    </section>
);

// Page dédiée à un projet : /projets/1
const ProjectPage = () => {
    const { id } = useParams();
    const { projects, loading } = useProjects();
    const project = projects.find((p) => String(p.id) === id);

    // Titre de l'onglet = nom du projet
    useEffect(() => {
        if (project) document.title = `${project.title} | ${SITE_NAME}`;
        else if (!loading) document.title = `Page introuvable | ${SITE_NAME}`;
    }, [project, loading]);

    if (loading) {
        return (
            <div className="flex justify-center py-20">
                <span className="loading loading-spinner loading-lg text-brand"></span>
            </div>
        );
    }
    if (!project) return <NotFound />;

    const periode = formatPeriode(project);
    const hasLink = (url) => url && url !== '#';
    const fichiers = project.fichiers ?? [];
    const nbPreuves = project.preuves?.length ?? 0;

    return (
        <article className="page-card flex flex-col gap-10">
            <Link to="/projets" className="flex items-center gap-2 text-sm font-semibold text-base-content/70 hover:text-brand w-fit">
                Retour aux projets
            </Link>

            {/* En-tête */}
            <header className="flex flex-col gap-4">
                <div>
                    <h1 className="page-title">{project.title}</h1>
                    <p className="mt-2 text-sm text-base-content/60">
                        Projet {project.type.toLowerCase()} - {project.category} - {project.year}
                    </p>
                </div>

                {project.description && (
                    <p className="text-lg text-base-content/70 leading-relaxed">{project.description}</p>
                )}

                {periode && (
                    <p className="flex items-center gap-2 text-sm font-medium">
                        <CalendarDays className="w-4 h-4 text-brand" /> {periode}
                    </p>
                )}

                {(hasLink(project.website) || hasLink(project.github)) && (
                    <div className="flex flex-wrap gap-3">
                        {hasLink(project.website) && (
                            <a href={project.website} target="_blank" rel="noopener noreferrer"
                                className="btn bg-brand hover:bg-brand-dark text-white border-none rounded-full gap-2">
                                <ExternalLink className="w-4 h-4" /> Voir le site
                            </a>
                        )}
                        {hasLink(project.github) && (
                            <a href={project.github} target="_blank" rel="noopener noreferrer"
                                className="btn btn-outline rounded-full gap-2 hover:bg-brand hover:border-brand hover:text-white">
                                <GithubIcon className="w-4 h-4" /> GitHub
                            </a>
                        )}
                    </div>
                )}
            </header>

            {project.image && (
                <img src={project.image} alt={project.title} className="w-full max-h-[28rem] object-cover rounded-3xl shadow-md" />
            )}

            {/* Présentation : contexte, objectifs, réalisation, bilan */}
            {sections.filter((s) => project[s.key]).map((s) => (
                <Section key={s.key} titre={s.titre}>
                    <p className="leading-relaxed whitespace-pre-line text-base-content/80">{project[s.key]}</p>
                </Section>
            ))}

            {project.technologies?.length > 0 && (
                <Section titre="Technologies utilisées">
                    <div className="flex flex-wrap gap-2">
                        {project.technologies.map((tech) => (
                            <TechBadge key={tech} nom={tech} taille="md" />
                        ))}
                    </div>
                </Section>
            )}

            {project.competences?.length > 0 && (
                <Section titre="Compétences du référentiel BTS SIO mobilisées">
                    <p className="text-sm text-base-content/60 -mt-1">
                        {nbPreuves > 0
                            ? 'Clique sur une compétence pour consulter la preuve associée.'
                            : 'Les preuves de ce projet seront bientôt ajoutées.'}
                    </p>
                    <CompetencesPreuves project={project} />
                </Section>
            )}

            {fichiers.length > 0 && (
                <Section titre="Fichiers du projet">
                    <FichiersProjet fichiers={fichiers} />
                </Section>
            )}
        </article>
    );
};

export default ProjectPage;
