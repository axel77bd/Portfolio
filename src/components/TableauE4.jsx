import React from 'react';
import { competencesBTS } from '../data/projects';
import tableau from '../data/tableauE4.json';

// Case cochée comme dans le tableau officiel : fond jaune barré d'une croix
const croix = {
    backgroundColor: '#ffff00',
    backgroundImage:
        'linear-gradient(to top right, transparent calc(50% - 0.5px), #555 50%, transparent calc(50% + 0.5px)),' +
        'linear-gradient(to bottom right, transparent calc(50% - 0.5px), #555 50%, transparent calc(50% + 0.5px))',
};

const cellule = 'border border-base-content/30 px-2 py-1.5';

// Aperçu du tableau de synthèse E4 (mêmes données que le fichier Excel)
const TableauE4 = () => (
    <div className="overflow-x-auto">
        <table className="w-full min-w-[760px] border-collapse text-xs text-left bg-white text-black">
            <thead>
                <tr>
                    <th className={`${cellule} w-[38%]`}>Réalisations professionnelles</th>
                    <th className={`${cellule} w-24 text-center`}>Période</th>
                    {competencesBTS.map((c) => (
                        <th key={c.id} className={`${cellule} text-center font-semibold`}>{c.title}</th>
                    ))}
                </tr>
            </thead>
            <tbody>
                {tableau.sections.map((section) => (
                    <React.Fragment key={section.titre}>
                        <tr>
                            <td colSpan={2 + competencesBTS.length} className={`${cellule} text-center font-bold bg-gray-100`}>
                                {section.titre}
                            </td>
                        </tr>
                        {section.lignes.length === 0 && (
                            <tr>
                                <td colSpan={2 + competencesBTS.length} className={`${cellule} text-center text-gray-500`}>
                                    À venir
                                </td>
                            </tr>
                        )}
                        {section.lignes.map((l) => (
                            <tr key={l.intitule}>
                                <td className={cellule}>
                                    <strong>{l.intitule}</strong> : {l.detail}
                                </td>
                                <td className={`${cellule} text-center`}>{l.periode}</td>
                                {competencesBTS.map((c) => (
                                    <td key={c.id} className={cellule}
                                        style={l.competences.includes(c.id) ? croix : undefined}
                                        aria-label={l.competences.includes(c.id) ? 'Compétence mobilisée' : undefined} />
                                ))}
                            </tr>
                        ))}
                    </React.Fragment>
                ))}
            </tbody>
        </table>
    </div>
);

export default TableauE4;
