import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { User, Code2, FolderGit2, Mail, Briefcase, Award, Radio, FileText, Download, ExternalLink, GraduationCap, Rocket } from 'lucide-react';
import Modal from './Modal';
import { CV_URL } from '../data/pages';

const Home = () => {
    const [cvOpen, setCvOpen] = useState(false);

    const navigationCards = [
        {
            title: 'À propos',
            to: '/a-propos',
            icon: <User className="w-6 h-6" />,
            description: "Mon parcours, ma formation en BTS SIO et mes ambitions d'évolution professionnelle.",
        },
        {
            title: 'Compétences',
            to: '/competences',
            icon: <Code2 className="w-6 h-6" />,
            description: 'Mes technologies et stacks techniques en frontend, backend et bases de données.',
        },
        {
            title: 'Projets',
            to: '/projets',
            icon: <FolderGit2 className="w-6 h-6" />,
            description: "Mes réalisations d'applications web et mobiles développées en cours et en autonomie.",
        },
        {
            title: 'Stages',
            to: '/stages',
            icon: <Briefcase className="w-6 h-6" />,
            description: 'Mes expériences en entreprise, missions confiées et compétences professionnelles développées.',
        },
        {
            title: 'Certifications',
            to: '/certifications',
            icon: <Award className="w-6 h-6" />,
            description: 'Mes validations de compétences numériques, cybersécurité (Pix, SecNumacadémie, etc.).',
        },
        {
            title: 'Veille Technologique',
            to: '/veille',
            icon: <Radio className="w-6 h-6" />,
            description: 'Ma démarche de veille, mes outils de suivi et synthèses sur les évolutions du développement.',
        },
        {
            title: 'Contact',
            to: '/contact',
            icon: <Mail className="w-6 h-6" />,
            description: "Une opportunité d'alternance ou une question ? Écrivez-moi directement.",
        },
    ];

    return (
        <div className="my-8 md:my-16">
            {/* Section Présentation */}
            {/* Grande carte blanche sur fond pointillé */}
            <div
                className="text-left rounded-[2rem] bg-white/80 px-6 py-10 sm:px-10 md:px-14 md:py-16"
                style={{
                    backgroundImage: 'radial-gradient(rgb(0 84 83 / 0.13) 1px, transparent 1px)',
                    backgroundSize: '22px 22px',
                }}
            >
                <h1 className="text-[2.6rem] sm:text-6xl lg:text-[64px] xl:text-[76px] font-display font-bold leading-[0.98] tracking-[-0.03em] text-brand">
                    Bonjour, moi c'est Axel.
                    <br />
                    <span className="bg-gradient-to-r from-brand to-brand/65 bg-clip-text text-transparent">
                        Développeur Full Stack.
                    </span>
                </h1>

                <p className="mt-8 max-w-4xl text-lg md:text-2xl text-base-content/75 leading-[1.6]">
                    Passionné par le développement web et mobile.
                    <br className="hidden md:block" />
                    {' '}Étudiant en{' '}
                    <span className="inline-flex items-center gap-1.5 align-middle rounded-full bg-white px-3 py-0.5 text-base md:text-lg font-semibold text-brand shadow-[0_2px_10px_rgba(16,24,40,0.12)]">
                        <GraduationCap className="w-4 h-4" /> BTS SIO SLAM
                    </span>{' '}
                    aujourd'hui, en route vers un{' '}
                    <span className="inline-flex items-center gap-1.5 align-middle rounded-full bg-neutral-900 px-3 py-0.5 text-base md:text-lg font-semibold text-white">
                        <Rocket className="w-4 h-4" /> Bachelor Full Stack
                    </span>{' '}
                    demain.
                </p>

                <div className="mt-10 flex flex-wrap gap-3">
                    <Link
                        to="/contact"
                        className="btn bg-brand hover:bg-brand-dark text-white border-none rounded-full px-6 gap-2"
                    >
                        <Mail className="w-4 h-4" />
                        Me contacter
                    </Link>
                    <button
                        type="button"
                        onClick={() => setCvOpen(true)}
                        className="btn btn-outline rounded-full px-6 gap-2 hover:bg-brand hover:border-brand hover:text-white"
                    >
                        <FileText className="w-4 h-4" />
                        Voir mon CV
                    </button>
                    <a
                        href={CV_URL}
                        download
                        className="btn btn-ghost rounded-full px-4 gap-2 hover:text-brand"
                    >
                        <Download className="w-4 h-4" />
                        Télécharger
                    </a>
                </div>
            </div>

            {/* CV affiché dans une fenêtre par-dessus la page */}
            <Modal
                open={cvOpen}
                onClose={() => setCvOpen(false)}
                title="Mon CV"
                subtitle="Axel Boussou, BTS SIO option SLAM"
                widthClass="max-w-3xl"
            >
                {/* Cadre au format A4 : le CV occupe toute la largeur, sans barre d'outils ni zoom à régler */}
                <iframe
                    src={`${CV_URL}#toolbar=0&navpanes=0&view=FitH`}
                    title="CV d'Axel Boussou"
                    className="w-full aspect-[210/297] rounded-2xl border border-base-300 bg-white"
                />
                <div className="mt-4 flex flex-wrap justify-end gap-2">
                    <a
                        href={CV_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-sm btn-outline rounded-full gap-2 hover:bg-brand hover:border-brand hover:text-white"
                    >
                        <ExternalLink className="w-3.5 h-3.5" />
                        Ouvrir dans un nouvel onglet
                    </a>
                    <a
                        href={CV_URL}
                        download
                        className="btn btn-sm bg-brand hover:bg-brand-dark text-white border-none rounded-full gap-2"
                    >
                        <Download className="w-3.5 h-3.5" />
                        Télécharger
                    </a>
                </div>
            </Modal>

            {/* Grille des cartes avec bordures de couleur vers les autres pages */}
            <div className="mt-10 md:mt-16">
                <h2 className="text-xl md:text-2xl font-bold mb-6 text-left">
                    Explorer mon <span className="text-brand">portfolio</span>
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                    {navigationCards.map((card) => (
                        <Link
                            key={card.to}
                            data-anim
                            to={card.to}
                            className="group p-6 rounded-3xl border-2 border-brand bg-base-100 shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between"
                        >
                            <div>
                                <div className="w-12 h-12 rounded-xl bg-brand-soft text-brand flex items-center justify-center mb-4 group-hover:bg-brand group-hover:text-white transition-colors duration-200">
                                    {card.icon}
                                </div>
                                <h3 className="text-xl font-bold mb-2 group-hover:text-brand transition-colors">
                                    {card.title}
                                </h3>
                                <p className="text-sm text-base-content/70 leading-relaxed">
                                    {card.description}
                                </p>
                            </div>

                            <p className="text-brand font-semibold text-sm mt-5 group-hover:underline">Découvrir</p>
                        </Link>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Home;
