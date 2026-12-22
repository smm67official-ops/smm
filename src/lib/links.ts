/**
 * Nettoyage du lien cible d'une commande.
 *
 * Un collage sur mobile emporte parfois plus que le lien : le texte de la
 * page suit (« https://instagram.com/x الكمية (100 – 10 000 000) … »).
 * SMMGen refuse alors la commande (« Bad link »). On garde la première
 * adresse http(s) trouvée ; sans adresse, la saisie est rendue telle
 * quelle (certains services acceptent un nom d'utilisateur).
 *
 * Isomorphe : utilisé par le formulaire et par la route de commande.
 */
export function cleanLink(input: string): string {
  const text = (input ?? '').trim();
  const match = text.match(/https?:\/\/[^\s<>"']+/i);
  return match ? match[0] : text;
}
