import React from 'react';
import { Code2, Cpu, Mic, Network, Printer, Server, ShieldCheck, Terminal } from 'lucide-react';

// Logos officiels (fichiers SVG dans src/assets/logos)
const fichiers = import.meta.glob('../assets/logos/*.svg', { eager: true, import: 'default' });
const logo = (nom) => fichiers[`../assets/logos/${nom}.svg`];

// Nom de techno (en minuscules, sans numéro de version) -> fichier du logo
const LOGOS = {
    php: 'php', html: 'html5', html5: 'html5', css: 'css3', css3: 'css3', javascript: 'javascript',
    tailwind: 'tailwindcss', 'tailwind css': 'tailwindcss', mysql: 'mysql', 'mysql / mariadb': 'mysql',
    'sql (mysql)': 'mysql', mariadb: 'mariadb', bootstrap: 'bootstrap', composer: 'composer',
    python: 'python', windows: 'windows11', 'windows server': 'windows11', linux: 'linux',
    debian: 'debian', apache: 'apache', apache2: 'apache', wordpress: 'wordpress', vmware: 'vmware',
    'raspberry pi': 'raspberrypi', git: 'git', github: 'github', trello: 'trello', figma: 'figma',
    'visual studio code': 'vscode', vscode: 'vscode', filezilla: 'filezilla', xampp: 'xampp',
    'google lighthouse': 'lighthouse', 'google search console': 'googlesearchconsole',
    'api gemini': 'googlegemini', gemini: 'googlegemini', photopea: 'photopea', unsplash: 'unsplash',
    tinkercad: 'tinkercad',
};

// Pas de logo officiel : une icône qui correspond au domaine
const ICONES = [
    [/dns|dhcp|ip\b|réseau|active directory/, Network],
    [/ssh|sftp|systemd|bash|terminal/, Terminal],
    [/fail2ban|pare-feu|sécurité/, ShieldCheck],
    [/gpio|arduino/, Cpu],
    [/impression 3d/, Printer],
    [/vosk|piper|voix/, Mic],
    [/serveur|server/, Server],
];

// "PHP 8" -> "php", "Debian 12" -> "debian", "Raspberry Pi 4" -> "raspberry pi"
const cle = (nom) => nom.toLowerCase().replace(/\s+\d+(\.\d+)?$/, '').trim();

export const logoDe = (nom) => {
    const fichier = LOGOS[cle(nom)];
    return fichier ? logo(fichier) : null;
};

export const iconeDe = (nom) => (ICONES.find(([re]) => re.test(nom.toLowerCase())) ?? [null, Code2])[1];

const TAILLES = {
    sm: { badge: 'gap-1.5 px-2 py-0.5 text-xs rounded-md', img: 'h-3.5 max-w-[48px]', icone: 'w-3.5 h-3.5' },
    md: { badge: 'gap-2 px-3 py-1.5 text-sm rounded-lg', img: 'h-5 max-w-[64px]', icone: 'w-5 h-5' },
};

// Pastille d'une technologie avec son logo
const TechBadge = ({ nom, taille = 'sm' }) => {
    const t = TAILLES[taille];
    const src = logoDe(nom);
    const Icone = iconeDe(nom);
    return (
        <span className={`inline-flex items-center border border-base-300 bg-base-100 text-base-content/80 font-medium ${t.badge}`}>
            {src
                ? <img src={src} alt="" className={`${t.img} w-auto object-contain`} />
                : <Icone className={`${t.icone} text-brand`} />}
            {nom}
        </span>
    );
};

export default TechBadge;
