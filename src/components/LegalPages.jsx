import React from 'react';
import { Link } from 'react-router-dom';
import { allPages, EMAIL } from '../data/pages';

const PageTitle = ({ before, accent, subtitle }) => (
    <div className="mb-10">
        <h1 className="page-title">{before} {accent}</h1>
        {subtitle && <p className="mt-3 text-base md:text-lg text-base-content/80">{subtitle}</p>}
    </div>
);

const Section = ({ title, children }) => (
    <section className="mb-8">
        <h2 className="text-xl font-bold mb-2">{title}</h2>
        <div className="text-sm md:text-base text-base-content/80 leading-relaxed space-y-2">{children}</div>
    </section>
);

const MailLink = () => (
    <a href={`mailto:${EMAIL}`} className="text-brand hover:underline">
        {EMAIL}
    </a>
);

export const Sitemap = () => {
    const groups = allPages.reduce((acc, page) => {
        (acc[page.group] ||= []).push(page);
        return acc;
    }, {});

    return (
        <div className="page-card">
            <PageTitle
                before="Plan du"
                accent="site"
                subtitle="Retrouvez l'ensemble des pages de ce portfolio organisées par catégorie."
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {Object.entries(groups).map(([group, pages]) => (
                    <div key={group} className="p-6 rounded-3xl border-2 border-brand/40 bg-base-100 shadow-sm">
                        <h2 className="font-bold text-lg mb-3">{group}</h2>
                        <ul className="space-y-2 text-sm">
                            {pages.map((page) => (
                                <li key={page.to}>
                                    <Link to={page.to} className="hover:text-brand hover:underline underline-offset-4">
                                        {page.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>
        </div>
    );
};

export const Legal = () => (
    <div className="page-card">
        <PageTitle before="Mentions" accent="légales" subtitle="Informations légales et réglementaires." />

        <Section title="1. Éditeur du site">
            <p>
                Ce portfolio est édité par Axel Didier Boussou, personne physique, étudiant en BTS SIO option SLAM
                à l'EPSI d'Arras.
            </p>
            <p>E-mail : <MailLink /></p>
        </Section>

        <Section title="2. Responsable de la publication">
            <p>Le responsable de la publication est Axel Didier Boussou.</p>
        </Section>

        <Section title="3. Hébergement">
            <p>Les coordonnées de l'hébergeur seront précisées ici lors de la mise en ligne du site.</p>
        </Section>

        <Section title="4. Propriété intellectuelle">
            <p>
                Les contenus de ce site (textes, images, réalisations) sont la propriété de leur auteur, sauf mention
                contraire. Les logos et marques cités appartiennent à leurs détenteurs respectifs. Toute reproduction
                sans autorisation préalable est interdite.
            </p>
        </Section>

        <Section title="5. Liens externes">
            <p>
                Ce site contient des liens vers des sites tiers (GitHub, sites de projets). Leur contenu n'engage pas
                la responsabilité de l'éditeur.
            </p>
        </Section>

        <Section title="6. Contact">
            <p>
                Pour toute question concernant ces mentions légales : <MailLink /> ou via la{' '}
                <Link to="/contact" className="text-brand hover:underline">page de contact</Link>.
            </p>
        </Section>
    </div>
);

export const Privacy = () => (
    <div className="page-card">
        <PageTitle before="Politique de" accent="confidentialité" subtitle="Protection de vos données personnelles." />

        <Section title="1. Responsable du traitement">
            <p>Axel Didier Boussou : <MailLink /></p>
        </Section>

        <Section title="2. Données collectées">
            <p>
                Ce site ne dépose aucun cookie de suivi et n'utilise aucun outil de mesure d'audience. Aucune donnée
                personnelle n'est collectée automatiquement lors de votre visite.
            </p>
        </Section>

        <Section title="3. Formulaire de contact">
            <p>
                Le formulaire de contact ouvre votre propre logiciel de messagerie : votre nom et votre message ne
                sont transmis que si vous envoyez l'e-mail. Ils servent uniquement à vous répondre.
            </p>
        </Section>

        <Section title="4. Vos droits">
            <p>
                Conformément au RGPD, vous disposez d'un droit d'accès, de rectification et d'effacement des données
                que vous m'avez transmises par e-mail. Pour l'exercer, écrivez à <MailLink />. Vous pouvez également
                adresser une réclamation à la CNIL (www.cnil.fr).
            </p>
        </Section>
    </div>
);

export const NotFound = () => (
    <div className="my-20 text-center">
        <p className="text-6xl font-bold text-brand">404</p>
        <h1 className="page-title mt-4">Page introuvable</h1>
        <p className="mt-2 text-base-content/70">La page demandée n'existe pas ou a été déplacée.</p>
        <Link to="/" className="btn bg-brand hover:bg-brand-dark text-white border-none rounded-full mt-6 px-6">
            Retour à l'accueil
        </Link>
    </div>
);
