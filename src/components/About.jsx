import React from 'react';
import { Music, Bike } from 'lucide-react';
import { logoDe, iconeDe } from './TechBadge';
import { useContenu } from '../hooks/useContenu';
import * as defaut from '../data/contenu';


// ---------- Données de la page ----------

// ---------- Petits composants ----------

// Titre de section en deux tons : "MON" foncé, "PARCOURS" gris clair
const SectionTitle = ({ dark, light }) => (
    <h2 className="font-display font-bold uppercase tracking-tight text-4xl md:text-5xl leading-none mb-8">
        <span className="text-slate-800">{dark}</span>{' '}
        <span className="text-slate-300">{light}</span>
    </h2>
);

// Carte d'une expérience : pastille de couleur, nom en gras, rôle et détails
const ItemCard = ({ titre, role, lieu, date, texte, points, couleur }) => (
    <article className="rounded-2xl border border-base-300 bg-white px-5 py-4 md:px-6 md:py-5 hover:border-brand/40 hover:shadow-[0_8px_24px_rgba(16,24,40,0.06)] transition-all">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className={`w-2 h-2 rounded-full shrink-0 ${couleur}`} />
            <h3 className="font-display font-bold text-lg md:text-xl text-slate-800">{titre}</h3>
            <span className="ml-auto text-xs font-medium text-base-content/50">{date}</span>
        </div>
        <p className="mt-1.5 pl-5 text-sm text-base-content/60">
            {role || lieu}
            {texte && <> — {texte}</>}
        </p>
        {points && (
            <ul className="mt-2 pl-5 text-sm text-base-content/60 space-y-0.5">
                {points.map((p) => (
                    <li key={p} className="flex gap-2"><span className="text-base-content/30">–</span>{p}</li>
                ))}
            </ul>
        )}
    </article>
);

// Tuile d'une techno : logo dans un carré teinté, nom et sous-titre
const StackTile = ({ nom, sous, teinte }) => {
    const logo = logoDe(nom);
    const Icone = iconeDe(nom);
    return (
        <div className="rounded-2xl border border-base-300 bg-white p-4 md:p-5 hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(16,24,40,0.06)] transition-all">
            <div className={`w-10 h-10 rounded-xl ${teinte} flex items-center justify-center`}>
                {logo ? <img src={logo} alt="" className="w-5 h-5 object-contain" /> : <Icone className="w-5 h-5 text-brand" />}
            </div>
            <p className="mt-4 font-display font-semibold text-slate-800 leading-tight">{nom}</p>
            <p className="mt-0.5 text-xs text-base-content/50">{sous}</p>
        </div>
    );
};

// ---------- Page ----------

const About = () => {
    // Contenu modifiable depuis l'admin (Supabase), sinon contenu de départ
    const formations = useContenu('about-formations', defaut.formations);
    const experiences = useContenu('about-experiences', defaut.experiences);
    const projetsScolaires = useContenu('about-projets', defaut.projetsScolaires);
    const stack = useContenu('about-stack', defaut.stack);
    const softSkills = useContenu('about-softskills', defaut.softSkills).map((s) => s.nom);
    return (
        <div className="page-card">
            {/* Grand titre en deux tons, puis la présentation */}
            <header className="mb-16 md:mb-24">
                <p className="text-sm font-semibold uppercase tracking-widest text-brand mb-4">À propos</p>
                <h1 className="font-display font-extrabold uppercase leading-[0.9] tracking-[-0.02em] text-[clamp(2rem,7.8vw,7.5rem)]">
                    <span className="block text-slate-900">Développeur</span>
                    <span className="block text-slate-200">Full Stack</span>
                </h1>
                <p className="mt-8 max-w-3xl text-lg md:text-2xl text-base-content/60 leading-relaxed">
                    Moi c'est Axel Didier Boussou, étudiant en BTS SIO option SLAM à l'EPSI d'Arras. Passionné de
                    développement web, sérieux, rigoureux et polyvalent, je recherche une{' '}
                    <span className="text-brand font-semibold">alternance en développement full stack</span> pour
                    progresser et m'investir dans des projets concrets.
                </p>
            </header>

            <div>
                <div className="space-y-16 md:space-y-20">
                    <section>
                        <SectionTitle dark="Mon" light="parcours" />
                        <div className="space-y-4">
                            {formations.map((f) => <ItemCard key={f.titre} {...f} />)}
                        </div>
                    </section>

                    <section>
                        <SectionTitle dark="Mes" light="expériences" />
                        <div className="space-y-4">
                            {experiences.map((e) => <ItemCard key={e.titre} {...e} />)}
                        </div>
                    </section>

                    <section>
                        <SectionTitle dark="Projets" light="scolaires" />
                        <div className="space-y-4">
                            {projetsScolaires.map((p) => <ItemCard key={p.titre} {...p} />)}
                        </div>
                    </section>

                    <section>
                        <SectionTitle dark="Ma" light="stack" />
                        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 md:gap-4">
                            {stack.map((t) => <StackTile key={t.nom} {...t} />)}
                        </div>
                    </section>

                    <section>
                        <SectionTitle dark="Soft" light="skills" />
                        <div className="flex flex-wrap gap-2">
                            {softSkills.map((s) => (
                                <span key={s} className="rounded-full border border-base-300 bg-white px-4 py-1.5 text-sm text-slate-700">
                                    {s}
                                </span>
                            ))}
                        </div>
                    </section>

                    <section className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="rounded-2xl border border-base-300 bg-white p-5">
                            <h3 className="font-display font-bold text-lg text-slate-800 mb-3">Langues</h3>
                            <ul className="text-sm text-base-content/70 space-y-1">
                                <li><span className="font-medium text-slate-800">Français</span> : natif</li>
                                <li><span className="font-medium text-slate-800">Anglais</span> : A1</li>
                            </ul>
                        </div>
                        <div className="rounded-2xl border border-base-300 bg-white p-5">
                            <h3 className="font-display font-bold text-lg text-slate-800 mb-3">Centres d'intérêt</h3>
                            <ul className="text-sm text-base-content/70 space-y-1">
                                <li>⚽ Football</li>
                                <li className="flex items-center gap-1.5"><Bike className="w-4 h-4" /> Vélo</li>
                                <li className="flex items-center gap-1.5"><Music className="w-4 h-4" /> Piano · Batterie · Beatmaking</li>
                            </ul>
                        </div>
                    </section>
                </div>
            </div>
        </div>
    );
};

export default About;
