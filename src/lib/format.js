// Fonctions d'affichage des dates (pages projets)

// "2025-10-08" -> "8 octobre 2025"
export const formatDate = (d) =>
    new Date(`${d}T00:00:00`).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });

// "Du 8 octobre 2025 au 12 décembre 2025", ou une seule date, ou null
export const formatPeriode = (project) => {
    const { start_date: debut, end_date: fin } = project;
    if (debut && fin) return `Du ${formatDate(debut)} au ${formatDate(fin)}`;
    if (debut || fin) return formatDate(debut || fin);
    return null;
};
