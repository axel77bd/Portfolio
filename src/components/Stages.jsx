import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
    Briefcase, Calendar, MapPin, CheckCircle,
    ExternalLink, Maximize2, Monitor, Wrench, Globe, Clock
} from 'lucide-react';
import Modal from './Modal';
import { useContenu } from '../hooks/useContenu';
import { stages as stagesDefaut } from '../data/contenu';
import TechBadge from './TechBadge';


const Stages = () => {
    // Contenu modifiable depuis l'admin (Supabase), sinon contenu de départ
    const stages = useContenu('stages', stagesDefaut);
    // Stage dont la fenêtre de détails est ouverte (null = aucune)
    const [openId, setOpenId] = useState(null);

    return (
        <div className="page-card">

            {/* En-tête */}
            <div className="mb-14">
                <h1 className="page-title">Stages</h1>
                <p className="mt-4 text-base md:text-lg text-base-content/60 max-w-2xl">
                    Retrouvez ici les détails de mes périodes d'immersion en entreprise réalisées dans le cadre de mon BTS SIO SLAM.
                </p>
            </div>

            {/* Frise : l'année reste collée à gauche pendant que le stage défile à côté */}
            <section>
                <ol className="flex flex-col gap-20 md:gap-28">
                    {stages.map((stage) => {
                        const technos = Object.values(stage.stack).flat();
                        return (
                            <li key={stage.id} className="md:grid md:grid-cols-[9rem_1fr] md:gap-10">
                                {/* Colonne de gauche : ligne verticale + année qui reste visible */}
                                <div className="relative hidden md:block">
                                    <span className="absolute left-[7px] top-0 bottom-0 w-px bg-base-300" />
                                    <div className="sticky top-32 flex items-center gap-3 py-2 bg-white/0">
                                        <span className="relative z-10 w-[15px] h-[15px] rounded-full border-2 border-brand bg-white ring-4 ring-white" />
                                        <span className="text-4xl font-extrabold tracking-tight text-base-content/25">{stage.annee}</span>
                                    </div>
                                </div>

                                <article>
                                    <p className="md:hidden text-2xl font-extrabold text-base-content/25 mb-2">{stage.annee}</p>
                                    <p className="text-sm font-semibold uppercase tracking-wide text-base-content/50">{stage.year}</p>
                                    <h3 className="mt-2 text-3xl md:text-5xl font-extrabold tracking-tight text-brand leading-tight">
                                        {stage.title} chez {stage.company}
                                    </h3>
                                    <div className="flex flex-wrap gap-x-5 gap-y-1 mt-4 text-sm text-base-content/70">
                                        <span className="flex items-center gap-1.5"><Calendar className="w-4 h-4 text-brand" />{stage.period}</span>
                                        <span className="flex items-center gap-1.5"><Clock className="w-4 h-4 text-brand" />{stage.duration}</span>
                                        <span className="flex items-center gap-1.5"><MapPin className="w-4 h-4 text-brand" />{stage.location}</span>
                                    </div>

                                    <p className="mt-6 max-w-3xl text-base md:text-lg text-base-content/75 leading-relaxed">
                                        {stage.context}
                                    </p>

                                    {/* 3 missions clés */}
                                    <ul className="mt-6 space-y-2.5 max-w-3xl">
                                        {stage.highlights.map((h) => (
                                            <li key={h} className="flex items-start gap-2.5 text-base-content/80">
                                                <CheckCircle className="w-5 h-5 text-brand shrink-0 mt-0.5" />
                                                <span>{h}</span>
                                            </li>
                                        ))}
                                    </ul>

                                    {/* Technos (les 8 premières) */}
                                    <div className="flex flex-wrap gap-1.5 mt-6">
                                        {technos.slice(0, 8).map((t) => (
                                            <TechBadge key={t} nom={t} />
                                        ))}
                                        {technos.length > 8 && (
                                            <span className="text-xs text-base-content/50 px-2 py-1">+{technos.length - 8} autres</span>
                                        )}
                                    </div>

                                    {/* Actions */}
                                    <div className="flex flex-wrap gap-3 mt-7">
                                        {stage.projectId && (
                                            <Link to={`/projets/${stage.projectId}`} className="btn btn-sm h-10 px-4 bg-neutral-900 hover:bg-brand text-white border-none rounded-lg">
                                                Voir le projet réalisé
                                            </Link>
                                        )}
                                        <button type="button" onClick={() => setOpenId(stage.id)}
                                            className="btn btn-sm h-10 px-4 btn-outline rounded-lg gap-2 hover:bg-brand hover:border-brand hover:text-white">
                                            <Maximize2 className="w-4 h-4" /> Tous les détails
                                        </button>
                                        {stage.website && (
                                            <a href={stage.website} target="_blank" rel="noopener noreferrer"
                                                className="btn btn-sm h-10 btn-ghost rounded-lg gap-2 text-brand">
                                                <ExternalLink className="w-4 h-4" /> {stage.websiteLabel}
                                            </a>
                                        )}
                                    </div>

                                    {/* Grand visuel du stage */}
                                    {stage.image && (
                                        <a href={stage.website || undefined} target="_blank" rel="noopener noreferrer"
                                            className="group mt-10 block overflow-hidden rounded-3xl bg-white shadow-[0_12px_40px_rgba(16,24,40,0.12)]">
                                            <div className="aspect-[16/9] flex items-center justify-center p-10 md:p-20">
                                                <img src={stage.image} alt={`Logo ${stage.company}`}
                                                    className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-500" />
                                            </div>
                                        </a>
                                    )}
                                </article>

                                {/* Détails complets, par-dessus la page */}
                                <Modal
                                    open={openId === stage.id}
                                    onClose={() => setOpenId(null)}
                                    title={`${stage.title} - ${stage.company}`}
                                    subtitle={`${stage.period} - ${stage.duration}`}
                                >
                                    <div className="space-y-5">
                                        <p className="text-sm text-base-content/70 leading-relaxed">{stage.context}</p>

                                        <div>
                                            <h4 className="font-bold text-sm mb-3 text-base-content/80">Missions principales</h4>
                                            <ul className="space-y-2">
                                                {stage.missions.map((m, i) => (
                                                    <li key={i} className="flex items-start gap-2.5 text-sm text-base-content/70">
                                                        <CheckCircle className="w-4 h-4 text-brand shrink-0 mt-0.5" />
                                                        <span>{m}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>

                                        <div>
                                            <h4 className="font-bold text-sm mb-3 text-base-content/80">Stack technique</h4>
                                            <div className="space-y-2">
                                                {Object.entries(stage.stack).map(([cat, items]) => (
                                                    <div key={cat} className="flex flex-wrap items-center gap-2">
                                                        <span className="text-xs text-base-content/50 w-32 shrink-0">{cat} :</span>
                                                        <div className="flex flex-wrap gap-1.5">
                                                            {items.map((item) => (
                                                                <TechBadge key={item} nom={item} />
                                                            ))}
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>

                                        <div>
                                            <div className="flex items-center gap-2 mb-2">
                                                <Globe className="w-4 h-4 text-brand" />
                                                <h4 className="font-bold text-sm text-base-content/80">L'entreprise</h4>
                                            </div>
                                            <p className="text-sm text-base-content/70 leading-relaxed">{stage.entreprise}</p>
                                        </div>

                                        <div>
                                            <div className="flex items-center gap-2 mb-2">
                                                <Wrench className="w-4 h-4 text-brand" />
                                                <h4 className="font-bold text-sm text-base-content/80">Défis & Contraintes</h4>
                                            </div>
                                            <ul className="space-y-1.5">
                                                {stage.challenges.map((c, i) => (
                                                    <li key={i} className="flex items-start gap-2 text-sm text-base-content/70">
                                                        <span className="text-brand-light">-</span>
                                                        <span>{c}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>

                                        <div>
                                            <div className="flex items-center gap-2 mb-2">
                                                <Monitor className="w-4 h-4 text-brand" />
                                                <h4 className="font-bold text-sm text-base-content/80">Environnement de travail</h4>
                                            </div>
                                            <p className="text-sm text-base-content/70">
                                                Stage réalisé intégralement en <span className="font-medium text-base-content">télétravail</span>,
                                                avec un ordinateur personnel, une connexion Internet et un environnement XAMPP en local
                                                pour le développement et les tests.
                                            </p>
                                        </div>
                                    </div>
                                </Modal>
                            </li>
                        );
                    })}

                    {/* Prochain stage : à venir */}
                    <li className="md:grid md:grid-cols-[9rem_1fr] md:gap-10">
                        <div className="relative hidden md:block">
                            <div className="flex items-center gap-3 py-2">
                                <span className="w-[15px] h-[15px] rounded-full border-2 border-dashed border-base-content/30 bg-white" />
                                <span className="text-4xl font-extrabold tracking-tight text-base-content/15">2027</span>
                            </div>
                        </div>
                        <div>
                            <p className="md:hidden text-2xl font-extrabold text-base-content/15 mb-2">2027</p>
                            <p className="text-sm font-semibold uppercase tracking-wide text-base-content/40">2ème année BTS SIO</p>
                            <div className="mt-3 border-2 border-dashed border-base-300 rounded-3xl p-6 text-base-content/50 flex items-center gap-3">
                                <Briefcase className="w-6 h-6 opacity-50" />
                                <span>Stage de 2ème année (à venir)</span>
                            </div>
                        </div>
                    </li>
                </ol>
            </section>
        </div>
    );
};

export default Stages;
