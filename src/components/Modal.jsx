import React, { useEffect, useRef } from 'react';
import { X } from 'lucide-react';

// Fenêtre qui s'ouvre par-dessus la page (fermeture : croix, touche Échap ou clic à côté)
const Modal = ({ open, onClose, title, subtitle, wide = false, widthClass, children }) => {
    const ref = useRef(null);

    useEffect(() => {
        const dialog = ref.current;
        if (open && !dialog.open) dialog.showModal();
        if (!open && dialog.open) dialog.close();
    }, [open]);

    return (
        <dialog ref={ref} className="modal" onClose={onClose}>
            <div className={`modal-box rounded-3xl border-2 border-brand/40 p-0 flex flex-col max-h-[90vh] w-11/12 ${widthClass || (wide ? 'max-w-5xl' : 'max-w-2xl')}`}>
                <div className="flex items-start justify-between gap-4 px-6 py-4 border-b border-base-200">
                    <div>
                        <h3 className="font-bold text-lg leading-snug">{title}</h3>
                        {subtitle && <p className="text-sm text-brand font-medium mt-0.5">{subtitle}</p>}
                    </div>
                    <button
                        type="button"
                        onClick={onClose}
                        className="btn btn-sm btn-ghost btn-circle shrink-0"
                        aria-label="Fermer"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>
                <div className="p-6 overflow-y-auto">{open && children}</div>
            </div>
            <form method="dialog" className="modal-backdrop">
                <button>Fermer</button>
            </form>
        </dialog>
    );
};

export default Modal;
