import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { competencesBTS } from '../data/projects';
import { useProjects } from '../hooks/useProjects';
import { Download, Eye } from 'lucide-react';
import Modal from './Modal';
import TableauE4 from './TableauE4';

const Skills = () => {
    const { projects } = useProjects();
    // Compétence ouverte dans la fenêtre (null = fermée)
    const [selected, setSelected] = useState(null);
    const [tableauOpen, setTableauOpen] = useState(false);

    const projectsFor = (id) => projects.filter((p) => p.competences?.includes(id));
    const selectedProjects = selected ? projectsFor(selected.id) : [];

    return (
        <div className="page-card">
            <h1 className="page-title mb-10">Compétences</h1>
            {/* Compétences du référentiel BTS SIO, reliées aux projets qui les mobilisent */}

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {competencesBTS.map((competence) => {
                    const count = projectsFor(competence.id).length;
                    const content = (
                        <>
                            <h4 className="font-bold text-base leading-snug">{competence.title}</h4>
                            <div className="flex items-center justify-between mt-4 text-sm font-semibold text-brand">
                                <span>{count} projet{count > 1 ? 's' : ''}</span>
                            </div>
                        </>
                    );
                    const base = 'p-5 rounded-3xl border-2 bg-base-100 flex flex-col justify-between text-left';

                    return count > 0 ? (
                        <button
                            type="button"
                            key={competence.id}
                            onClick={() => setSelected(competence)}
                            className={`${base} border-brand/40 hover:border-brand shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300`}
                        >
                            {content}
                        </button>
                    ) : (
                        <div key={competence.id} className={`${base} border-base-300 opacity-70`}>
                            {content}
                        </div>
                    );
                })}
            </div>

            {/* Tableau de synthèse de l'épreuve E4 */}
            <div className="flex flex-col items-center gap-3 mt-10">
                <a href="/documents/tableau-synthese-e4.xlsx" download="Tableau de synthèse E4 - BOUSSOU Axel.xlsx"
                    className="btn bg-brand hover:bg-brand-dark text-white border-none rounded-full px-6 gap-2">
                    <Download className="w-4 h-4" /> Télécharger mon tableau de compétences
                </a>
                <button type="button" onClick={() => setTableauOpen(true)}
                    className="btn btn-ghost rounded-full gap-2 text-brand">
                    <Eye className="w-4 h-4" /> Consulter mon tableau de compétences
                </button>
            </div>

            <Modal open={tableauOpen} onClose={() => setTableauOpen(false)} title="Tableau de synthèse - Epreuve E4" widthClass="max-w-6xl">
                <TableauE4 />
            </Modal>

            {/* Fenêtre : les projets qui attestent la compétence choisie */}
            <Modal open={Boolean(selected)} onClose={() => setSelected(null)} title={selected?.title} wide>
                <h4 className="font-bold mb-4">Projets attestant de cette compétence :</h4>
                <div className="flex flex-col gap-4">
                    {selectedProjects.map((p) => {
                        const nbPreuves = (p.preuves ?? []).filter((pr) => pr.competence === selected.id).length;
                        return (
                            <Link
                                key={p.id}
                                to={`/projets/${p.id}`}
                                className="flex items-center gap-4 p-4 rounded-2xl border-2 border-base-300 hover:border-brand hover:bg-brand-soft/60 transition-all"
                            >
                                {p.image ? (
                                    <img src={p.image} alt="" className="w-28 h-20 object-cover rounded-xl shrink-0" />
                                ) : (
                                    <div className="w-28 h-20 rounded-xl bg-base-200 shrink-0" />
                                )}
                                <div className="min-w-0">
                                    <p className="font-bold leading-snug">{p.title}</p>
                                    <p className="text-sm text-base-content/60 mt-1">
                                        {p.type} - {p.year}
                                        {nbPreuves > 0 && ` - ${nbPreuves} preuve${nbPreuves > 1 ? 's' : ''}`}
                                    </p>
                                </div>
                            </Link>
                        );
                    })}
                </div>
            </Modal>
        </div>
    );
};

export default Skills;
