import React, { useEffect, useState } from 'react';
import { Link, Navigate, NavLink, Route, Routes, useSearchParams } from 'react-router-dom';
import {
    Award, Briefcase, BriefcaseBusiness, ChevronLeft, Code2, Eye, FolderOpen, Globe, GraduationCap,
    LayoutDashboard, Lock, LogIn, LogOut, Mail, Pencil, Plus, Radio, School, Sparkles,
} from 'lucide-react';
import AdminDashboard from './AdminDashboard';
import { supabase } from '../lib/supabase';
import { useProjects } from '../hooks/useProjects';
import { competencesBTS } from '../data/projects';
import PreuvesManager from './PreuvesManager';
import ConfirmButton from './ConfirmButton';
import FichiersManager from './FichiersManager';
import AdminContenu from './AdminContenu';

// Formulaire vide utilisé pour "Ajouter un projet"
const emptyForm = {
    type: 'Scolaire',
    category: 'Application Web',
    year: new Date().getFullYear(),
    title: '',
    description: '',
    technologies: '',
    image: '',
    github: '',
    website: '',
    competences: [],
    start_date: '',
    end_date: '',
    contexte: '',
    objectifs: '',
    realisation: '',
    bilan: '',
};

// Champs ajoutés par les scripts SQL suivants : envoyés seulement s'ils sont
// remplis (ou à effacer), pour que le formulaire marche même avant le script.
const optionalFields = ['start_date', 'end_date', 'contexte', 'objectifs', 'realisation', 'bilan'];

// Parties de la présentation affichées sur la page du projet
const presentationFields = [
    { key: 'contexte', label: 'Contexte', aide: 'Pour qui, dans quel cadre (stage, AP, E6...), quel besoin ?' },
    { key: 'objectifs', label: 'Objectifs', aide: 'Ce que le projet devait permettre.' },
    { key: 'realisation', label: "Ce que j'ai réalisé", aide: 'Ton travail concret, étape par étape. Une ligne par point si tu veux.' },
    { key: 'bilan', label: 'Bilan', aide: 'Résultat, difficultés rencontrées, ce que tu as appris.' },
];

// ---------------------------------------------------------------------
// Écran de connexion (Supabase Auth, e-mail + mot de passe)
// ---------------------------------------------------------------------
const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState(null);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError(null);
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) setError('Identifiants incorrects.');
    };

    const [sending, setSending] = useState(false);

    const label = 'flex items-center gap-1.5 text-sm font-semibold text-slate-700';
    const input = 'input w-full rounded-xl bg-slate-50 border-slate-200 focus:border-brand focus:outline-none';

    return (
        <form onSubmit={async (e) => { setSending(true); await handleSubmit(e); setSending(false); }}
            className="w-full max-w-sm bg-white rounded-3xl border border-slate-200 shadow-[0_20px_60px_rgba(15,23,42,0.08)] p-7 md:p-8 flex flex-col gap-5">
            <div className="text-center">
                <span className="mx-auto w-12 h-12 rounded-2xl bg-brand-soft text-brand flex items-center justify-center">
                    <Lock className="w-6 h-6" />
                </span>
                <h1 className="mt-4 font-display text-2xl font-bold text-slate-800">Administration</h1>
                <p className="text-sm text-slate-500">Connexion sécurisée</p>
            </div>

            <label className="flex flex-col gap-1.5">
                <span className={label}><Mail className="w-4 h-4 text-brand" /> E-mail</span>
                <input type="email" required autoComplete="username" placeholder="Entrez votre e-mail"
                    className={input} value={email} onChange={(e) => setEmail(e.target.value)} />
            </label>
            <label className="flex flex-col gap-1.5">
                <span className={label}><Lock className="w-4 h-4 text-brand" /> Mot de passe</span>
                <input type="password" required autoComplete="current-password" placeholder="Entrez votre mot de passe"
                    className={input} value={password} onChange={(e) => setPassword(e.target.value)} />
            </label>

            {error && <p className="text-error text-sm">{error}</p>}

            <button disabled={sending} className="btn w-full rounded-xl bg-brand hover:bg-brand-dark text-white border-none gap-2">
                <LogIn className="w-4 h-4" /> {sending ? 'Connexion...' : 'Se connecter'}
            </button>
            <Link to="/" className="flex items-center justify-center gap-1 text-sm text-slate-500 hover:text-brand">
                <ChevronLeft className="w-4 h-4" /> Retour au portfolio
            </Link>
        </form>
    );
};

// ---------------------------------------------------------------------
// Formulaire d'ajout / modification d'un projet
// ---------------------------------------------------------------------
const ProjectForm = ({ initial, onCancel, onSaved }) => {
    const [form, setForm] = useState(initial);
    const [error, setError] = useState(null);
    const [saving, setSaving] = useState(false);

    const update = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

    const toggleCompetence = (id) =>
        setForm((f) => ({
            ...f,
            competences: f.competences.includes(id)
                ? f.competences.filter((c) => c !== id)
                : [...f.competences, id],
        }));

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSaving(true);
        setError(null);

        // On transforme les champs du formulaire en ligne de la table
        const row = {
            type: form.type,
            category: form.category,
            year: Number(form.year),
            title: form.title,
            description: form.description || null,
            technologies: form.technologies.split(',').map((t) => t.trim()).filter(Boolean),
            image: form.image || null,
            github: form.github || '#',
            website: form.website || '#',
            competences: form.competences,
        };

        for (const key of optionalFields) {
            if (form[key] || initial[key]) row[key] = form[key] || null;
        }

        // Si le projet a un id, c'est une modification (UPDATE), sinon un ajout (INSERT)
        const { error } = form.id
            ? await supabase.from('projects').update(row).eq('id', form.id)
            : await supabase.from('projects').insert(row);

        setSaving(false);
        if (error) setError(error.message);
        else onSaved();
    };

    const field = 'input input-bordered w-full';

    return (
        <form onSubmit={handleSubmit} className="card bg-base-100 border-2 border-brand/30 p-6 flex flex-col gap-3 mb-8">
            <h2 className="text-xl font-bold">{form.id ? 'Modifier le projet' : 'Nouveau projet'}</h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <select name="type" className="select select-bordered w-full" value={form.type} onChange={update}>
                    <option>Scolaire</option>
                    <option>Stage</option>
                    <option>Personnel</option>
                </select>
                <input name="category" required placeholder="Catégorie" className={field} value={form.category} onChange={update} />
                <input name="year" type="number" required placeholder="Année" className={field} value={form.year} onChange={update} />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <label className="text-sm flex flex-col gap-1">Début du projet
                    <input name="start_date" type="date" className={field} value={form.start_date} onChange={update} />
                </label>
                <label className="text-sm flex flex-col gap-1">Fin du projet
                    <input name="end_date" type="date" className={field} value={form.end_date} onChange={update} />
                </label>
            </div>

            <input name="title" required placeholder="Titre" className={field} value={form.title} onChange={update} />
            <textarea name="description" rows={3} placeholder="Description" className="textarea textarea-bordered w-full"
                value={form.description} onChange={update} />
            <input name="technologies" placeholder="Technologies séparées par des virgules (PHP, MySQL, ...)" className={field}
                value={form.technologies} onChange={update} />
            <input name="image" placeholder="Image : URL ou /images/mon-image.webp" className={field} value={form.image} onChange={update} />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <input name="github" placeholder="Lien GitHub" className={field} value={form.github} onChange={update} />
                <input name="website" placeholder="Lien du site" className={field} value={form.website} onChange={update} />
            </div>

            <fieldset className="flex flex-col gap-3">
                <legend className="font-semibold text-sm mb-2">Présentation (page du projet)</legend>
                {presentationFields.map((f) => (
                    <label key={f.key} className="flex flex-col gap-1 text-sm">
                        <span className="font-medium">{f.label}</span>
                        <textarea name={f.key} rows={4} placeholder={f.aide} className="textarea textarea-bordered w-full"
                            value={form[f.key]} onChange={update} />
                    </label>
                ))}
            </fieldset>

            <fieldset>
                <legend className="font-semibold text-sm mb-2">Compétences BTS mobilisées</legend>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-1">
                    {competencesBTS.map((c) => (
                        <label key={c.id} className="flex items-center gap-2 text-sm cursor-pointer">
                            <input type="checkbox" className="checkbox checkbox-sm"
                                checked={form.competences.includes(c.id)} onChange={() => toggleCompetence(c.id)} />
                            {c.title}
                        </label>
                    ))}
                </div>
            </fieldset>

            {error && <p className="text-error text-sm">{error}</p>}

            <div className="flex gap-3 justify-end">
                <button type="button" className="btn btn-ghost" onClick={onCancel}>Annuler</button>
                <button disabled={saving} className="btn bg-brand hover:bg-brand-dark text-white border-none">
                    {saving ? 'Enregistrement...' : 'Enregistrer'}
                </button>
            </div>
        </form>
    );
};

// ---------------------------------------------------------------------
// Gestion des projets : liste + formulaire + preuves + fichiers
// (/admin/projets ; ?nouveau=1 ouvre un formulaire vide, ?edit=3 le projet 3)
// ---------------------------------------------------------------------
const toForm = (project) => ({
    ...emptyForm,
    ...project,
    description: project.description ?? '',
    image: project.image ?? '',
    github: project.github === '#' ? '' : project.github ?? '',
    website: project.website === '#' ? '' : project.website ?? '',
    technologies: (project.technologies ?? []).join(', '),
    competences: project.competences ?? [],
    start_date: project.start_date ?? '',
    end_date: project.end_date ?? '',
    contexte: project.contexte ?? '',
    objectifs: project.objectifs ?? '',
    realisation: project.realisation ?? '',
    bilan: project.bilan ?? '',
});

const AdminProjects = ({ projects, loading, reload }) => {
    const [searchParams, setSearchParams] = useSearchParams();
    const [deleteError, setDeleteError] = useState(null);

    // Le formulaire ouvert est décrit par l'adresse
    const editId = searchParams.get('edit');
    const isNew = searchParams.get('nouveau') === '1';
    const current = editId ? projects.find((p) => String(p.id) === editId) : null;
    const editing = isNew ? { ...emptyForm } : current ? toForm(current) : null;

    const open = (params) => {
        setSearchParams(params);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    const close = () => setSearchParams({});

    const handleDelete = async (project) => {
        const { error } = await supabase.from('projects').delete().eq('id', project.id);
        setDeleteError(error ? error.message : null);
        if (!error) reload();
    };

    return (
        <>
            <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                <h1 className="font-display text-3xl md:text-4xl font-bold text-slate-900">Projets</h1>
                <button className="btn btn-sm bg-brand hover:bg-brand-dark text-white border-none gap-2"
                    onClick={() => open({ nouveau: '1' })}>
                    <Plus className="w-4 h-4" /> Nouveau projet
                </button>
            </div>

            {editing && (
                <ProjectForm
                    key={editing.id ?? 'new'}
                    initial={editing}
                    onCancel={close}
                    onSaved={() => { close(); reload(); }}
                />
            )}

            {/* Les preuves et fichiers se gèrent sur un projet déjà enregistré (il faut son id) */}
            {current && !isNew && (
                <>
                    <PreuvesManager project={toForm(current)} preuves={current.preuves ?? []} onChange={reload} />
                    <FichiersManager project={current} onChange={reload} />
                </>
            )}

            {deleteError && <p className="text-error text-sm mb-4">{deleteError}</p>}

            {loading ? (
                <span className="loading loading-spinner loading-lg text-brand"></span>
            ) : (
                <div className="overflow-x-auto bg-base-100 rounded-2xl border border-base-300">
                    <table className="table">
                        <thead>
                            <tr><th>Titre</th><th>Type</th><th>Année</th><th>Preuves</th><th>Fichiers</th><th className="text-right">Actions</th></tr>
                        </thead>
                        <tbody>
                            {projects.map((p) => (
                                <tr key={p.id} className={String(p.id) === editId ? 'bg-brand-soft/50' : ''}>
                                    <td className="font-semibold">{p.title}</td>
                                    <td>{p.type}</td>
                                    <td>{p.year}</td>
                                    <td>{p.preuves?.length ?? 0}</td>
                                    <td>{p.fichiers?.length ?? 0}</td>
                                    <td className="text-right whitespace-nowrap">
                                        <Link to={`/projets/${p.id}`} target="_blank" className="btn btn-xs btn-ghost" aria-label="Voir la page publique" title="Voir la page publique">
                                            <Eye className="w-4 h-4" />
                                        </Link>
                                        <button className="btn btn-xs btn-ghost" onClick={() => open({ edit: String(p.id) })} aria-label="Modifier" title="Modifier">
                                            <Pencil className="w-4 h-4" />
                                        </button>
                                        <ConfirmButton label="Supprimer le projet" onConfirm={() => handleDelete(p)} />
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </>
    );
};

// ---------------------------------------------------------------------
// Mise en page de l'admin : menu latéral + contenu
// ---------------------------------------------------------------------
const menu = [
    {
        titre: null,
        liens: [
            { to: '/admin', label: 'Tableau de bord', icon: LayoutDashboard, end: true },
            { to: '/admin/projets', label: 'Projets', icon: FolderOpen },
            { to: '/admin/stages', label: 'Stages', icon: Briefcase },
            { to: '/admin/certifications', label: 'Certifications', icon: Award },
            { to: '/admin/veille', label: 'Articles de veille', icon: Radio },
        ],
    },
    {
        titre: 'Contenu À propos',
        liens: [
            { to: '/admin/formations', label: 'Formations', icon: GraduationCap },
            { to: '/admin/experiences', label: 'Expériences', icon: BriefcaseBusiness },
            { to: '/admin/projets-scolaires', label: 'Projets scolaires', icon: School },
            { to: '/admin/technologies', label: 'Technologies', icon: Code2 },
            { to: '/admin/soft-skills', label: 'Soft skills', icon: Sparkles },
        ],
    },
];

// Pages de contenu gérées par AdminContenu (même nom que dans pagesContenu)
const pagesContenu = ['stages', 'certifications', 'veille', 'formations', 'experiences', 'projets-scolaires', 'technologies', 'soft-skills'];

const AdminLayout = ({ session, children }) => {
    const item = ({ isActive }) =>
        `flex items-center gap-3 px-3 py-2 rounded-xl text-sm font-medium transition-colors ${
            isActive ? 'bg-brand text-white shadow-sm' : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
        }`;

    return (
        <div className="min-h-screen md:flex bg-slate-50 text-slate-800">
            <aside className="bg-white border-b md:border-b-0 md:border-r border-slate-200 md:w-64 md:h-screen md:sticky md:top-0 flex flex-col gap-3 p-4">
                <div className="flex items-center justify-between gap-3 px-2 md:pt-2 md:pb-3 md:border-b md:border-slate-100">
                    <Link to="/admin" className="font-display font-bold leading-tight text-slate-900">
                        Axel
                        <span className="block uppercase tracking-wide">Boussou</span>
                    </Link>
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-brand bg-brand-soft/60 rounded-full px-2.5 py-1">Admin</span>
                </div>

                <nav className="flex md:flex-col gap-1 md:gap-0 flex-1 overflow-x-auto md:overflow-y-auto">
                    {menu.map((groupe, g) => (
                        <div key={g} className="flex md:flex-col gap-1 md:mb-4">
                            {groupe.titre && (
                                <p className="hidden md:block px-3 pt-3 pb-1 text-[11px] font-semibold uppercase tracking-wider text-slate-400 border-t border-slate-100">
                                    {groupe.titre}
                                </p>
                            )}
                            {groupe.liens.map((m) => (
                                <NavLink key={m.to} to={m.to} end={m.end} className={item}>
                                    <m.icon className="w-4 h-4 shrink-0" /> <span className="whitespace-nowrap">{m.label}</span>
                                </NavLink>
                            ))}
                        </div>
                    ))}
                    <Link to="/" target="_blank" className="flex items-center gap-3 px-3 py-2 rounded-xl text-sm font-medium text-slate-600 hover:bg-slate-100 md:border-t md:border-slate-100 md:rounded-none md:pt-4">
                        <Globe className="w-4 h-4 shrink-0" /> <span className="whitespace-nowrap">Voir le site</span>
                    </Link>
                </nav>

                <div className="flex items-center gap-3 px-2 pt-3 border-t border-slate-100">
                    <span className="w-9 h-9 rounded-full bg-brand text-white font-bold flex items-center justify-center shrink-0">
                        {session.user.email[0].toUpperCase()}
                    </span>
                    <div className="min-w-0 flex-1">
                        <p className="text-sm font-semibold truncate">{session.user.email.split('@')[0]}</p>
                        <p className="text-xs text-slate-500">Administrateur</p>
                    </div>
                    <button className="btn btn-sm btn-ghost btn-square text-slate-500 hover:text-error" onClick={() => supabase.auth.signOut()}
                        title="Déconnexion" aria-label="Déconnexion">
                        <LogOut className="w-4 h-4" />
                    </button>
                </div>
            </aside>

            <main className="flex-1 min-w-0 p-5 md:p-10">{children}</main>
        </div>
    );
};

// ---------------------------------------------------------------------
// Point d'entrée /admin : connexion, puis tableau de bord ou projets
// ---------------------------------------------------------------------
const Admin = () => {
    const [session, setSession] = useState(null);
    const [checked, setChecked] = useState(false);
    const { projects, loading, reload } = useProjects();

    // Supabase garde la session dans le navigateur : on la récupère au chargement
    // et on écoute les connexions / déconnexions.
    useEffect(() => {
        if (!supabase) return;
        supabase.auth.getSession().then(({ data }) => {
            setSession(data.session);
            setChecked(true);
        });
        const { data } = supabase.auth.onAuthStateChange((_event, s) => setSession(s));
        return () => data.subscription.unsubscribe();
    }, []);

    if (!supabase) {
        return (
            <div className="m-10 alert alert-warning">
                Supabase n'est pas configuré : crée le fichier .env.local (voir .env.example) puis relance « npm run dev ».
            </div>
        );
    }

    if (!checked) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <span className="loading loading-spinner loading-lg text-brand"></span>
            </div>
        );
    }

    if (!session) {
        return (
            <div className="min-h-screen bg-slate-100 flex items-center justify-center p-5">
                <Login />
            </div>
        );
    }

    return (
        <AdminLayout session={session}>
            <Routes>
                <Route index element={<AdminDashboard projects={projects} loading={loading} />} />
                <Route path="projets" element={<AdminProjects projects={projects} loading={loading} reload={reload} />} />
                {pagesContenu.map((page) => (
                    <Route key={page} path={page} element={<AdminContenu page={page} />} />
                ))}
                <Route path="*" element={<Navigate to="/admin" replace />} />
            </Routes>
        </AdminLayout>
    );
};

export default Admin;
