import React, { useState } from 'react';
import { CheckCircle2, ChevronDown, Circle, Download, Eye, FileText } from 'lucide-react';
import { competencesBTS } from '../data/projects';
import Modal from './Modal';
import PdfCarousel from './PdfCarousel';

// Morceaux réutilisables de la page d'un projet (ProjectPage.jsx)

// 547940 -> "535 Ko"
const formatSize = (octets) => {
    if (!octets) return '';
    return octets > 1024 * 1024 ? `${(octets / 1024 / 1024).toFixed(1)} Mo` : `${Math.round(octets / 1024)} Ko`;
};

// Compétences du projet ; un clic déplie la ou les preuves associées
export const CompetencesPreuves = ({ project }) => {
    const [openId, setOpenId] = useState(null);
    const preuves = project.preuves ?? [];
    const competences = competencesBTS.filter((c) => project.competences?.includes(c.id));

    return (
        <div className="flex flex-col gap-3">
            {competences.map((c) => {
                const items = preuves.filter((p) => p.competence === c.id);
                const isOpen = openId === c.id;
                const hasPreuve = items.length > 0;

                return (
                    <div key={c.id} className={`rounded-2xl border-2 bg-base-100 ${isOpen ? 'border-brand' : 'border-base-300'}`}>
                        <button
                            type="button"
                            disabled={!hasPreuve}
                            onClick={() => setOpenId(isOpen ? null : c.id)}
                            aria-expanded={isOpen}
                            className="w-full flex items-center gap-3 p-4 text-left disabled:cursor-default"
                        >
                            {hasPreuve
                                ? <CheckCircle2 className="w-5 h-5 text-brand shrink-0" />
                                : <Circle className="w-5 h-5 text-base-content/30 shrink-0" />}
                            <span className="font-semibold text-sm flex-1">{c.title}</span>
                            {hasPreuve ? (
                                <ChevronDown className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                            ) : (
                                <span className="text-xs text-base-content/40">preuve à venir</span>
                            )}
                        </button>

                        {isOpen && (
                            <div className="px-4 pb-4 flex flex-col gap-4">
                                {items.map((p) => (
                                    <article key={p.id} className="bg-base-200 rounded-xl p-4">
                                        <h4 className="font-semibold mb-2">{p.titre}</h4>
                                        <p className="text-sm leading-relaxed whitespace-pre-line text-base-content/80">{p.description}</p>
                                        {p.image && (
                                            <a href={p.image} target="_blank" rel="noopener noreferrer" title="Ouvrir la capture en grand">
                                                <img src={p.image} alt={`Preuve : ${p.titre}`} className="mt-3 rounded-lg border border-base-300 w-full" />
                                            </a>
                                        )}
                                    </article>
                                ))}
                            </div>
                        )}
                    </div>
                );
            })}
        </div>
    );
};

// Type de fichier d'après son nom : "pdf", "image" ou "autre"
const kindOf = (nom = '') => {
    const ext = nom.split('.').pop().toLowerCase();
    if (ext === 'pdf') return 'pdf';
    if (['png', 'jpg', 'jpeg', 'webp', 'gif'].includes(ext)) return 'image';
    return 'autre';
};

// Documents du projet ; l'œil ouvre un aperçu (PDF en carrousel de pages)
export const FichiersProjet = ({ fichiers }) => {
    const [apercu, setApercu] = useState(null);
    const kind = kindOf(apercu?.nom);
    const downloadUrl = (f) => `${f.url}?download=${encodeURIComponent(f.nom)}`;

    return (
        <>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {fichiers.map((f) => (
                    <div key={f.url} className="flex items-center gap-3 p-3 rounded-xl border-2 border-base-300 bg-base-100">
                        <FileText className="w-8 h-8 text-brand shrink-0" />
                        <div className="min-w-0 flex-1">
                            <p className="text-sm font-semibold truncate" title={f.nom}>{f.nom}</p>
                            <p className="text-xs text-base-content/60">{formatSize(f.taille)}</p>
                        </div>
                        <button type="button" onClick={() => setApercu(f)} className="btn btn-xs btn-ghost" title="Aperçu">
                            <Eye className="w-4 h-4" />
                        </button>
                        {/* ?download= demande à Supabase d'envoyer le fichier en téléchargement */}
                        <a href={downloadUrl(f)} className="btn btn-xs btn-ghost" title="Télécharger">
                            <Download className="w-4 h-4" />
                        </a>
                    </div>
                ))}
            </div>

            <Modal open={Boolean(apercu)} onClose={() => setApercu(null)} title={apercu?.nom} wide>
                {kind === 'pdf' && <PdfCarousel url={apercu.url} nom={apercu.nom} />}
                {kind === 'image' && <img src={apercu.url} alt={apercu.nom} className="w-full rounded-xl" />}
                {kind === 'autre' && apercu && (
                    <div className="flex flex-col items-center gap-4 py-10 text-center">
                        <FileText className="w-12 h-12 text-brand" />
                        <p className="text-base-content/70">L'aperçu n'est disponible que pour les PDF et les images.</p>
                        <a href={downloadUrl(apercu)} className="btn bg-brand hover:bg-brand-dark text-white border-none rounded-full gap-2">
                            <Download className="w-4 h-4" /> Télécharger le fichier
                        </a>
                    </div>
                )}
            </Modal>
        </>
    );
};
