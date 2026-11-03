import React from 'react';

const Skills = () => {
    return (
        <div className="my-10 md:my-20">
            <h2 className="text-3xl md:text-5xl font-bold mb-6 text-center md:text-left">
                Mes <span className="text-orange-500">Compétences</span>
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                <div className="card bg-base-100 shadow-xl p-6">
                    <h3 className="font-bold text-xl mb-2 text-orange-500">Frontend</h3>
                    <p className="text-base-content/80">React, Tailwind CSS, JavaScript, HTML5/CSS3</p>
                </div>
                <div className="card bg-base-100 shadow-xl p-6">
                    <h3 className="font-bold text-xl mb-2 text-orange-500">Backend</h3>
                    <p className="text-base-content/80">Node.js, Express, PHP, API REST</p>
                </div>
                <div className="card bg-base-100 shadow-xl p-6">
                    <h3 className="font-bold text-xl mb-2 text-orange-500">Bases de données & Outils</h3>
                    <p className="text-base-content/80">MySQL, PostgreSQL, Git, GitHub</p>
                </div>
            </div>
        </div>
    );
};

export default Skills;

