import React from 'react';
import { NavLink, Link } from 'react-router-dom';

const Navbar = () => {
    const linkClass = ({ isActive }) =>
        `font-bold transition-colors ${isActive ? 'text-orange-500' : 'hover:text-orange-500'}`;

    return (
        <nav className="flex items-center justify-center md:justify-between p-4">
            {/* 1. Logo : centré sur mobile, à gauche dès l'écran md */}
            <div className="flex md:flex-1 justify-center md:justify-start">
                <Link to="/" className="font-bold text-xl hover:text-orange-500">
                    AXEL.B
                </Link>
            </div>

            {/* 2. Liens au milieu : masqués sur mobile (< md), affichés dès md */}
            <ul className="hidden md:flex items-center space-x-6">
                <li>
                    <NavLink to="/" className={linkClass}>
                        Accueil
                    </NavLink>
                </li>
                <li>
                    <NavLink to="/a-propos" className={linkClass}>
                        A propos
                    </NavLink>
                </li>
                <li>
                    <NavLink to="/competences" className={linkClass}>
                        Compétences
                    </NavLink>
                </li>
                <li>
                    <NavLink to="/projets" className={linkClass}>
                        Projets
                    </NavLink>
                </li>
            </ul>

            {/* 3. Contact à droite : masqué sur mobile (< md), affiché dès md */}
            <div className="hidden md:flex flex-1 justify-end">
                <Link
                    to="/contact"
                    className="btn btn-sm rounded-full px-5 font-bold hover:bg-orange-500 hover:text-white transition-all"
                >
                    Contact
                </Link>
            </div>
        </nav>
    );
};

export default Navbar;
