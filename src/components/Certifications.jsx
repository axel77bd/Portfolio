import React, { useState } from 'react';
import Modal from './Modal';
import PdfThumbnail from './PdfThumbnail';
import PdfCarousel from './PdfCarousel';
import { Award, Eye, ExternalLink } from 'lucide-react';
import { useContenu } from '../hooks/useContenu';
import { certifications as certificationsDefaut } from '../data/contenu';

const Certifications = () => {
    // Les modules de l'Atelier RGPD (CNIL), modifiables depuis l'admin
    const cnilModules = useContenu('certifications', certificationsDefaut);

    // Attestation affichée dans la fenêtre d'aperçu (null = fenêtre fermée)
    const [selected, setSelected] = useState(null);

    const scores = cnilModules.map((m) => parseInt(m.score, 10));
    const moyenne = Math.round(scores.reduce((a, b) => a + b, 0) / scores.length);

    return (
        <div className="page-card">
            {/* En-tête */}
            <div className="mb-10">
                <h1 className="page-title">Certifications</h1>
                <p className="mt-3 text-base md:text-lg text-base-content/80 max-w-2xl">
                    Retrouvez l'ensemble de mes diplômes, attestations et certifications professionnelles.
                </p>
            </div>

            {/* Bandeau de l'organisme */}
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 mb-8 pb-4 border-b-2 border-brand-soft">
                <h2 className="flex items-center gap-2 text-xl md:text-2xl font-bold">
                    <Award className="w-6 h-6 text-brand" /> L'Atelier RGPD (CNIL)
                </h2>
                <p className="text-sm text-base-content/70">
                    <strong className="text-brand">{cnilModules.length}/6</strong> modules validés
                    <span className="mx-2">|</span>
                    moyenne <strong className="text-brand">{moyenne} %</strong>
                </p>
            </div>

            {/* Galerie : la vraie 1re page de chaque attestation */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
                {cnilModules.map((m) => (
                    <button
                        type="button"
                        key={m.id}
                        onClick={() => setSelected(m)}
                        className="group text-left flex flex-col gap-4 focus:outline-none"
                        aria-label={`Voir l'attestation : ${m.title}`}
                    >
                        {/* Le "cadre" de l'attestation */}
                        <div className="relative w-full p-3 bg-base-200 rounded-2xl shadow-md group-hover:shadow-2xl group-hover:-translate-y-2 group-focus-visible:ring-4 group-focus-visible:ring-brand/40 transition-all duration-300">
                            <div className="rounded-lg overflow-hidden ring-1 ring-base-300">
                                <PdfThumbnail url={m.file} alt={`Aperçu : ${m.title}`} />
                            </div>
                            <span className="absolute top-5 right-5 rounded-full bg-brand text-white text-sm font-bold px-3 py-1 shadow">
                                {m.score}
                            </span>
                            {/* Au survol : invitation à ouvrir */}
                            <span className="absolute inset-3 rounded-lg bg-brand/0 group-hover:bg-brand/70 flex items-center justify-center transition-colors">
                                <span className="flex items-center gap-2 text-white font-semibold opacity-0 group-hover:opacity-100 transition-opacity">
                                    <Eye className="w-5 h-5" /> Voir l'attestation
                                </span>
                            </span>
                        </div>

                        <div>
                            <p className="text-xs font-semibold text-brand">
                                Module {m.id} - {m.date}
                            </p>
                            <h3 className="font-bold text-lg leading-snug mt-1 group-hover:text-brand transition-colors">
                                {m.title.replace(/^Module \d+ : /, '')}
                            </h3>
                            <p className="text-sm text-base-content/70 leading-relaxed mt-1">{m.description}</p>
                        </div>
                    </button>
                ))}
            </div>

            {/* Aperçu de l'attestation par-dessus la page */}
            <Modal
                open={selected !== null}
                onClose={() => setSelected(null)}
                title={selected?.title}
                subtitle={selected && `${selected.issuer} - Score : ${selected.score} - ${selected.date}`}
                wide
            >
                {selected && (
                    <>
                        <PdfCarousel url={selected.file} nom={selected.file.split('/').pop()} />
                        <div className="mt-4 flex justify-center">
                            <a
                                href={selected.file}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn btn-sm btn-outline rounded-full gap-2 hover:bg-brand hover:border-brand hover:text-white"
                            >
                                <ExternalLink className="w-3.5 h-3.5" />
                                Ouvrir dans un nouvel onglet
                            </a>
                        </div>
                    </>
                )}
            </Modal>
        </div>
    );
};

export default Certifications;
