/**
 * Normalise une chaîne de texte pour la recherche et l'indexation :
 * - Passage en minuscules
 * - Décomposition NFD et suppression des signes diacritiques (accents)
 * - Remplacement des caractères de ponctuation superflus par des espaces simples
 * - Suppression des espaces multiples et rognage
 *
 * @param text Texte d'entrée brut
 * @returns Texte normalisé insensible aux accents et à la casse
 */
export function normalizeText(text: string): string {
  if (!text) return '';
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/œ/g, 'oe')
    .replace(/æ/g, 'ae')
    .replace(/['’]/g, ' ')
    .replace(/[^a-z0-9\s/]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}
