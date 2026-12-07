-- =====================================================================
-- Présentation du projet "Boîte Rick-idée" (projet n°4)
-- Supabase > SQL Editor > New query > coller > Run.
-- Contient aussi les colonnes de projets-page.sql (sans effet si elles existent déjà).
-- =====================================================================
alter table public.projects
    add column if not exists contexte    text,
    add column if not exists objectifs   text,
    add column if not exists realisation text,
    add column if not exists bilan       text;

-- $$ ... $$ : texte brut, pas besoin de doubler les apostrophes
update public.projects set
    contexte = $$Projet réalisé en équipe de 3 (Cyprien Lesaint, Théo Guffroy et moi) pendant le Workshop RickLab de 4 jours, en 2e année à l'EPSI. Le sujet : imaginer un objet que Rick Sanchez aurait pu créer lui-même.$$,

    objectifs = $$Concevoir un assistant vocal embarqué « façon Jarvis » mais sarcastique : il écoute une idée, la transcrit, génère un verdict avec la personnalité de Rick, puis le prononce. L'objet doit fonctionner seul au démarrage, dans un boîtier fabriqué par l'équipe.$$,

    realisation = $$• Modélisation 3D du boîtier sous Tinkercad (environ 3 h) et impression sur une Reality K2 Plus : deux versions, la première étant trop petite, la seconde (environ 14 × 12 cm, ouverture par le dessous) a été retenue.
• Câblage de l'électronique avec l'équipe : Raspberry Pi 4, micro, haut-parleur, batterie et bouton de module joystick sur le GPIO17.
• Aide au code Python du pipeline : bouton → enregistrement → Vosk (reconnaissance vocale en français) → API Gemini (réponse) → Piper (synthèse vocale) → haut-parleur.
• Tests et choix techniques : Ollama abandonné (non supporté par le Raspberry Pi), TinyLlama en local testé mais incapable de tenir la personnalité, d'où le choix de Gemini avec un générateur de réponses de secours sans réseau.
• Mise en service automatique au démarrage du Raspberry Pi avec un service systemd qui attend une connexion réseau.$$,

    bilan = $$L'objet fonctionne de bout en bout et a été présenté en fin de workshop. J'ai découvert la fabrication d'un objet connecté (modélisation et impression 3D, GPIO) et appris à remplacer une solution qui ne marche pas : clavier matriciel 4x4 peu fiable remplacé par un bouton, IA locale remplacée par une API avec secours. Pistes d'amélioration : une voix plus proche de celle de Rick, un boîtier plus soigné et des réponses plus variées.$$
where id = 4;
