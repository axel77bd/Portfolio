import React, { useEffect, useState } from 'react';
import { ArrowDown, ArrowUp, ChevronDown, Plus, RotateCcw, Save } from 'lucide-react';
import { enregistrerContenu, lireContenu, reinitialiserContenu } from '../lib/contenu';
import ConfirmButton from './ConfirmButton';

// ---------------------------------------------------------------------
// Éditeur générique d'une liste de contenu (stages, certifications...).
// "champs" décrit les champs de chaque élément :
//   { key, label, type, aide, options }
// Types : text, textarea, nombre, select, lignes (une valeur par ligne),
//         tags (séparés par des virgules), groupes ("Catégorie : a, b" par ligne)
// ---------------------------------------------------------------------

// Valeur stockée -> texte du formulaire
const versFormulaire = (type, v) => {
    if (v === undefined || v === null) return '';
    if (type === 'lignes') return (v ?? []).join('\n');
    if (type === 'tags') return (v ?? []).join(', ');
    if (type === 'groupes') return Object.entries(v ?? {}).map(([cat, items]) => `${cat} : ${items.join(', ')}`).join('\n');
    return String(v);
};

// Texte du formulaire -> valeur stockée
const depuisFormulaire = (type, texte) => {
    const t = texte ?? '';
    if (type === 'lignes') return t.split('\n').map((l) => l.trim()).filter(Boolean);
    if (type === 'tags') return t.split(',').map((x) => x.trim()).filter(Boolean);
    if (type === 'nombre') return t.trim() === '' ? null : Number(t);
    if (type === 'groupes') {
        const groupes = {};
        for (const ligne of t.split('\n')) {
            const [cat, ...reste] = ligne.split(':');
            if (!cat.trim() || reste.length === 0) continue;
            groupes[cat.trim()] = reste.join(':').split(',').map((x) => x.trim()).filter(Boolean);
        }
        return groupes;
    }
    return t;
};

const enFormulaire = (items, champs) =>
    items.map((item) => {
        const f = { _original: item };
        for (const c of champs) f[c.key] = versFormulaire(c.type, item[c.key]);
        return f;
    });

const enValeur = (lignes, champs) =>
    lignes.map(({ _original, ...f }) => {
        const item = { ...(_original ?? {}) }; // garde les champs non affichés (id, lien...)
        for (const c of champs) {
            // un select marqué { nombre: true } (ex. l'axe de veille) est enregistré comme nombre
            item[c.key] = c.nombre ? Number(f[c.key]) : depuisFormulaire(c.type, f[c.key]);
        }
        return item;
    });

const Champ = ({ champ, value, onChange }) => {
    const base = 'w-full text-sm';
    let input;
    if (champ.type === 'textarea' || champ.type === 'lignes' || champ.type === 'groupes') {
        input = (
            <textarea rows={champ.type === 'textarea' ? 4 : 5} className={`textarea textarea-bordered ${base}`}
                value={value} placeholder={champ.aide} onChange={(e) => onChange(e.target.value)} />
        );
    } else if (champ.type === 'select') {
        input = (
            <select className={`select select-bordered select-sm ${base}`} value={value} onChange={(e) => onChange(e.target.value)}>
                {champ.options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
        );
    } else {
        input = (
            <input type={champ.type === 'nombre' ? 'number' : 'text'} className={`input input-bordered input-sm ${base}`}
                value={value} placeholder={champ.aide} onChange={(e) => onChange(e.target.value)} />
        );
    }
    return (
        <label className={`flex flex-col gap-1 ${champ.large ? 'md:col-span-2' : ''}`}>
            <span className="text-xs font-semibold text-base-content/70">
                {champ.label}
                {champ.type === 'lignes' && <span className="font-normal text-base-content/40"> (une par ligne)</span>}
                {champ.type === 'tags' && <span className="font-normal text-base-content/40"> (séparés par des virgules)</span>}
                {champ.type === 'groupes' && <span className="font-normal text-base-content/40"> (une catégorie par ligne : « Catégorie : a, b »)</span>}
            </span>
            {input}
        </label>
    );
};

const ContenuEditor = ({ cle, titre, description, defaut, champs, titreItem, nouvelItem = {}, ajouterAuChargement, onAjoute }) => {
    const [lignes, setLignes] = useState(null); // null = chargement
    const [enregistre, setEnregistre] = useState(false); // une version est-elle en base ?
    const [modifie, setModifie] = useState(false);
    const [ouvert, setOuvert] = useState(null);
    const [message, setMessage] = useState(null);
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        let actif = true;
        lireContenu(cle).then((v) => {
            if (!actif) return;
            setEnregistre(Array.isArray(v));
            setLignes(enFormulaire(Array.isArray(v) ? v : defaut, champs));
        });
        return () => { actif = false; };
    }, [cle, defaut, champs]);

    const changer = (next) => { setLignes(next); setModifie(true); setMessage(null); };

    const modifierChamp = (i, key, value) => changer(lignes.map((l, j) => (j === i ? { ...l, [key]: value } : l)));

    const deplacer = (i, sens) => {
        const j = i + sens;
        if (j < 0 || j >= lignes.length) return;
        const next = [...lignes];
        [next[i], next[j]] = [next[j], next[i]];
        changer(next);
        setOuvert(ouvert === i ? j : ouvert);
    };

    const ajouter = () => {
        // Nouvel id = plus grand id existant + 1 (si les éléments en ont un)
        const ids = lignes.map((l) => l._original?.id).filter((x) => typeof x === 'number');
        const original = { ...nouvelItem, ...(ids.length || defaut.some((d) => 'id' in d) ? { id: Math.max(0, ...ids) + 1 } : {}) };
        changer([{ ...enFormulaire([original], champs)[0] }, ...lignes]);
        setOuvert(0);
    };

    // Action rapide du tableau de bord : un nouvel élément s'ouvre dès le chargement
    useEffect(() => {
        if (!ajouterAuChargement || !lignes) return;
        ajouter();
        onAjoute?.();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [ajouterAuChargement, lignes === null]);

    const supprimer = (i) => { changer(lignes.filter((_, j) => j !== i)); setOuvert(null); };

    const enregistrer = async () => {
        setSaving(true);
        const error = await enregistrerContenu(cle, enValeur(lignes, champs));
        setSaving(false);
        if (error) return setMessage({ type: 'error', texte: error.message });
        setEnregistre(true);
        setModifie(false);
        setMessage({ type: 'ok', texte: 'Enregistré : le site affiche maintenant cette version.' });
    };

    const reinitialiser = async () => {
        const error = await reinitialiserContenu(cle);
        if (error) return setMessage({ type: 'error', texte: error.message });
        setEnregistre(false);
        setModifie(false);
        setLignes(enFormulaire(defaut, champs));
        setMessage({ type: 'ok', texte: 'Contenu de départ rétabli.' });
    };

    return (
        <section className="card bg-base-100 border border-base-300 p-5 md:p-6 mb-8">
            <div className="flex flex-wrap items-start gap-3 mb-4">
                <div className="flex-1 min-w-[12rem]">
                    <h2 className="text-xl font-bold">{titre}</h2>
                    {description && <p className="text-sm text-base-content/60 mt-0.5">{description}</p>}
                    <p className="text-xs mt-2">
                        {enregistre
                            ? <span className="badge badge-sm bg-brand-soft text-brand border-none">Version enregistrée</span>
                            : <span className="badge badge-sm badge-ghost">Contenu de départ (code)</span>}
                        {modifie && <span className="badge badge-sm badge-warning ml-2">Modifications non enregistrées</span>}
                    </p>
                </div>
                <div className="flex flex-wrap gap-2">
                    <button type="button" className="btn btn-sm btn-outline gap-1.5" onClick={ajouter} disabled={!lignes}>
                        <Plus className="w-4 h-4" /> Ajouter
                    </button>
                    {enregistre && (
                        <button type="button" className="btn btn-sm btn-ghost gap-1.5" onClick={reinitialiser}
                            title="Supprime la version enregistrée et revient au contenu écrit dans le code">
                            <RotateCcw className="w-4 h-4" /> Rétablir le départ
                        </button>
                    )}
                    <button type="button" className="btn btn-sm bg-brand hover:bg-brand-dark text-white border-none gap-1.5"
                        onClick={enregistrer} disabled={!lignes || saving || !modifie}>
                        <Save className="w-4 h-4" /> {saving ? 'Enregistrement...' : 'Enregistrer'}
                    </button>
                </div>
            </div>

            {message && (
                <p className={`text-sm mb-4 ${message.type === 'error' ? 'text-error' : 'text-brand'}`}>{message.texte}</p>
            )}

            {!lignes ? (
                <span className="loading loading-spinner text-brand"></span>
            ) : lignes.length === 0 ? (
                <p className="text-sm text-base-content/50">Aucun élément. Clique sur « Ajouter ».</p>
            ) : (
                <ul className="flex flex-col gap-2">
                    {lignes.map((l, i) => {
                        const estOuvert = ouvert === i;
                        return (
                            <li key={i} className={`rounded-xl border ${estOuvert ? 'border-brand/40' : 'border-base-300'} bg-base-100`}>
                                <div className="flex items-center gap-1 pl-3 pr-1 py-1">
                                    <button type="button" className="flex-1 min-w-0 flex items-center gap-2 text-left py-1.5"
                                        onClick={() => setOuvert(estOuvert ? null : i)} aria-expanded={estOuvert}>
                                        <ChevronDown className={`w-4 h-4 shrink-0 transition-transform ${estOuvert ? 'rotate-180' : ''}`} />
                                        <span className="text-sm font-semibold truncate">
                                            {titreItem(enValeur([l], champs)[0]) || <em className="text-base-content/40">Sans titre</em>}
                                        </span>
                                    </button>
                                    <button type="button" className="btn btn-xs btn-ghost" onClick={() => deplacer(i, -1)} disabled={i === 0} aria-label="Monter" title="Monter">
                                        <ArrowUp className="w-4 h-4" />
                                    </button>
                                    <button type="button" className="btn btn-xs btn-ghost" onClick={() => deplacer(i, 1)} disabled={i === lignes.length - 1} aria-label="Descendre" title="Descendre">
                                        <ArrowDown className="w-4 h-4" />
                                    </button>
                                    <ConfirmButton label="Retirer cet élément" onConfirm={() => supprimer(i)} />
                                </div>
                                {estOuvert && (
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 px-4 pb-4 pt-2 border-t border-base-200">
                                        {champs.map((c) => (
                                            <Champ key={c.key} champ={c} value={l[c.key]} onChange={(v) => modifierChamp(i, c.key, v)} />
                                        ))}
                                    </div>
                                )}
                            </li>
                        );
                    })}
                </ul>
            )}
        </section>
    );
};

export default ContenuEditor;
