import React from 'react';
import { Link } from 'react-router-dom';
import { User, Code2, FolderGit2, Mail, ArrowRight } from 'lucide-react';

const Home = () => {
    const navigationCards = [
        {
            title: 'À propos',
            to: '/a-propos',
            icon: <User className="w-6 h-6" />,
            description: 'Mon parcours, ma formation en BTS SIO et mes ambitions d’évolution professionnelle.',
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
            description: 'Mes réalisations d’applications web et mobiles développées en cours et en autonomie.',
        },
        {
            title: 'Contact',
            to: '/contact',
            icon: <Mail className="w-6 h-6" />,
            description: 'Une opportunité d’alternance ou une question ? Écrivez-moi directement.',
        },
    ];

    return (
        <div className="my-8 md:my-16">
            {/* Section Présentation (optimisée mobile et desktop sans image) */}
            <div className="text-star md:text-left max-w-3xl">
                

                <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold leading-tight">
                    Bonjour,<br />
                    je suis <span className="text-orange-500">Axel Boussou</span>
                </h1>

                <p className="my-6 text-base md:text-lg text-base-content/80 leading-relaxed">
                    Développeur Full Stack passionné par le développement web et mobile.
                    Étudiant en <strong>BTS SIO (option SLAM)</strong>, je compte poursuivre après ce diplôme vers un <strong>Bachelor Développeur Full Stack</strong> afin d'acquérir une compétence complète dans ce métier.
                    Mon objectif est d'être toujours capable d'innover, de m'adapter et de créer face aux nouvelles technologies dans le monde de l'entreprise.
                </p>
            </div>

            {/* Grille des cartes avec bordures oranges vers les autres pages */}
            <div className="mt-10 md:mt-16">
                <h2 className="text-xl md:text-2xl font-bold mb-6 text-center md:text-left">
                    Explorer mon <span className="text-orange-500">portfolio</span>
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-5">
                    {navigationCards.map((card) => (
                        <Link
                            key={card.to}
                            to={card.to}
                            className="group p-6 rounded-3xl border-2 border-orange-500 bg-base-100 shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between"
                        >
                            <div>
                                <div className="w-12 h-12 rounded-xl bg-orange-500/10 text-orange-500 flex items-center justify-center mb-4 group-hover:bg-orange-500 group-hover:text-white transition-colors duration-200">
                                    {card.icon}
                                </div>
                                <h3 className="text-xl font-bold mb-2 group-hover:text-orange-500 transition-colors">
                                    {card.title}
                                </h3>
                                <p className="text-sm text-base-content/70 leading-relaxed">
                                    {card.description}
                                </p>
                            </div>

                            <div className="flex items-center text-orange-500 font-semibold text-sm mt-5 gap-1 group-hover:gap-2 transition-all">
                                <span>Découvrir</span>
                                <ArrowRight className="w-4 h-4" />
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Home;
