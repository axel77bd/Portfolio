import React, { useState } from 'react';
import { Upload } from 'lucide-react';
import { supabase } from '../lib/supabase';
import ConfirmButton from './ConfirmButton';
import { competencesBTS } from '../data/projects';

const BUCKET = 'preuves';

// Retrouve le chemin du fichier dans le bucket à partir de son URL publique
const storagePath = (url) => url?.split(`/object/public/${BUCKET}/`)[1];

// Gestion des preuves d'un projet dans l'espace admin
const PreuvesManager = ({ project, preuves, onChange }) => {
    const [form, setForm] = useState({ competence: project.competences?.[0] ?? 'projet', titre: '', description: '' });
    const [file, setFile] = useState(null);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState(null);

    const update = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
    const label = (id) => competencesBTS.find((c) => c.id === id)?.title ?? id;

    const handleAdd = async (e) => {
        e.preventDefault();
        setSaving(true);
        setError(null);

        // 1) Envoi de la capture dans Supabase Storage (si une image est choisie)
        let image = null;
        if (file) {
            const safeName = file.name.toLowerCase().replace(/[^a-z0-9.]+/g, '-');
            const path = `${project.id}/${Date.now()}-${safeName}`;
            const { error: uploadError } = await supabase.storage.from(BUCKET).upload(path, file);
            if (uploadError) {
                setSaving(false);
                setError(`Envoi de l'image impossible : ${uploadError.message}`);
                return;
            }
            image = supabase.storage.from(BUCKET).getPublicUrl(path).data.publicUrl;
        }

        // 2) Enregistrement de la preuve dans la table
        const { error } = await supabase.from('preuves').insert({ project_id: project.id, ...form, image });
        setSaving(false);
        if (error) {
            setError(error.message);
            return;
        }
        setForm((f) => ({ ...f, titre: '', description: '' }));
        setFile(null);
        e.target.reset();
        onChange();
    };

    const handleDelete = async (preuve) => {
        const { error } = await supabase.from('preuves').delete().eq('id', preuve.id);
        if (error) return setError(error.message);
        const path = storagePath(preuve.image);
        if (path) await supabase.storage.from(BUCKET).remove([path]);
        onChange();
    };

    const field = 'input input-bordered w-full';

    return (
        <section className="card bg-base-100 border-2 border-brand/30 p-6 flex flex-col gap-4 mb-8">
            <h2 className="text-xl font-bold">Preuves de « {project.title} »</h2>

            {preuves.length === 0 ? (
                <p className="text-sm text-base-content/60">Aucune preuve pour l'instant.</p>
            ) : (
                <ul className="flex flex-col gap-2">
                    {preuves.map((p) => (
                        <li key={p.id} className="flex items-center gap-3 bg-base-200 rounded-xl p-3">
                            {p.image && <img src={p.image} alt="" className="w-16 h-12 object-cover rounded-md" />}
                            <div className="flex-1 min-w-0">
                                <p className="font-semibold text-sm truncate">{p.titre}</p>
                                <p className="text-xs text-base-content/60 truncate">{label(p.competence)}</p>
                            </div>
                            <ConfirmButton label="Supprimer la preuve" onConfirm={() => handleDelete(p)} />
                        </li>
                    ))}
                </ul>
            )}

            <form onSubmit={handleAdd} className="flex flex-col gap-3 border-t border-base-200 pt-4">
                <h3 className="font-semibold">Ajouter une preuve</h3>
                <select name="competence" className="select select-bordered w-full" value={form.competence} onChange={update}>
                    {competencesBTS.map((c) => (
                        <option key={c.id} value={c.id}>
                            {c.title}{project.competences?.includes(c.id) ? '' : ' (non cochée sur ce projet)'}
                        </option>
                    ))}
                </select>
                <input name="titre" required placeholder="Titre (ex. : Suivi des sprints sur Jira)" className={field}
                    value={form.titre} onChange={update} />
                <textarea name="description" required rows={4} className="textarea textarea-bordered w-full"
                    placeholder="Ce que tu as fait concrètement et en quoi ça prouve la compétence"
                    value={form.description} onChange={update} />
                <label className="flex flex-col gap-1 text-sm">
                    <span className="flex items-center gap-2 font-medium"><Upload className="w-4 h-4" /> Capture d'écran (facultatif)</span>
                    <input type="file" accept="image/*" className="file-input file-input-bordered w-full"
                        onChange={(e) => setFile(e.target.files?.[0] ?? null)} />
                </label>
                {error && <p className="text-error text-sm">{error}</p>}
                <button disabled={saving} className="btn bg-brand hover:bg-brand-dark text-white border-none self-end">
                    {saving ? 'Envoi...' : 'Ajouter la preuve'}
                </button>
            </form>
        </section>
    );
};

export default PreuvesManager;
