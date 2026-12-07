// Contenu du site modifiable depuis l'admin (/admin).
// Ces valeurs servent de contenu de départ : si une version est enregistrée
// dans Supabase (table site_content), c'est elle qui s'affiche.

export const stages = [
    {
        id: 1,
        period: '21 avril 2026 - 26 mai 2026',
        duration: '5 semaines',
        year: '1ère année BTS SIO',
        title: 'Développeur Web',
        company: 'Fleteo',
        location: 'Télétravail (Occitanie)',
        website: 'https://ressources.fleteo.fr/',
        websiteLabel: 'ressources.fleteo.fr',
        image: '/images/fleteo.webp',
        annee: '2026',
        projectId: 1, // projet lié (page /projets/1)
        // Les 3 missions mises en avant sur la frise
        highlights: [
            'Site de 4 à 6 pages orientées SEO pour attirer des gestionnaires de flotte',
            'Développement PHP 8 + Tailwind CSS, responsive et mobile-first',
            'Mise en production via FTP et audit avec Lighthouse / Search Console',
        ],
        context: "Dans le cadre de ma première année de BTS SIO option SLAM, j'ai effectué un stage de 5 semaines au sein de l'entreprise Fleteo, spécialisée dans la gestion de flotte automobile en mode SaaS. Ma mission était de concevoir et développer de A à Z une plateforme web de partage de ressources : « Fleteo Ressources », indépendante du site principal, à des fins d'Inbound Marketing et de référencement naturel (SEO).",
        entreprise: "Fleteo est une startup spécialisée dans la gestion de flotte automobile, basée en région Occitanie, fondée par 2 développeurs indépendants. Leurs solutions SaaS accompagnent les gestionnaires de parcs en réduisant les coûts opérationnels et en simplifiant le suivi des véhicules.",
        missions: [
            'Analyse des besoins et rédaction du cahier des charges avec les tuteurs de stage',
            'Conception de 4 à 6 pages thématiques orientées SEO (min. 600 mots/page) sur la gestion de flotte',
            'Développement back-end structuré en PHP 8 avec architecture orientée pages',
            'Intégration front-end responsive avec Tailwind CSS et JavaScript (menu Hamburger mobile)',
            'Déploiement des fichiers sur le serveur de production via FileZilla (protocole FTP)',
            'Optimisation des images au format .webp avec Squoosh pour améliorer le temps de chargement',
            'Audit des performances et du SEO avec Google Lighthouse et Google Search Console',
            'Versionnement du code source avec Git et GitHub',
        ],
        stack: {
            'Langages': ['PHP 8', 'HTML5', 'CSS3', 'JavaScript'],
            'Framework CSS': ['Tailwind CSS'],
            'Environnement': ['XAMPP', 'Visual Studio Code', 'FileZilla'],
            'Outils SEO & Design': ['Google Lighthouse', 'Google Search Console', 'Squoosh', 'Coolors', 'Photopea', 'Unsplash'],
            'Versionnement': ['Git', 'GitHub'],
        },
        challenges: [
            'Responsive Design complet : adapter le site à tous les écrans (mobile, tablette, desktop) sans déformation',
            'Stratégie de contenu SEO : rédiger des pages pertinentes d\'au moins 600 mots sur des thématiques métier',
            'Performance : optimiser le poids des images et la vitesse de chargement avec Lighthouse',
        ],
    },
];

// Les modules de l'Atelier RGPD (CNIL)
export const certifications = [
    {
        id: 1,
        issuer: "CNIL - L'Atelier RGPD",
        title: 'Module 1 : Le RGPD et ses notions clés',
        score: '100 %',
        date: '1 octobre 2026',
        file: '/certificats/Certificat1.pdf',
        description: 'Notions clés du RGPD, définitions des données personnelles, traitements et cadre juridique.',
    },
    {
        id: 2,
        issuer: "CNIL - L'Atelier RGPD",
        title: 'Module 2 : Les principes de la protection des données',
        score: '94 %',
        date: '12 octobre 2026',
        file: '/certificats/Attestation_de_suivi.pdf',
        description: 'Principes fondamentaux : licéité, finalités, minimisation, exactitude et durée de conservation.',
    },
    {
        id: 3,
        issuer: "CNIL - L'Atelier RGPD",
        title: 'Module 3 : Les responsabilités des acteurs',
        score: '100 %',
        date: '28 octobre 2026',
        file: '/certificats/Certificat3.pdf',
        description: 'Obligations des responsables de traitement, encadrement des sous-traitants et accountability.',
    },
    {
        id: 4,
        issuer: "CNIL - L'Atelier RGPD",
        title: 'Module 4 : Le DPO et les outils de la conformité',
        score: '100 %',
        date: '29 octobre 2026',
        file: '/certificats/Certificat4.pdf',
        description: "Missions du DPO, tenue du registre des activités de traitement et analyses d'impact (AIPD).",
    },
    {
        id: 5,
        issuer: "CNIL - L'Atelier RGPD",
        title: 'Module 5 : Les collectivités territoriales',
        score: '95 %',
        date: '29 octobre 2026',
        file: '/certificats/Certificat5_.pdf',
        description: 'Règles spécifiques et gouvernance des données au sein des organismes publics et collectivités.',
    },
    {
        id: 6,
        issuer: "CNIL - L'Atelier RGPD",
        title: 'Module 6 : Travail et données personnelles',
        score: '100 %',
        date: '11 novembre 2026',
        file: '/certificats/Certificat6.pdf',
        description: 'Protection des données des salariés et des candidats : recrutement, gestion du personnel et outils de contrôle au travail.',
    },
];

// Articles de la veille (axe : 1, 2 ou 3)
export const veilleArticles = [
    {
        title: 'Gemini Decisions API',
        source: "Simon Willison's Weblog",
        date: '11 novembre 2026',
        url: 'https://simonwillison.net/2026/Nov/11/gemini-decisions-api/',
        axe: 1,
        summary: "Google lance une API de « modèle de décision » : on lui pose des questions oui/non, à choix ou notées selon une grille, et elle renvoie un JSON structuré avec une probabilité. Un moyen simple d'obtenir des sorties faciles à valider dans une application.",
        tags: ['API', 'Sorties structurées', 'JSON'],
    },
    {
        title: 'Give your Vercel AI SDK agents memory with Redis Agent Memory',
        source: 'Redis Blog',
        date: '9 novembre 2026',
        url: 'https://redis.io/blog/give-your-vercel-ai-sdk-agents-memory-with-redis-agent-memory/',
        axe: 1,
        summary: "Redis publie un paquet open source qui ajoute une mémoire aux agents construits avec l'AI SDK de Vercel : mémoire de session et souvenirs à long terme, en enveloppant le modèle côté serveur avec quelques lignes de TypeScript.",
        tags: ['Intégration', 'Redis', 'Agents'],
    },
    {
        title: 'llm 0.37',
        source: "Simon Willison's Weblog",
        date: '2 novembre 2026',
        url: 'https://simonwillison.net/2026/Nov/2/llm/',
        axe: 1,
        summary: "Nouvelle version de l'outil LLM (ligne de commande et bibliothèque Python) : une commande « llm openai endpoint add » pour brancher n'importe quel fournisseur compatible avec l'API d'OpenAI, et un modèle par défaut deux fois moins cher. Un bon exemple de couche d'abstraction entre l'application et les fournisseurs.",
        tags: ['Abstraction', 'Multi-fournisseurs', 'Choix du modèle'],
    },
    {
        title: "JioStar's chief architect on AI discovery at 500M-user scale",
        source: 'OpenAI News',
        date: 'Novembre 2026',
        url: 'https://openai.com/index/jiostar-vijay-seshadri',
        axe: 1,
        summary: "L'architecte en chef de JioStar revient sur la mise en production d'une recherche par IA pour 500 millions d'utilisateurs : évaluations, garde-fous et passage du prototype à la production.",
        tags: ['Architecture', 'Garde-fous', 'Production'],
    },
    {
        title: 'Streaming LLM Responses: Make Your AI App Feel Fast',
        source: 'Redis Blog',
        date: 'Mis à jour le 30 novembre 2026',
        url: 'https://redis.io/blog/streaming-llm-responses/',
        axe: 2,
        summary: "Envoyer les tokens au fur et à mesure (souvent en Server-Sent Events) pour que l'utilisateur voie la réponse arriver. L'article définit le TTFT (délai avant le premier token) et le TPOT (temps par token), et conseille de streamer quand la réponse n'est pas en cache et de la renvoyer d'un bloc quand elle l'est.",
        tags: ['Streaming', 'SSE', 'Latence'],
    },
    {
        title: 'GPT-6.2 Astra and GPT-6.2 Sol',
        source: "Simon Willison's Weblog",
        date: '17 novembre 2026',
        url: 'https://simonwillison.net/2026/Nov/17/gpt62-astra-and-sol/',
        axe: 2,
        summary: "GPT-6.2 Astra coûte 8 $ / 40 $ par million de tokens (entrée / sortie), soit 80 % du prix de GPT-6 Astra, et ses tokens d'entrée en cache passent de 1 $ à 0,40 $ le million. GPT-6.2 Sol garde le prix de 2 $ / 10 $. Le cache devient un levier majeur pour les longues sessions d'agents.",
        tags: ['Coûts', 'Cache de prompt', 'Choix du modèle'],
    },
    {
        title: 'Prompt vs semantic caching: Complementary techniques for high-performance AI agents',
        source: 'Redis Blog',
        date: 'Mis à jour le 13 novembre 2026',
        url: 'https://redis.io/blog/prompt-caching-vs-semantic-caching/',
        axe: 2,
        summary: "Le cache de prompt réutilise chez le fournisseur le début identique d'une requête ; le cache sémantique ressert une réponse déjà donnée à une question proche, grâce aux embeddings. Redis recommande de combiner les deux (« double caching »). Les gains annoncés sont ceux de l'éditeur, à vérifier selon le cas d'usage.",
        tags: ['Cache', 'Redis', 'Embeddings'],
    },
    {
        title: 'Cross-request KV cache exposure in the GLM-5.3 Workers AI model, and our remediation with SGLang',
        source: 'Cloudflare Blog',
        date: '26 octobre 2026',
        url: 'https://blog.cloudflare.com/kv-cache-exposure-remediation/',
        axe: 2,
        summary: "Cloudflare explique comment une mauvaise configuration et un bug du moteur d'inférence ont fait fuiter le cache d'un modèle entre clients : 155 réponses contenaient des données d'autres requêtes. Le cache accélère, mais il doit rester cloisonné.",
        tags: ['Cache', 'Inférence', 'Incident'],
    },
    {
        title: 'Which MiniMax H3 model should you use?',
        source: "Replicate's blog",
        date: 'Novembre 2026',
        url: 'https://replicate.com/blog/which-minimax-h3-model',
        axe: 2,
        summary: 'Trois modèles, trois prix : le guide indique dans quels cas choisir H3 Highspeed, H3 Lite ou H3. Une bonne illustration du choix du modèle selon la complexité de la tâche et le budget.',
        tags: ['Choix du modèle', 'Coûts', 'Performance'],
    },
    {
        title: 'DevRev delivers autonomous self-service with GPT-6.1 Sol',
        source: 'OpenAI News',
        date: 'Novembre 2026',
        url: 'https://openai.com/index/devrev-enterprise-self-service',
        axe: 2,
        summary: 'DevRev explique comment il arbitre entre qualité de raisonnement, rapidité de réponse et coût pour son service client automatisé destiné aux entreprises.',
        tags: ['Latence', 'Coûts', 'Agents'],
    },
    {
        title: 'External sandboxes for coding agents',
        source: "Simon Willison's Weblog",
        date: '17 novembre 2026',
        url: 'https://simonwillison.net/2026/Nov/17/external-sandboxes-for-coding-agents/',
        axe: 3,
        summary: "L'agent tourne d'un côté, le code qu'il exécute de l'autre, dans une sandbox isolée exposée par une API locale. Un proxy filtre les sites joignables et un mécanisme de remplacement des identifiants permet d'appeler des API authentifiées sans donner le secret à l'agent : une protection contre les erreurs et les injections de prompt.",
        tags: ['Sandbox', 'Agents', 'Injection de prompt'],
    },
    {
        title: 'GenAI Data Security Best Practices v2 Part 3',
        source: 'OWASP Gen AI Security Project',
        date: 'Novembre 2026',
        url: 'https://genai.owasp.org/resource/genai-data-security-best-practices-v2-part-3/',
        axe: 3,
        summary: "Troisième partie du guide de l'OWASP sur la sécurité des données en IA générative : protection des pipelines d'entraînement, du RAG, de la mémoire des agents, des bases vectorielles et des embeddings, avec des modèles d'architecture et des contrôles par niveau.",
        tags: ['OWASP', 'RAG', 'Données'],
    },
    {
        title: 'llm 0.37.2',
        source: "Simon Willison's Weblog",
        date: '11 novembre 2026',
        url: 'https://simonwillison.net/2026/Nov/11/llm/',
        axe: 3,
        summary: "Correctif de sécurité de l'outil LLM : dans deux cas (clé jamais enregistrée, ou option chat_completions sur un modèle « responses »), la clé OpenAI configurée pouvait être envoyée par erreur à un autre fournisseur compatible. Une clé doit toujours être liée explicitement à son fournisseur.",
        tags: ['Clés API', 'Fuite', 'Correctif'],
    },
    {
        title: 'LLM Heist: Hijacking LiteLLM for Traffic Interception, Key Theft, and Tool-Call Injection',
        source: 'Embrace The Red',
        date: '3 août 2026',
        url: 'https://embracethered.com/blog/posts/2026/hijacking-litellm-for-fun-and-profit/',
        axe: 3,
        summary: "Une passerelle d'IA comme LiteLLM garde les clés des fournisseurs côté serveur, ce qui en fait une cible de choix. L'article montre comment un attaquant qui la compromet peut voler les clés, intercepter le trafic et injecter des appels d'outils, et ce que les défenseurs doivent surveiller.",
        tags: ['Clés API', 'Proxy', 'Red team'],
    },
    {
        title: 'OWASP GenAI Security Project Unveils 2026 Top 10 for LLM Applications, New Agent Control Standard',
        source: 'OWASP Gen AI Security Project',
        date: '1er septembre 2026',
        url: 'https://genai.owasp.org/2026/09/01/owasp-genai-security-project-unveils-2026-top-10-for-llm-applications-new-agent-control-standard-and-sponsors-as-community-tops-30000-members/',
        axe: 3,
        summary: "L'OWASP publie l'édition 2026 de son Top 10 des risques pour les applications utilisant des LLM, construite à partir de milliers d'incidents réels, et accueille un standard de contrôle des agents (Agent Control Standard).",
        tags: ['OWASP', 'Top 10', 'Agents'],
    },
    {
        title: 'How we detect frontier model misalignment',
        source: 'OpenAI News',
        date: 'Octobre 2026',
        url: 'https://openai.com/index/how-we-detect-frontier-model-misalignment',
        axe: 3,
        summary: "OpenAI décrit une surveillance en plusieurs couches pour repérer les comportements non autorisés des agents, afin que des humains puissent intervenir avant qu'un incident ne s'aggrave.",
        tags: ['Agents', 'Surveillance', 'Intervention humaine'],
    },
];

// ---------- Page À propos ----------
export const formations = [
    {
        titre: 'BTS SIO option SLAM',
        lieu: 'EPSI, Arras',
        date: '2025 - 2027',
        texte: 'Solutions Logicielles et Applications Métiers : développement web et logiciel.',
        couleur: 'bg-brand',
    },
    {
        titre: 'Baccalauréat Général',
        lieu: "Institut LKM, Abidjan (Côte d'Ivoire)",
        date: '2024 - 2025',
        texte: 'Spécialités : Mathématiques, Physique-Chimie, SVT.',
        couleur: 'bg-amber-400',
    },
];

export const experiences = [
    {
        titre: 'Fleteo',
        role: 'Stage développeur web',
        date: 'Avr. - Mai 2026',
        points: [
            'Analyse des besoins et rédaction du cahier des charges',
            'Conception de la base de données MySQL',
            'Développement back-end en PHP 8',
            'Intégration front-end avec Tailwind CSS et JavaScript',
            'Versionnement avec Git / GitHub',
        ],
        couleur: 'bg-brand',
    },
    {
        titre: 'GSF (Scarpartois)',
        role: 'Agent de nettoyage / propreté industrielle',
        date: 'Juin - Sept. 2026',
        points: [
            'Nettoyage et entretien des locaux professionnels',
            "Respect des protocoles d'hygiène et de sécurité",
            'Gestion autonome du matériel',
        ],
        couleur: 'bg-lime-400',
    },
    {
        titre: 'HH Café',
        role: 'Serveur',
        date: 'Juin - Août 2025',
        points: [
            'Accueil et prise en charge de la clientèle',
            'Service en salle, prise de commandes',
            'Travail en équipe à rythme soutenu',
        ],
        couleur: 'bg-amber-400',
    },
    {
        titre: 'Magasin de vêtements',
        role: 'Vendeur',
        date: 'Oct. - Déc. 2024',
        points: ['Gestion et réassort des stocks', 'Mise en rayon des produits', 'Respect des consignes du magasin'],
        couleur: 'bg-base-content/30',
    },
];

export const projetsScolaires = [
    {
        titre: 'Site Boîte à Livrables',
        role: 'Projet scolaire',
        date: '2025 - 2026',
        points: ['Développement front-office et back-office en PHP', 'Gestion des tâches avec Trello', 'Travail en équipe'],
        couleur: 'bg-sky-400',
    },
    {
        titre: "Administration d'une infrastructure réseau",
        role: 'Projet scolaire',
        date: '2025',
        points: [
            "Installation d'une infrastructure (Ubuntu, Debian, Windows)",
            'Configuration réseau (IP, DHCP, DNS)',
            "Proposition d'une architecture fiable et sécurisée",
        ],
        couleur: 'bg-violet-400',
    },
];

// Chaque techno : nom, sous-titre, couleur de la tuile de l'icône
export const stack = [
    { nom: 'PHP', sous: 'Back-end', teinte: 'bg-indigo-50' },
    { nom: 'JavaScript', sous: 'Interactivité', teinte: 'bg-yellow-50' },
    { nom: 'HTML', sous: 'Structure des pages', teinte: 'bg-orange-50' },
    { nom: 'CSS', sous: 'Mise en forme', teinte: 'bg-sky-50' },
    { nom: 'Tailwind CSS', sous: 'Framework CSS', teinte: 'bg-cyan-50' },
    { nom: 'SQL (MySQL)', sous: 'Bases de données', teinte: 'bg-blue-50' },
    { nom: 'Git', sous: 'Versionnement', teinte: 'bg-red-50' },
    { nom: 'GitHub', sous: 'Dépôts & collaboration', teinte: 'bg-slate-100' },
    { nom: 'Linux', sous: 'Système', teinte: 'bg-amber-50' },
    { nom: 'Windows', sous: 'Système', teinte: 'bg-sky-50' },
    { nom: 'VMware', sous: 'Virtualisation', teinte: 'bg-slate-100' },
    { nom: 'IP / DHCP / DNS', sous: 'Réseau', teinte: 'bg-emerald-50' },
    { nom: 'Trello', sous: 'Gestion de projet', teinte: 'bg-blue-50' },
    { nom: 'Figma', sous: 'Maquettes', teinte: 'bg-pink-50' },
];

export const softSkills = ['Travail en équipe', 'Organisation', 'Adaptabilité', 'Rigueur', 'Autonomie', 'Respect des consignes']
    .map((nom) => ({ nom }));
