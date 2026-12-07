import React, { useState } from 'react';
import { Send } from 'lucide-react';
import { EMAIL } from '../data/pages';

const Contact = () => {
    const [form, setForm] = useState({ nom: '', sujet: '', message: '' });
    const [sent, setSent] = useState(false);

    const update = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

    // Pas de serveur : le formulaire prépare un e-mail dans la messagerie du visiteur
    const handleSubmit = (e) => {
        e.preventDefault();
        const subject = form.sujet || `Message de ${form.nom} via le portfolio`;
        const body = `${form.message}\n\n${form.nom}`;
        window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        setSent(true);
    };

    return (
        <div className="page-card"><div className="max-w-xl">
            <h1 className="page-title mb-10">Contact</h1>
            <div className="card bg-base-100 shadow-xl p-6 md:p-8">
                <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
                    <div>
                        <label className="label" htmlFor="contact-nom">
                            <span className="label-text font-semibold">Nom</span>
                        </label>
                        <input
                            id="contact-nom"
                            name="nom"
                            type="text"
                            required
                            autoComplete="name"
                            placeholder="Votre nom"
                            className="input input-bordered w-full"
                            value={form.nom}
                            onChange={update}
                        />
                    </div>
                    <div>
                        <label className="label" htmlFor="contact-sujet">
                            <span className="label-text font-semibold">Sujet</span>
                        </label>
                        <input
                            id="contact-sujet"
                            name="sujet"
                            type="text"
                            placeholder="Alternance, stage, question..."
                            className="input input-bordered w-full"
                            value={form.sujet}
                            onChange={update}
                        />
                    </div>
                    <div>
                        <label className="label" htmlFor="contact-message">
                            <span className="label-text font-semibold">Message</span>
                        </label>
                        <textarea
                            id="contact-message"
                            name="message"
                            required
                            className="textarea textarea-bordered h-32 w-full"
                            placeholder="Votre message..."
                            value={form.message}
                            onChange={update}
                        ></textarea>
                    </div>
                    <button
                        type="submit"
                        className="btn bg-brand hover:bg-brand-dark text-white border-none rounded-full mt-4 gap-2"
                    >
                        <Send className="w-4 h-4" />
                        Envoyer
                    </button>
                </form>

                <p className="mt-4 text-sm text-base-content/70 text-center" aria-live="polite">
                    {sent ? (
                        <>
                            Votre messagerie s'est ouverte avec le message prêt à envoyer. Rien ne s'est ouvert ?
                            Écrivez-moi à{' '}
                            <a href={`mailto:${EMAIL}`} className="text-brand hover:underline">{EMAIL}</a>.
                        </>
                    ) : (
                        <>
                            Le bouton ouvre votre messagerie avec le message pré-rempli. Vous pouvez aussi m'écrire à{' '}
                            <a href={`mailto:${EMAIL}`} className="text-brand hover:underline">{EMAIL}</a>.
                        </>
                    )}
                </p>
            </div>
        </div></div>
    );
};

export default Contact;
