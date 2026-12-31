/* ============================================================
   Caric'Art — configuration du site
   Modifie les valeurs ci-dessous, tout le site s'adapte.
   ============================================================ */

const SITE_CONFIG = {
  // --- Commandes ---
  // true  = les commandes sont ouvertes (bandeau jaune)
  // false = les commandes sont fermées (bandeau noir)
  commandesOuvertes: false,

  // Texte affiché quand les commandes sont ouvertes / fermées
  texteOuvert: "Les demandes de caricature sont étudiées selon les disponibilités.",
  texteFerme: "Les commandes sont closes pour cette nouvelle année. <a href=\"rejoindre-caricart.html\">Cliquez ici pour découvrir quand de nouvelles commandes seront possibles →</a>",

  // --- Contact ---
  email: "marc.williame@hotmail.com",
  ville: "Belgique",

  // --- Réseaux sociaux (laisse "" pour masquer) ---
  instagram: "https://instagram.com/marcwllm",
  facebook: "",
  tiktok: "",
  youtube: "",

  // --- Vidéos (Instagram + fichiers locaux) ---
  // Pour chaque section, colle les liens complets de tes reels/posts
  // Instagram ("https://www.instagram.com/reel/CXXXXXXXXXX/")
  // et/ou les vidéos locales placées dans assets/videos/.
  videos: {
    personnalites: { instagram: [], local: [
      { file: "assets/videos/video-personnalites.mp4", title: "Une personnalité sous le crayon" }] },
    earthsworld:   { instagram: [], local: [
      { file: "assets/videos/video-earthsworld.mp4", title: "Un dessin Earthsworld — du trait à l'encre" }] },
    expositions:   { instagram: [], local: [
      { file: "assets/videos/video-exposition.mp4", title: "La première exposition Caric'Art — retour en images" }] },
    croquis:       { instagram: [], local: [
      { file: "assets/videos/video-personnalites.mp4", title: "De l'esquisse à la caricature" }] },
    commandes:     { instagram: [], local: [
      { file: "assets/videos/video-commande.mp4", title: "Une commande, du premier trait à l'œuvre finale" }] },
  },

  // --- Boutique ---
  // Date indicative d'ouverture de la boutique (affichée sur la page)
  boutiqueOuverture: "Ouverture prochaine",
};
