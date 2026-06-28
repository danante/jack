/**
 * Registre des médias du site.
 *
 * Stratégie temporaire : des placeholders SVG bien nommés vivent dans
 * `/public/images/...`. Quand les vraies photos arriveront, il suffira de
 * déposer les fichiers (ex. `.webp`) au même chemin et de mettre à jour
 * l'extension ici (ou dans les données). Aucune dépendance à Cloudinary.
 */
const base = '/images';

export const media = {
  hero: `${base}/hero/hero-baobabs.svg`,
  jackPortrait: `${base}/team/jack-portrait.svg`,
  fleet: `${base}/fleet/land-cruiser.svg`,
} as const;
