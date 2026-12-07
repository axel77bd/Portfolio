-- =====================================================================
-- Ajout du projet "Installation d'une infrastructure système Web"
-- Supabase > SQL Editor > New query > coller > Run.
-- Contient aussi les colonnes de projets-page.sql (sans effet si elles existent déjà).
-- =====================================================================
alter table public.projects
    add column if not exists contexte    text,
    add column if not exists objectifs   text,
    add column if not exists realisation text,
    add column if not exists bilan       text;

-- $$ ... $$ : texte brut, pas besoin de doubler les apostrophes
insert into public.projects
    (type, category, year, title, description, technologies, image, github, website, competences,
     contexte, objectifs, realisation, bilan)
values (
    'Scolaire', 'Infrastructure / Réseau', 2026,
    'Installation d''une infrastructure système Web',
    $$Mise en place d'une infrastructure complète pour héberger un site web : domaine Active Directory avec DNS et DHCP sous Windows Server 2022, serveur LAMP sous Debian 12 hébergeant WordPress, et sécurisation avec pare-feu, SSH, SFTP et Fail2ban.$$,
    array['Windows Server 2022', 'Active Directory', 'DNS', 'DHCP', 'Debian 12', 'Apache2', 'MariaDB', 'PHP', 'WordPress', 'SSH / SFTP', 'Fail2ban'],
    null,
    '#',
    '#',
    array['patrimoine', 'service', 'projet'],

    $$Projet réalisé en équipe de 3 (Cyprien, Corentin et moi) à l'EPSI. Un organisme (entreprise, association ou administration) souhaite disposer d'un environnement permettant d'héberger un site web interne ou public.$$,

    $$• Déployer une stack LAMP complète pour héberger un site dynamique.
- Centraliser les services réseau : gestion des identités (Active Directory), résolution de noms (DNS) et adressage dynamique (DHCP).
- Sécuriser et superviser la plateforme.$$,

    $$• Conception de l'architecture réseau sur le segment 192.168.10.0/24 : routeur NAT pour l'accès WAN (.2), contrôleur de domaine (.10), serveur web (.24), superviseur (.25) et poste client en DHCP (.100).
- Installation de Windows Server 2022 (DC-01) : domaine Active Directory epsi.lab, DNS interne pour accéder au site par son nom, et plage DHCP pour les postes clients.
- Configuration du serveur Debian 12 (SRV-WEB) : Apache2, MariaDB, PHP et déploiement de WordPress, avec le Windows Server comme serveur DNS de référence pour communiquer avec les machines du domaine.
- Sécurisation : pare-feu limitant les ports ouverts (80, 443 et 5901), SSH déplacé sur le port 5901, transfert de fichiers chiffré en SFTP avec WinSCP, et Fail2ban (3 tentatives maximum, bannissement de 10 minutes).
- Validation depuis un client Windows 10 : bail DHCP reçu, ping de epsi.lab, accès à http://wordpress.epsi.lab, connexion à MariaDB et règles du pare-feu vérifiées.$$,

    $$L'infrastructure est fonctionnelle : le client reçoit automatiquement son adresse, sa passerelle et son rattachement au domaine, et accède au site WordPress par son nom. Ce projet m'a permis de faire fonctionner ensemble un environnement Windows et Linux et de mettre en place des mesures de sécurité concrètes. Piste d'amélioration : la connexion SSH directe en root a été autorisée pour simplifier l'administration ; en production, il faudrait la désactiver et utiliser un compte avec des droits sudo.$$
);

-- ---------------------------------------------------------------------
-- Présentation PDF du projet (fichier servi par le site : public/documents/)
-- Nécessite la colonne "fichiers" (projets-details.sql).
-- ---------------------------------------------------------------------
update public.projects
set fichiers = '[{"nom": "Presentation-infrastructure-web.pdf", "url": "/documents/Presentation-infrastructure-web.pdf", "taille": 15256929}]'::jsonb
where title = 'Installation d''une infrastructure système Web';
