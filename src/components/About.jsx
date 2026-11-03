import React from 'react';

const About = () => {
    return (
        <div className="my-10 md:my-20">
            <h2 className="text-3xl md:text-5xl font-bold mb-6 text-center md:text-left">
                À <span className="text-orange-500">propos</span>
            </h2>
            <div className="card bg-base-100 shadow-xl p-6 md:p-8">
                <p className="text-lg leading-relaxed text-base-content/80">
                    Bienvenue sur ma page À propos ! Étudiant en BTS SIO option SLAM, je partage ici mon parcours, mes passions et ma vision de l'informatique.
                </p>
            </div>
        </div>
    );
};

export default About;

