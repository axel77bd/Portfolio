import React from 'react';

const Projects = () => {
    return (
        <div className="my-10 md:my-20">
            <h2 className="text-3xl md:text-5xl font-bold mb-6 text-center md:text-left">
                Mes <span className="text-orange-500">Projets</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="card bg-base-100 shadow-xl p-6">
                    <h3 className="font-bold text-xl mb-2">Projet Portfolio</h3>
                    <p className="text-base-content/80 mb-4">
                        Création d'un portfolio moderne avec React, Vite, Tailwind CSS et DaisyUI.
                    </p>
                    <span className="badge badge-outline">React / Tailwind</span>
                </div>
                <div className="card bg-base-100 shadow-xl p-6">
                    <h3 className="font-bold text-xl mb-2">Projet BTS SIO</h3>
                    <p className="text-base-content/80 mb-4">
                        Application web et mobile développée dans le cadre de ma formation SLAM.
                    </p>
                    <span className="badge badge-outline">Full Stack</span>
                </div>
            </div>
        </div>
    );
};

export default Projects;

