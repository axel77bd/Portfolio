import React from 'react';
import { Mail, FileDown } from 'lucide-react';
import { EMAIL, GITHUB_URL, LINKEDIN_URL, SITE_NAME, CV_URL } from '../data/pages';

const GithubIcon = ({ className = 'w-5 h-5' }) => (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
);

const YEAR = new Date().getFullYear();

const Footer = () => (
    <footer className="mt-16 pt-6 pb-4 border-t border-base-300 text-sm text-base-content/70">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-center md:text-left">
                © {YEAR} {SITE_NAME} - Portfolio BTS SIO
            </p>

            <div className="flex items-center gap-2">
                <a
                    href={GITHUB_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-sm btn-ghost btn-circle hover:text-brand"
                    aria-label="Profil GitHub"
                >
                    <GithubIcon />
                </a>
                <a
                    href={LINKEDIN_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-sm btn-ghost btn-circle hover:text-brand"
                    aria-label="Profil LinkedIn"
                >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 110-4.13 2.06 2.06 0 010 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" />
                    </svg>
                </a>
                <a
                    href={`mailto:${EMAIL}`}
                    className="btn btn-sm btn-ghost btn-circle hover:text-brand"
                    aria-label="Envoyer un e-mail"
                >
                    <Mail className="w-5 h-5" />
                </a>
                <a
                    href={CV_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-sm btn-ghost btn-circle hover:text-brand"
                    aria-label="Consulter mon CV (PDF)"
                >
                    <FileDown className="w-5 h-5" />
                </a>
            </div>
        </div>
    </footer>
);

export default Footer;
