import React, { useState } from 'react';
import { Rss, Search, Layers, Gauge, KeyRound, ExternalLink, Bell, Users, PenLine } from 'lucide-react';
import { useContenu } from '../hooks/useContenu';
import { veilleArticles as articlesDefaut } from '../data/contenu';

// Couleurs des cartes d'articles, une ambiance par axe de veille
const AXE_STYLES = [
    { banner: 'from-teal-800 via-emerald-700 to-teal-500', badge: 'bg-amber-300 text-teal-900', card: 'bg-white', border: 'border-base-300' },
    { banner: 'from-amber-700 via-orange-600 to-rose-500', badge: 'bg-white text-orange-600', card: 'bg-orange-50/40', border: 'border-orange-200' },
    { banner: 'from-indigo-900 via-violet-700 to-fuchsia-500', badge: 'bg-white text-violet-700', card: 'bg-violet-50/40', border: 'border-violet-200' },
];

// Pastilles des mots-clés : fonds doux qui alternent
const TAG_COLORS = [
    'bg-rose-100/70 text-rose-800',
    'bg-emerald-100/70 text-emerald-800',
    'bg-amber-100/80 text-amber-900',
    'bg-sky-100/70 text-sky-800',
    'bg-violet-100/70 text-violet-800',
];

const Veille = () => {
    const methodologie = [
        {
            name: 'Flux RSS et agrégateur',
            icon: <Rss className="w-5 h-5" />,
            desc: 'Feedly centralise mes sources (OpenAI, Hugging Face, Replicate, Simon Willison, Redis, Cloudflare, OWASP, Embrace The Red), rangées dans trois dossiers, un par axe.',
        },
        {
            name: 'Alertes automatiques',
            icon: <Bell className="w-5 h-5" />,
            desc: "Google Alerts me prévient des nouvelles publications sur mes mots-clés : API d'IA générative, clés API, cache, rate limiting.",
        },
        {
            name: 'Veille communautaire',
            icon: <Users className="w-5 h-5" />,
            desc: "Dev.to, Medium et GitHub Trending pour les retours d'expérience de développeurs et les nouvelles bibliothèques.",
        },
        {
            name: 'Synthèse personnelle',
            icon: <PenLine className="w-5 h-5" />,
            desc: 'Je range les articles retenus dans trois tableaux Feedly, puis je croise les informations pour rédiger cette synthèse.',
        },
    ];

    const definitions = [
        { terme: 'IA générative', def: "Modèle capable de produire du texte, du code ou des images à partir d'une consigne. Les grands modèles de langage (LLM) en font partie." },
        { terme: 'API', def: "Interface qui permet à une application d'utiliser un service externe. Ici, l'application envoie une requête au fournisseur du modèle et reçoit sa réponse." },
        { terme: 'Token', def: "Morceau de mot utilisé pour mesurer la taille d'une requête et d'une réponse. C'est l'unité de facturation des API d'IA." },
        { terme: 'Pattern Adapter', def: "Couche de code qui cache les différences entre fournisseurs derrière une interface unique, pour pouvoir en changer sans réécrire l'application." },
        { terme: 'Rate limiting', def: 'Limitation du nombre de requêtes sur une période donnée, par exemple avec un algorithme Token Bucket ou Leaky Bucket.' },
        { terme: 'Cache', def: "Stockage temporaire d'une réponse déjà calculée (souvent dans Redis) pour la resservir sans rappeler le modèle." },
        { terme: 'Streaming (SSE / WebSockets)', def: "Envoi de la réponse au fur et à mesure qu'elle est générée, pour que l'utilisateur n'attende pas la fin." },
        { terme: "Proxy / passerelle d'IA", def: 'Serveur intermédiaire par lequel passent tous les appels au modèle. Il garde les clés des fournisseurs et applique les règles (quotas, journalisation).' },
        { terme: 'Clé API', def: "Secret qui identifie l'application auprès du fournisseur et sert à la facturation. Elle ne doit jamais se trouver dans le code envoyé au navigateur ou au mobile." },
        { terme: 'Injection de prompt', def: 'Attaque qui glisse des instructions dans les données lues par le modèle pour détourner son comportement.' },
        { terme: 'Agent', def: 'Programme qui laisse le modèle enchaîner plusieurs actions (appeler des outils, lire des fichiers) pour atteindre un objectif.' },
        { terme: 'Cache sémantique', def: "Cache qui reconnaît une question proche d'une question déjà posée (grâce aux embeddings) et ressert la réponse enregistrée, sans rappeler le modèle." },
        { terme: 'Sandbox', def: "Environnement isolé dans lequel on exécute du code non fiable, pour qu'une erreur ou une attaque ne puisse pas toucher le reste de la machine." },
    ];

    const axes = [
        {
            title: 'Architecture & Intégration',
            heading: "I. Architecture et intégration : isoler le fournisseur d'IA",
            icon: <Layers className="w-5 h-5" />,
            texte: [
                "Appeler directement l'API d'un fournisseur depuis chaque écran de l'application est la solution la plus rapide, mais aussi la plus fragile : le jour où le modèle change, où les tarifs augmentent ou où le service tombe, tout le code est à reprendre. La première bonne pratique est donc de placer une couche d'abstraction entre l'application et le fournisseur. Avec un pattern Adapter ou Repository, le reste du code appelle une interface interne unique, et seul l'adaptateur connaît les détails de chaque API. Le paquet publié par Redis pour l'AI SDK de Vercel illustre cette idée : la mémoire de l'agent s'ajoute en enveloppant le modèle côté serveur, sans toucher au reste de l'agent. L'outil LLM de Simon Willison suit la même logique : depuis sa version 0.37 (novembre 2026), une seule interface dialogue avec de nombreux fournisseurs, et une commande suffit pour en ajouter un nouveau dès qu'il est compatible avec l'API d'OpenAI.",
                "La seconde règle est de ne jamais faire confiance à ce qui entre ni à ce qui sort. Les entrées de l'utilisateur doivent être contrôlées avant d'être envoyées au modèle, et les réponses du modèle doivent être validées avant d'être utilisées, car un modèle peut renvoyer un format inattendu. Les sorties structurées facilitent ce contrôle : l'API Gemini Decisions, par exemple, répond à des questions oui/non par un JSON contenant une probabilité, bien plus simple à vérifier qu'un texte libre.",
                "Enfin, l'intégration gagne à être progressive. On commence par un cas d'usage limité, on mesure la qualité avec des évaluations, puis on élargit. Le retour d'expérience de JioStar, qui sert 500 millions d'utilisateurs, insiste sur ces évaluations et sur les garde-fous mis en place avant la mise en production. Le routage par complexité prolonge cette logique : les demandes simples vont vers un petit modèle rapide, les demandes difficiles vers un modèle plus puissant.",
            ],
            sousTitres: [
                { titre: "Une couche d'abstraction" },
                { titre: 'Valider les entrées et les sorties' },
                { titre: 'Une intégration progressive' },
            ],
            points: [
                "Couche d'abstraction (Pattern Adapter / Repository)",
                'Validation stricte des entrées et sorties',
                'Approche progressive et routage par complexité',
            ],
        },
        {
            title: 'Performance & Optimisation',
            heading: 'II. Performance et optimisation : maîtriser les coûts et la latence',
            icon: <Gauge className="w-5 h-5" />,
            texte: [
                "Une API d'IA générative est facturée au token et répond lentement par rapport à une API classique. Sans contrôle, quelques utilisateurs très actifs, ou un simple bug, peuvent faire exploser la facture. Le rate limiting protège à la fois le budget et le service : un algorithme Token Bucket autorise de courtes rafales tout en plafonnant le débit moyen, alors qu'un Leaky Bucket lisse les requêtes à un rythme constant. Le choix du modèle compte tout autant : le guide de Replicate sur les trois modèles MiniMax H3 montre qu'une même famille propose plusieurs compromis entre vitesse, qualité et prix, et DevRev explique comment il arbitre entre raisonnement, rapidité et coût pour son service client.",
                "Le cache est le deuxième levier. Mettre en cache dans Redis les réponses à des prompts identiques, ou les embeddings déjà calculés, évite de payer deux fois le même calcul et rend la réponse presque immédiate. Mais un cache mal cloisonné devient un risque : Cloudflare a décrit en octobre 2026 un incident où le cache d'inférence d'un modèle a fait apparaître, dans 155 réponses, des données venant des requêtes d'autres clients. Un cache doit donc toujours être séparé par utilisateur ou par client. Les fournisseurs poussent eux-mêmes vers le cache : avec GPT-6.2 Astra (novembre 2026), les tokens d'entrée déjà en cache passent de 1 $ à 0,40 $ le million, un vrai gain pour les sessions d'agents qui renvoient sans cesse le même contexte. Redis distingue deux niveaux complémentaires : le cache de prompt, qui réutilise chez le fournisseur le début identique d'une requête, et le cache sémantique, qui ressert une réponse déjà donnée à une question formulée autrement.",
                "Reste la latence perçue. Comme une réponse peut mettre plusieurs secondes à être générée, on l'envoie au fur et à mesure avec du streaming (Server-Sent Events ou WebSockets) : l'utilisateur voit le texte apparaître au lieu de fixer un écran figé. Les traitements longs, eux, passent par une file d'attente asynchrone pour ne pas bloquer l'application. Redis conseille de combiner streaming et cache : on streame la réponse quand elle n'est pas en cache, on la renvoie d'un bloc quand elle l'est, et on mesure le délai avant le premier token (TTFT) et le temps par token (TPOT).",
            ],
            sousTitres: [
                { titre: 'Limiter les requêtes et choisir le modèle' },
                { titre: "Le cache, premier levier d'économie" },
                { titre: 'Réduire la latence perçue' },
            ],
            points: [
                'Rate Limiting dynamique (Token / Leaky Bucket)',
                'Caching agressif sur Redis (Prompts / Embeddings)',
                'Double cache : cache de prompt + cache sémantique',
                'Traitement asynchrone & Streaming (WebSockets / SSE)',
            ],
        },
        {
            title: 'Sécurité & Gestion des clés',
            heading: "III. Sécurité et gestion des clés : protéger l'accès au modèle",
            icon: <KeyRound className="w-5 h-5" />,
            texte: [
                "Première règle : une clé API ne doit jamais se trouver dans le code d'une application web ou mobile, car tout ce qui est envoyé au client peut être lu. Les appels passent par un proxy côté serveur, qui garde la clé du fournisseur et ne distribue aux applications que des accès limités. Cette centralisation a un revers : la passerelle devient une cible de choix. L'article « LLM Heist » montre qu'un attaquant qui prend le contrôle d'une passerelle comme LiteLLM peut voler les clés des fournisseurs, intercepter les conversations et même injecter des appels d'outils dans les réponses. La passerelle doit donc être tenue à jour, surveillée et protégée comme un composant critique.",
                "Les clés elles-mêmes doivent être cloisonnées et renouvelées : une clé par environnement et par application, des droits et des plafonds de dépense réduits au strict nécessaire, et une rotation régulière pour qu'une clé volée ne reste pas utilisable longtemps. Le danger ne vient pas que des attaquants : en novembre 2026, l'outil LLM a corrigé deux cas où la clé OpenAI configurée pouvait partir par erreur vers un autre fournisseur compatible. Chaque clé doit donc être rattachée explicitement à un seul fournisseur.",
                "Enfin, les agents ajoutent un risque nouveau. Un modèle qui peut exécuter des actions peut être détourné par une injection de prompt cachée dans une page web ou un document. L'édition 2026 du Top 10 de l'OWASP pour les applications utilisant des LLM, construite à partir de milliers d'incidents réels, sert de référence pour ces risques. La réponse repose sur plusieurs couches : limiter les outils accessibles à l'agent, surveiller son comportement, comme le décrit OpenAI, et exiger une approbation humaine avant toute action sensible. Pour les agents qui exécutent du code, Simon Willison propose en novembre 2026 des « sandboxes externes » : le code tourne dans une machine isolée, un proxy limite les sites joignables, et un mécanisme de remplacement des identifiants permet d'appeler des API sans jamais confier le secret à l'agent.",
            ],
            sousTitres: [
                { titre: 'Garder les clés côté serveur' },
                { titre: 'Cloisonner et renouveler les clés' },
                { titre: 'Encadrer les agents' },
            ],
            points: [
                'Proxy / Broker côté serveur (jamais de clés sur le client)',
                'Cloisonnement et rotation stricte des clés API',
                'Sécurisation des workflows agentiques & Approbation humaine',
                "Exécution du code des agents dans une sandbox isolée",
            ],
        },
    ];

    // Articles en ligne (sélection) Feedly, classés par axe de veille (1, 2 ou 3).
    const articles = useContenu('veille-articles', articlesDefaut);

    // Recherche dans les synthèses (titre, source, résumé, mots-clés)
    const [query, setQuery] = useState('');

    const normalize = (text) => text.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
    const search = normalize(query.trim());
    const visibleArticles = articles.filter((art) =>
        normalize([art.title, art.source, art.summary, axes[art.axe - 1].title, ...art.tags].join(' ')).includes(search)
    );

    // Styles de lecture : titres simples, texte aéré
    const sectionClass = 'mt-14 scroll-mt-28';
    const h2 = 'font-display font-bold text-2xl md:text-3xl text-slate-800 mb-5';
    const h3 = 'font-bold text-lg text-slate-800 mt-6 mb-2';
    const paragraph = 'text-[17px] text-base-content/80 leading-[1.8] mb-5';
    const strong = 'font-semibold text-slate-800';

    const sommaire = [
        { id: 'introduction', label: 'Introduction' },
        { id: 'axe-1', label: 'I. Architecture et intégration' },
        { id: 'axe-2', label: 'II. Performance et optimisation' },
        { id: 'axe-3', label: 'III. Sécurité et gestion des clés' },
        { id: 'avantages-limites', label: 'IV. Avantages et limites' },
        { id: 'conclusion', label: 'Conclusion' },
        { id: 'methodologie', label: 'Méthodologie' },
        { id: 'definitions', label: 'Définitions' },
        { id: 'articles', label: 'Articles en ligne' },
    ];

    return (
        <div className="page-card">
            {/* En-tête centré */}
            <header className="max-w-3xl mx-auto text-center mb-12">
                <h1 className="page-title">Veille technologique</h1>
                <p className="mt-4 text-lg md:text-xl text-base-content/70">
                    Intégration et gestion technique des API d'IA générative dans les applications Web et Mobiles
                </p>
                <p className="mt-2 text-sm text-base-content/50">Dernière mise à jour : 6 décembre 2026</p>
            </header>

            {/* Colonne de lecture : largeur limitée pour des lignes faciles à suivre */}
            <div className="max-w-3xl mx-auto">
                {/* Problématique */}
                <div className="rounded-2xl border-l-4 border-brand bg-brand-soft/50 p-5 md:p-6">
                    <p className={paragraph}>
                        <strong className="text-slate-800">Problématique :</strong> comment concevoir une architecture
                        logicielle robuste, sécurisée et performante pour intégrer des API d'IA générative dans des
                        applications métiers, tout en maîtrisant les coûts, la latence et les risques de sécurité ?
                    </p>
                </div>

                {/* Sommaire : pour aller directement à une partie */}
                <nav aria-label="Sommaire" className="mt-8 rounded-2xl border border-base-300 bg-white p-5 md:p-6">
                    <p className="font-bold text-slate-800 mb-3">Sommaire</p>
                    <ol className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1.5 text-[15px]">
                        {sommaire.map((item) => (
                            <li key={item.id}>
                                <a href={`#${item.id}`} className="text-base-content/70 hover:text-brand hover:underline">
                                    {item.label}
                                </a>
                            </li>
                        ))}
                    </ol>
                </nav>

                <section id="introduction" className={sectionClass}>
                    <h2 className={h2}>Introduction</h2>
                    <p className={paragraph}>
                        En quelques années, l'IA générative est passée du statut de démonstration à celui de{' '}
                        <strong className={strong}>brique logicielle</strong>. Résumer un document, répondre à un
                        client, rechercher dans une base de plans techniques : ces fonctions s'ajoutent aujourd'hui à
                        une application web ou mobile par un appel à l'API d'un fournisseur de modèles.
                    </p>
                    <p className={paragraph}>
                        Cette facilité est trompeuse. Une API d'IA ne se comporte pas comme une API classique : elle
                        est <strong className={strong}>facturée à l'usage</strong>, elle{' '}
                        <strong className={strong}>répond lentement</strong>, sa réponse n'est jamais garantie à
                        l'identique, et elle ouvre de <strong className={strong}>nouvelles failles de sécurité</strong>.
                        Le travail du développeur ne consiste donc plus seulement à appeler le modèle, mais à
                        construire autour de lui une architecture qui tient en production.
                    </p>
                    <p className={paragraph}>
                        Ma veille suit trois axes, qui structurent cette synthèse : l'architecture et l'intégration,
                        la performance et l'optimisation, puis la sécurité et la gestion des clés.
                    </p>
                </section>

                {axes.map((axe, n) => (
                    <section key={axe.title} id={`axe-${n + 1}`} className={sectionClass}>
                        <h2 className={h2}>{axe.heading}</h2>
                        {axe.texte.map((texte, i) => (
                            <div key={axe.sousTitres[i].titre}>
                                <h3 className={h3}>{axe.sousTitres[i].titre}</h3>
                                <p className={paragraph}>{texte}</p>
                            </div>
                        ))}
                        <div className="mt-2 rounded-2xl bg-base-200/60 p-5">
                            <p className="font-bold text-slate-800 mb-2">À retenir</p>
                            <ul className="space-y-1.5">
                                {axe.points.map((point) => (
                                    <li key={point} className="flex items-start gap-2.5 text-[15px] text-base-content/80">
                                        <span className="mt-2 w-1.5 h-1.5 rounded-full bg-brand shrink-0" />
                                        <span>{point}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </section>
                ))}

                <section id="avantages-limites" className={sectionClass}>
                    <h2 className={h2}>IV. Avantages et limites</h2>
                    <p className={paragraph}>
                        <strong className={strong}>Avantages :</strong> des fonctions avancées accessibles sans
                        entraîner de modèle, une mise en œuvre rapide, la possibilité de changer de fournisseur grâce
                        à la couche d'abstraction, et des coûts qui restent prévisibles quand le cache, le rate
                        limiting et le choix du modèle sont bien réglés.
                    </p>
                    <p className={paragraph}>
                        <strong className={strong}>Limites :</strong> une architecture plus complexe à construire et
                        à maintenir, une dépendance à des fournisseurs externes, des réponses qui peuvent être fausses
                        ou varier d'un appel à l'autre, et une surface d'attaque élargie (clés, passerelle, injections
                        de prompt, agents).
                    </p>
                </section>

                <section id="conclusion" className={sectionClass}>
                    <h2 className={h2}>Conclusion</h2>
                    <p className={paragraph}>
                        Intégrer une API d'IA générative dans une application métier est donc moins une question de
                        modèle qu'une <strong className={strong}>question d'architecture</strong>. Une couche
                        d'abstraction et une validation stricte rendent l'application robuste ; le rate limiting, le
                        cache et le streaming la rendent performante et gardent les coûts sous contrôle ; un proxy
                        côté serveur, des clés cloisonnées et une approbation humaine la rendent sûre. Pour un
                        développeur full stack, ces pratiques deviennent des compétences à part entière, et je
                        continue à les suivre, car les modèles, les tarifs et les attaques évoluent d'un mois sur
                        l'autre.
                    </p>
                </section>

                {/* Méthodologie : une liste simple, une ligne par moyen */}
                <section id="methodologie" className={sectionClass}>
                    <h2 className={h2}>Méthodologie de collecte d'informations</h2>
                    <p className={paragraph}>Pour mener cette veille, je combine plusieurs moyens complémentaires :</p>
                    <ul className="rounded-2xl bg-base-200/60 p-3 md:p-4 space-y-2">
                        {methodologie.map((item) => (
                            <li key={item.name} className="flex gap-4 rounded-xl bg-white p-4">
                                <span className="w-10 h-10 shrink-0 rounded-lg bg-brand text-white flex items-center justify-center">
                                    {item.icon}
                                </span>
                                <div>
                                    <p className="font-bold text-slate-800">{item.name}</p>
                                    <p className="mt-0.5 text-[15px] text-base-content/70 leading-relaxed">{item.desc}</p>
                                </div>
                            </li>
                        ))}
                    </ul>
                </section>

                {/* Définitions : un terme en gras, sa définition dessous */}
                <section id="definitions" className={sectionClass}>
                    <h2 className={h2}>Définitions</h2>
                    <dl className="divide-y divide-base-300 border-y border-base-300">
                        {definitions.map((d) => (
                            <div key={d.terme} className="py-3.5 sm:grid sm:grid-cols-[12rem_1fr] sm:gap-6">
                                <dt className="font-bold text-slate-800">{d.terme}</dt>
                                <dd className="mt-1 sm:mt-0 text-[15px] text-base-content/70 leading-relaxed">{d.def}</dd>
                            </div>
                        ))}
                    </dl>
                </section>
            </div>

            {/* Articles en ligne */}
            <div id="articles" className="mt-16 scroll-mt-28">
                <h2 className={`${h2} text-center`}>Articles en ligne (sélection)</h2>

                <div className="flex flex-col sm:flex-row gap-3 mb-3">
                    <label className="input input-bordered rounded-full flex items-center gap-2 flex-1">
                        <Search className="w-4 h-4 text-base-content/50" />
                        <input
                            type="search"
                            className="grow"
                            placeholder="Rechercher un article, une source ou un mot-clé"
                            aria-label="Rechercher dans la veille"
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                        />
                    </label>
                </div>
                <p className="text-sm text-base-content/70 mb-6" aria-live="polite">
                    {visibleArticles.length} résultat{visibleArticles.length > 1 ? 's' : ''}
                </p>

                {visibleArticles.length === 0 && (
                    <p className="py-10 text-center text-base-content/60">
                        Aucun article ne correspond à votre recherche.
                    </p>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-6">
                    {visibleArticles.map((art) => {
                        const axe = axes[art.axe - 1];
                        const style = AXE_STYLES[art.axe - 1];
                        return (
                            <article
                                key={art.title}
                                className={`group flex flex-col overflow-hidden rounded-3xl border ${style.border} ${style.card} shadow-[0_8px_30px_rgba(16,24,40,0.06)] hover:shadow-[0_16px_40px_rgba(16,24,40,0.12)] hover:-translate-y-1 transition-all duration-300`}
                            >
                                {/* Visuel du haut : couleur de l'axe, quadrillage, icône et source */}
                                <div className={`relative h-40 overflow-hidden bg-gradient-to-br ${style.banner}`}>
                                    <div
                                        className="absolute inset-0"
                                        style={{
                                            backgroundImage: 'linear-gradient(rgb(255 255 255 / 0.08) 1px, transparent 1px), linear-gradient(90deg, rgb(255 255 255 / 0.08) 1px, transparent 1px)',
                                            backgroundSize: '22px 22px',
                                        }}
                                    />
                                    <div className="absolute inset-4 rounded-2xl border border-white/15 bg-white/10 backdrop-blur-[2px] p-4 flex flex-col justify-between">
                                        <div className="flex items-center justify-between gap-3">
                                            <span className="text-[11px] font-bold uppercase tracking-widest text-white/80">
                                                Axe {art.axe}
                                            </span>
                                            <span className={`w-12 h-12 rounded-full ${style.badge} flex items-center justify-center shadow-lg [&>svg]:w-6 [&>svg]:h-6`}>
                                                {axe.icon}
                                            </span>
                                        </div>
                                        <div>
                                            <p className="font-display font-bold text-white text-lg leading-tight line-clamp-1">{art.source}</p>
                                            <p className="text-xs text-white/70">{art.date}</p>
                                        </div>
                                    </div>
                                </div>

                                <div className="flex flex-col flex-1 p-6 md:p-7">
                                    <h4 className="font-display font-bold text-xl text-slate-800 leading-snug">{art.title}</h4>
                                    <p className="mt-3 text-[15px] text-base-content/60 leading-relaxed">{art.summary}</p>

                                    {/* Mots-clés : pastilles douces en majuscules */}
                                    <div className="flex flex-wrap gap-2 mt-5">
                                        {art.tags.map((tag, i) => (
                                            <span
                                                key={tag}
                                                className={`rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider ${TAG_COLORS[(art.axe + i) % TAG_COLORS.length]}`}
                                            >
                                                {tag}
                                            </span>
                                        ))}
                                    </div>

                                    <div className="flex flex-wrap gap-3 mt-auto pt-6">
                                        <a
                                            href={art.url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center gap-2 h-11 px-5 rounded-full bg-brand text-white text-sm font-bold hover:bg-brand-dark transition-colors"
                                        >
                                            Lire l'article
                                        </a>
                                        <a
                                            href={new URL(art.url).origin}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center gap-2 h-11 px-5 rounded-full border-2 border-brand text-brand text-sm font-bold hover:bg-brand hover:text-white transition-colors"
                                        >
                                            <ExternalLink className="w-3.5 h-3.5" /> Source
                                        </a>
                                    </div>
                                </div>
                            </article>
                        );
                    })}
                </div>
            </div>
        </div>
    );
};

export default Veille;
