import React from 'react';
import { Link } from 'react-router-dom';
import {
    AlertCircle, ArrowRight, Award, Briefcase, BriefcaseBusiness, Code2, FolderOpen,
    GraduationCap, Plus, Radio, ShieldCheck,
} from 'lucide-react';
import { useContenu } from '../hooks/useContenu';
import * as defaut from '../data/contenu';
import { competencesBTS } from '../data/projects';

// Ce qui manque à un projet pour être "complet" devant le jury
const manques = (p) => {
    const list = [];
    const preuves = p.preuves ?? [];
    const sansPreuve = (p.competences ?? []).filter((c) => !preuves.some((pr) => pr.competence === c));
    if (sansPreuve.length) list.push(`${sansPreuve.length} compétence${sansPreuve.length > 1 ? 's' : ''} sans preuve`);
    if (!p.start_date && !p.end_date) list.push('dates');
    if (!p.contexte && !p.realisation) list.push('présentation');
    if (!(p.fichiers ?? []).length) list.push('fichiers');
    if (!p.image) list.push('image');
    return list;
};

// Chiffre clé : icône dans un carré coloré, libellé, valeur
const StatCard = ({ icon: Icon, label, value, sub, teinte, to }) => (
    <Link to={to} className="group bg-white rounded-2xl border border-slate-200 p-4 flex items-center gap-4 hover:border-brand/40 hover:shadow-[0_8px_24px_rgba(15,23,42,0.06)] transition-all">
        <span className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${teinte}`}>
            <Icon className="w-5 h-5" />
        </span>
        <div className="min-w-0">
            <p className="text-xs font-medium text-slate-500">{label}</p>
            <p className="text-2xl font-bold leading-tight text-slate-900">{value}</p>
            {sub && <p className="text-[11px] text-slate-400">{sub}</p>}
        </div>
    </Link>
);

// Action rapide : ouvre directement le formulaire d'ajout
const ActionCard = ({ to, icon: Icon, title, text, external }) => {
    const content = (
        <>
            <span className="w-10 h-10 rounded-xl bg-brand text-white flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                <Icon className="w-5 h-5" />
            </span>
            <div>
                <p className="font-semibold text-slate-800">{title}</p>
                <p className="text-sm text-slate-500 leading-snug">{text}</p>
            </div>
        </>
    );
    const cls = 'group flex items-start gap-3 p-4 rounded-2xl border border-slate-200 bg-white hover:border-brand hover:shadow-[0_8px_24px_rgba(15,23,42,0.06)] transition-all';
    return external
        ? <a href={to} target="_blank" rel="noopener noreferrer" className={cls}>{content}</a>
        : <Link to={to} className={cls}>{content}</Link>;
};

const AdminDashboard = ({ projects, loading }) => {
    // Contenu modifiable (version enregistrée ou contenu de départ) pour les compteurs
    const stages = useContenu('stages', defaut.stages);
    const certifications = useContenu('certifications', defaut.certifications);
    const articles = useContenu('veille-articles', defaut.veilleArticles);
    const formations = useContenu('about-formations', defaut.formations);
    const experiences = useContenu('about-experiences', defaut.experiences);
    const stack = useContenu('about-stack', defaut.stack);

    if (loading) return <span className="loading loading-spinner loading-lg text-brand"></span>;

    const preuves = projects.flatMap((p) => p.preuves ?? []);
        const technos = new Set(projects.flatMap((p) => p.technologies ?? []).map((t) => t.toLowerCase()));
    const aCompleter = projects.map((p) => ({ p, manque: manques(p) })).filter((x) => x.manque.length);
    const complets = projects.length - aCompleter.length;

    // Pour chaque compétence : projets qui la cochent / projets qui la prouvent
    const couverture = competencesBTS.map((c) => ({
        ...c,
        projets: projects.filter((p) => p.competences?.includes(c.id)).length,
        prouvee: projects.filter((p) => (p.preuves ?? []).some((pr) => pr.competence === c.id)).length,
    }));
    const couvertes = couverture.filter((c) => c.prouvee > 0).length;

    return (
        <div className="flex flex-col gap-8">
            <div className="flex flex-wrap items-end justify-between gap-2">
                <h1 className="font-display text-3xl md:text-4xl font-bold text-slate-900">Tableau de bord</h1>
                <p className="text-sm text-slate-500">Vue d'ensemble de ton portfolio</p>
            </div>

            {/* Chiffres clés : un clic mène à la page de gestion */}
            <section className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
                <StatCard to="/admin/projets" icon={FolderOpen} label="Projets" value={projects.length} sub={`${complets} complet${complets > 1 ? 's' : ''}`} teinte="bg-violet-100 text-violet-600" />
                <StatCard to="/admin/stages" icon={Briefcase} label="Stages" value={stages.length} teinte="bg-emerald-100 text-emerald-600" />
                <StatCard to="/admin/certifications" icon={Award} label="Certifications" value={certifications.length} teinte="bg-amber-100 text-amber-600" />
                <StatCard to="/admin/veille" icon={Radio} label="Articles de veille" value={articles.length} teinte="bg-sky-100 text-sky-600" />
                <StatCard to="/admin/formations" icon={GraduationCap} label="Formations" value={formations.length} teinte="bg-orange-100 text-orange-600" />
                <StatCard to="/admin/experiences" icon={BriefcaseBusiness} label="Expériences" value={experiences.length} teinte="bg-pink-100 text-pink-600" />
                <StatCard to="/admin/projets" icon={ShieldCheck} label="Compétences prouvées" value={`${couvertes} / ${competencesBTS.length}`} sub={`${preuves.length} preuve${preuves.length > 1 ? 's' : ''}`} teinte="bg-blue-100 text-blue-600" />
                <StatCard to="/admin/technologies" icon={Code2} label="Technologies" value={stack.length} sub={`${technos.size} dans les projets`} teinte="bg-teal-100 text-teal-700" />
            </section>

            {/* Actions rapides */}
            <section className="bg-white rounded-3xl border border-slate-200 p-5 md:p-6">
                <h2 className="text-lg font-bold text-slate-900 mb-4">Actions rapides</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3">
                    <ActionCard to="/admin/projets?nouveau=1" icon={Plus} title="Nouveau projet" text="Ajouter un projet au portfolio" />
                    <ActionCard to="/admin/stages?nouveau=1" icon={Briefcase} title="Nouveau stage" text="Ajouter une période de stage" />
                    <ActionCard to="/admin/certifications?nouveau=1" icon={Award} title="Nouvelle certification" text="Ajouter une attestation" />
                    <ActionCard to="/admin/veille?nouveau=1" icon={Radio} title="Nouvel article" text="Ajouter un article de veille" />
                    <ActionCard to="/admin/formations?nouveau=1" icon={GraduationCap} title="Nouvelle formation" text="Ajouter une formation" />
                    <ActionCard to="/admin/experiences?nouveau=1" icon={BriefcaseBusiness} title="Nouvelle expérience" text="Ajouter une expérience professionnelle" />
                    <ActionCard to="/admin/technologies?nouveau=1" icon={Code2} title="Nouvelle technologie" text="Ajouter une techno à ta stack" />
                    <ActionCard to="/admin/projets" icon={ShieldCheck} title="Ajouter une preuve" text="Choisir un projet puis sa compétence" />
                </div>
            </section>

            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
                {/* Couverture du référentiel */}
                <section className="bg-white rounded-3xl border border-slate-200 p-5 md:p-6">
                    <h2 className="text-lg font-bold mb-1">Couverture du bloc 1</h2>
                    <p className="text-sm text-base-content/60 mb-4">Projets qui prouvent chaque compétence (objectif : au moins 2).</p>
                    <ul className="flex flex-col gap-3">
                        {couverture.map((c) => (
                            <li key={c.id}>
                                <div className="flex justify-between gap-3 text-sm mb-1">
                                    <span className={c.prouvee ? '' : 'text-base-content/50'}>{c.title}</span>
                                    <span className={`font-semibold shrink-0 ${c.prouvee >= 2 ? 'text-brand' : c.prouvee ? '' : 'text-error'}`}>
                                        {c.prouvee} / {Math.max(c.projets, 2)}
                                    </span>
                                </div>
                                <div className="h-2 rounded-full bg-base-200 overflow-hidden">
                                    <div className="h-full bg-brand rounded-full" style={{ width: `${Math.min(c.prouvee / 2, 1) * 100}%` }} />
                                </div>
                            </li>
                        ))}
                    </ul>
                </section>

                {/* Projets à compléter */}
                <section className="bg-white rounded-3xl border border-slate-200 p-5 md:p-6">
                    <h2 className="text-lg font-bold mb-1">À compléter</h2>
                    <p className="text-sm text-base-content/60 mb-4">Ce qu'il manque à chaque projet avant l'oral.</p>
                    {aCompleter.length === 0 ? (
                        <p className="text-sm text-brand font-medium">Tous les projets sont complets.</p>
                    ) : (
                        <ul className="flex flex-col gap-2">
                            {aCompleter.map(({ p, manque }) => (
                                <li key={p.id}>
                                    <Link to={`/admin/projets?edit=${p.id}`} className="flex items-center gap-3 p-3 rounded-xl hover:bg-base-200 transition-colors">
                                        <AlertCircle className="w-5 h-5 text-warning shrink-0" />
                                        <div className="min-w-0 flex-1">
                                            <p className="font-semibold text-sm truncate">{p.title}</p>
                                            <p className="text-xs text-base-content/60">Manque : {manque.join(', ')}</p>
                                        </div>
                                        <ArrowRight className="w-4 h-4 text-brand shrink-0" />
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    )}
                </section>
            </div>
        </div>
    );
};

export default AdminDashboard;
