import React, { useEffect, useState } from 'react';
import { Trash2 } from 'lucide-react';

// Bouton "supprimer" en deux clics, sans window.confirm()
// (certains navigateurs intégrés bloquent les boîtes de dialogue).
// 1er clic : affiche "Confirmer ?" ; 2e clic : lance onConfirm.
// Sans 2e clic au bout de 4 secondes, le bouton revient à la normale.
const ConfirmButton = ({ onConfirm, label = 'Supprimer' }) => {
    const [armed, setArmed] = useState(false);
    const [busy, setBusy] = useState(false);

    useEffect(() => {
        if (!armed) return;
        const timer = setTimeout(() => setArmed(false), 4000);
        return () => clearTimeout(timer);
    }, [armed]);

    if (!armed) {
        return (
            <button type="button" className="btn btn-xs btn-ghost text-error" onClick={() => setArmed(true)} aria-label={label} title={label}>
                <Trash2 className="w-4 h-4" />
            </button>
        );
    }

    return (
        <button
            type="button"
            disabled={busy}
            className="btn btn-xs bg-red-600 hover:bg-red-700 text-white border-none"
            onClick={async () => {
                setBusy(true);
                await onConfirm();
                setBusy(false);
                setArmed(false);
            }}
        >
            {busy ? '...' : 'Confirmer ?'}
        </button>
    );
};

export default ConfirmButton;
