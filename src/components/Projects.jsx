import React from 'react';
import { Link, Navigate, useSearchParams } from 'react-router-dom';
import { CheckCircle2, X } from 'lucide-react';
import { useProjects } from '../hooks/useProjects';
import { competencesBTS } from '../data/projects';
import TechBadge from './TechBadge';

// Pastille de filtre (Tous, Stage, Scolaire...)
const Pill = ({ active, onClick, children }) => (
    <button
        type="button"
        onClick={onClick}
        aria-pressed={active}
        className={`px-4 py-1.5 rounded-full text-sm font-semibold border-2 transition-colors ${
            active
                ? 'bg-brand border-brand text-white'
                : 'border-brand/30 text-base-content/70 hover:border-brand hover:text-brand'
        }`}
    >
        {children}
    </button>
);

const Projects = () => {
    // Les projets viennent de la base Supabase
    const { projects, loading } = useProjects();

    // Les filtres sont dans l'adresse (/projets?type=Stage&competence=projet) :
    // le lien filtré peut être partagé, et le bouton "retour" garde les filtres.
    const [searchParams, setSearchParams] = useSearchParams();

    // Anciens liens /projets?projet=3 -> nouvelle page /projets/3
    const ancienLien = searchParams.get('projet');
    if (ancienLien) return <Navigate to={`/projets/${ancienLien}`} replace />;

    const type = searchParams.get('type') ?? 'Tous';
    const competence = searchParams.get('competence') ?? '';

    const setFilter = (key, value) => {
        const next = new URLSearchParams(searchParams);
        if (!value || value === 'Tous') next.delete(key);
        else next.set(key, value);
        setSearchParams(next, { replace: true });
    };

    // Types présents dans les projets (Stage, Scolaire, Personnel...)
    const types = ['Tous', ...new Set(projects.map((p) => p.type))];

    const filtered = projects.filter(
        (p) =>
            (type === 'Tous' || p.type === type) &&
            (!competence || p.competences?.includes(competence)),
    );
    const hasFilter = type !== 'Tous' || competence;

    return (
        <div className="page-card">
            <h1 className="page-title mb-10">Projets</h1>

            {/* Filtres */}
            <div className="flex flex-col lg:flex-row lg:items-center gap-4 mb-4">
                <div className="flex flex-wrap gap-2">
                    {types.map((t) => (
                        <Pill key={t} active={type === t} onClick={() => setFilter('type', t)}>{t}</Pill>
                    ))}
                </div>
                <select
                    aria-label="Filtrer par compétence"
                    className="select select-bordered select-sm rounded-full lg:ml-auto lg:max-w-sm w-full"
                    value={competence}
                    onChange={(e) => setFilter('competence', e.target.value)}
                >
                    <option value="">Toutes les compétences</option>
                    {competencesBTS.map((c) => (
                        <option key={c.id} value={c.id}>{c.title}</option>
                    ))}
                </select>
            </div>

            <div className="flex items-center gap-3 mb-8 text-sm text-base-content/60">
                <span>{filtered.length} projet{filtered.length > 1 ? 's' : ''}</span>
                {hasFilter && (
                    <button type="button" onClick={() => setSearchParams({}, { replace: true })}
                        className="flex items-center gap-1 text-brand font-semibold hover:underline">
                        <X className="w-3.5 h-3.5" /> Réinitialiser
                    </button>
                )}
            </div>

            {loading && (
                <div className="flex justify-center py-10">
                    <span className="loading loading-spinner loading-lg text-brand"></span>
                </div>
            )}

            {!loading && filtered.length === 0 && (
                <p className="text-center py-16 text-base-content/50">Aucun projet ne correspond à ces filtres.</p>
            )}

            {/* Grille : toute la carte mène à la page du projet */}
            {/* 1 colonne sur téléphone, 2 sur ordinateur ; cartes carrées aux coins arrondis */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
                {filtered.map((project) => {
                    const nbPreuves = project.preuves?.length ?? 0;
                    const technos = project.technologies ?? [];
                    return (
                        <Link
                            key={project.id}
                            data-anim
                            to={`/projets/${project.id}`}
                            className="group aspect-square flex flex-col bg-white border border-base-300 hover:border-brand rounded-[2.5rem] overflow-hidden shadow-[0_8px_30px_rgba(16,24,40,0.08)] hover:shadow-[0_16px_40px_rgba(16,24,40,0.16)] hover:-translate-y-1 transition-all duration-300"
                        >
                            {/* L'image prend toute la place qui reste au-dessus du texte */}
                            <div className="relative flex-1 min-h-0 bg-base-200 overflow-hidden">
                                {project.image ? (
                                    <img src={project.image} alt="" loading="lazy"
                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                                ) : (
                                    <div className="w-full h-full flex items-center justify-center text-sm text-base-content/40">Aperçu à venir</div>
                                )}
                                <span className={`absolute top-5 left-5 rounded-full px-3 py-1 text-xs font-bold shadow ${
                                    project.type === 'Stage' ? 'bg-brand text-white' : 'bg-base-100 text-brand'
                                }`}>
                                    {project.type} - {project.year}
                                </span>
                            </div>

                            <div className="flex flex-col shrink-0 px-5 pt-4 pb-5 sm:px-6 sm:pt-5 sm:pb-6 md:px-8 md:pt-6 md:pb-7">
                                <h2 className="font-display font-bold text-lg sm:text-xl md:text-2xl leading-snug line-clamp-2 text-slate-700 group-hover:text-brand transition-colors">{project.title}</h2>
                                <p className="text-xs text-base-content/50 mt-1">{project.category}</p>
                                {project.description && (
                                    <p className="hidden sm:block text-sm text-base-content/70 mt-2 line-clamp-2">{project.description}</p>
                                )}

                                <div className="hidden sm:flex flex-wrap gap-1.5 mt-4">
                                    {technos.slice(0, 4).map((tech) => (
                                        <TechBadge key={tech} nom={tech} />
                                    ))}
                                    {technos.length > 4 && (
                                        <span className="text-xs text-base-content/50 px-1 py-0.5">+{technos.length - 4}</span>
                                    )}
                                </div>

                                <div className="flex items-center justify-between mt-3 pt-3 sm:mt-4 sm:pt-4 border-t border-base-200 text-sm">
                                    <span className={`flex items-center gap-1.5 font-medium ${nbPreuves ? 'text-brand' : 'text-base-content/40'}`}>
                                        <CheckCircle2 className="w-4 h-4" />
                                        {nbPreuves ? `${nbPreuves} preuve${nbPreuves > 1 ? 's' : ''}` : 'Preuves à venir'}
                                    </span>
                                    <span className="font-semibold text-brand group-hover:underline">Voir le projet</span>
                                </div>
                            </div>
                        </Link>
                    );
                })}
            </div>
        </div>
    );
};

export default Projects;
