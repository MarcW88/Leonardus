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
  texteFerme: "Les commandes personnalisées sont actuellement étudiées au cas par cas : contactez-nous pour présenter votre projet.",

  // --- Contact ---
  email: "contact@caricart.be",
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
    earthsworld: { instagram: [], local: [] },
    expositions: { instagram: ["https://www.instagram.com/marcwllm/reel/DIjjlfcMqKQ/"], local: [] },
    croquis:     { instagram: ["https://www.instagram.com/marcwllm/reel/C9IPSXLKFyD/",
                              "https://www.instagram.com/marcwllm/reel/C_VxikUMFHp/"],
                   local: [{ file: "assets/videos/timelapse-atelier.mp4", title: "Work in progress — de l'esquisse à la couleur" }] },
  },

  // --- Boutique ---
  // Date indicative d'ouverture de la boutique (affichée sur la page)
  boutiqueOuverture: "Ouverture prochaine",
};
