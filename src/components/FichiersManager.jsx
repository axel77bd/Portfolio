import React, { useState } from 'react';
import { FileText, Upload } from 'lucide-react';
import { supabase } from '../lib/supabase';
import ConfirmButton from './ConfirmButton';

const BUCKET = 'fichiers';
const storagePath = (url) => url?.split(`/object/public/${BUCKET}/`)[1];

// Gestion des documents d'un projet (fiche E6, cahier des charges...) dans l'admin.
// Les fichiers vont dans Supabase Storage ; la liste est gardée dans la
// colonne JSON "fichiers" du projet.
const FichiersManager = ({ project, onChange }) => {
    const [file, setFile] = useState(null);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState(null);
    const fichiers = project.fichiers ?? [];

    const saveList = (list) => supabase.from('projects').update({ fichiers: list }).eq('id', project.id);

    const handleAdd = async (e) => {
        e.preventDefault();
        if (!file) return;
        setSaving(true);
        setError(null);

        const safeName = file.name.replace(/[^a-zA-Z0-9.]+/g, '-');
        const path = `${project.id}/${Date.now()}-${safeName}`;
        const { error: uploadError } = await supabase.storage.from(BUCKET).upload(path, file);
        if (uploadError) {
            setSaving(false);
            setError(`Envoi impossible : ${uploadError.message}`);
            return;
        }

        const url = supabase.storage.from(BUCKET).getPublicUrl(path).data.publicUrl;
        const { error } = await saveList([...fichiers, { nom: file.name, url, taille: file.size }]);
        setSaving(false);
        if (error) {
            await supabase.storage.from(BUCKET).remove([path]); // on n'en laisse pas d'orphelin
            setError(error.message);
            return;
        }
        setFile(null);
        e.target.reset();
        onChange();
    };

    const handleDelete = async (f) => {
        const { error } = await saveList(fichiers.filter((x) => x.url !== f.url));
        if (error) return setError(error.message);
        const path = storagePath(f.url);
        if (path) {
            const { error: storageError } = await supabase.storage.from(BUCKET).remove([path]);
            if (storageError) console.warn('Fichier retiré de la liste mais pas du stockage :', storageError.message);
        }
        onChange();
    };

    return (
        <section className="card bg-base-100 border-2 border-brand/30 p-6 flex flex-col gap-4 mb-8">
            <h2 className="text-xl font-bold">Fichiers de « {project.title} »</h2>

            {fichiers.length === 0 ? (
                <p className="text-sm text-base-content/60">Aucun fichier pour l'instant.</p>
            ) : (
                <ul className="flex flex-col gap-2">
                    {fichiers.map((f) => (
                        <li key={f.url} className="flex items-center gap-3 bg-base-200 rounded-xl p-3">
                            <FileText className="w-5 h-5 text-brand shrink-0" />
                            <a href={f.url} target="_blank" rel="noopener noreferrer" className="flex-1 min-w-0 text-sm font-semibold truncate hover:underline">
                                {f.nom}
                            </a>
                            <ConfirmButton label="Supprimer le fichier" onConfirm={() => handleDelete(f)} />
                        </li>
                    ))}
                </ul>
            )}

            <form onSubmit={handleAdd} className="flex flex-col sm:flex-row gap-3 border-t border-base-200 pt-4">
                <input type="file" accept=".pdf,.doc,.docx,.ppt,.pptx,.zip,image/*" required
                    className="file-input file-input-bordered w-full"
                    onChange={(e) => setFile(e.target.files?.[0] ?? null)} />
                <button disabled={saving} className="btn bg-brand hover:bg-brand-dark text-white border-none gap-2">
                    <Upload className="w-4 h-4" /> {saving ? 'Envoi...' : 'Ajouter'}
                </button>
            </form>
            {error && <p className="text-error text-sm">{error}</p>}
        </section>
    );
};

export default FichiersManager;
