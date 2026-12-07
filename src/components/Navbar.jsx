import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Mail, Menu, X } from 'lucide-react';
import { mainPages, contactPage, LINKEDIN_URL } from '../data/pages';

const LinkedinIcon = ({ className = 'w-5 h-5' }) => (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 110-4.13 2.06 2.06 0 010 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" />
    </svg>
);

const Navbar = () => {
    const [open, setOpen] = useState(false);

    // Lien de la pilule : l'onglet actif est rempli en vert
    const pillClass = ({ isActive }) =>
        `block px-3.5 py-1.5 rounded-full text-[15px] font-medium whitespace-nowrap transition-colors ${
            isActive ? 'bg-brand text-white' : 'text-base-content/75 hover:text-brand'
        }`;

    const mobileLinkClass = ({ isActive }) =>
        `block px-4 py-3 rounded-2xl font-semibold transition-colors ${
            isActive ? 'bg-brand text-white' : 'hover:bg-base-200'
        }`;

    return (
        <header className="relative">
            <nav className="flex items-center justify-between py-4 gap-3">
                <Link
                    to="/"
                    className="text-2xl font-extrabold tracking-tight hover:text-brand transition-colors"
                    onClick={() => setOpen(false)}
                >
                    Axel Boussou
                </Link>

                {/* Pilule de navigation : reste en haut de l'écran pendant le défilement (grand écran) */}
                <ul className="hidden xl:flex fixed top-[26px] left-1/2 -translate-x-1/2 z-50 items-center gap-0.5 p-1.5 rounded-full bg-white/90 backdrop-blur shadow-[0_8px_24px_rgba(16,24,40,0.12)]">
                    {mainPages.map((page) => (
                        <li key={page.to}>
                            <NavLink to={page.to} end={page.to === '/'} className={pillClass}>
                                {page.label}
                            </NavLink>
                        </li>
                    ))}
                </ul>

                <div className="flex items-center gap-2">
                    <Link
                        to={contactPage.to}
                        className="hidden sm:inline-flex items-center gap-2 h-11 px-4 rounded-lg bg-neutral-900 text-white text-sm font-bold hover:bg-brand transition-colors"
                    >
                        <Mail className="w-4 h-4" />
                        Contact
                    </Link>
                    <a
                        href={LINKEDIN_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hidden sm:inline-flex items-center justify-center w-11 h-11 rounded-lg bg-neutral-900 text-white hover:bg-brand transition-colors"
                        aria-label="Profil LinkedIn"
                    >
                        <LinkedinIcon />
                    </a>

                    {/* Bouton hamburger : mobile et tablette */}
                    <button
                        type="button"
                        onClick={() => setOpen((o) => !o)}
                        className="xl:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg bg-white shadow-sm"
                        aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
                        aria-expanded={open}
                        aria-controls="menu-mobile"
                    >
                        {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                    </button>
                </div>
            </nav>

            {open && (
                <ul
                    id="menu-mobile"
                    className="xl:hidden absolute left-0 right-0 top-full z-50 bg-white rounded-3xl shadow-[0_8px_24px_rgba(16,24,40,0.12)] p-3 space-y-1"
                >
                    {[...mainPages, contactPage].map((page) => (
                        <li key={page.to}>
                            <NavLink
                                to={page.to}
                                end={page.to === '/'}
                                className={mobileLinkClass}
                                onClick={() => setOpen(false)}
                            >
                                {page.label}
                            </NavLink>
                        </li>
                    ))}
                </ul>
            )}
        </header>
    );
};

export default Navbar;
