/* ============================================================
   Caric'Art — catalogue des œuvres de Marc Williame
   - file     : chemin vers l'image
   - title    : titre de l'œuvre
   - series   : "earthsworld" | "celebrite" | "portraits" | "croquis"
   - also     : sections supplémentaires où l'œuvre apparaît
   - category : thème éditorial (acteurs, musique, ecrivains, sport, divers)
   - forSale  : true si l'œuvre est à vendre
   ============================================================ */

const WORKS = [
  /* ---------- Célébrités (dessins finis) ---------- */
  { file: "images/works/real/audrey-hepburn.jpeg", title: "Audrey Hepburn", series: "celebrite", category: "acteurs", desc: "Caricature d'Audrey Hepburn, icône du cinéma.", forSale: false },
  { file: "images/works/real/george-lucas.jpeg", title: "George Lucas", series: "celebrite", category: "acteurs", desc: "Caricature de George Lucas, créateur de Star Wars.", forSale: false },
  { file: "images/works/real/steven-spielberg.jpeg", title: "Steven Spielberg", series: "celebrite", category: "acteurs", desc: "Caricature de Steven Spielberg.", forSale: false },
  { file: "images/works/real/tim-burton.jpeg", title: "Tim Burton", series: "celebrite", category: "acteurs", desc: "Caricature de Tim Burton.", forSale: false },
  { file: "images/works/real/picasso.jpeg", title: "Pablo Picasso", series: "celebrite", category: "ecrivains", desc: "Caricature de Pablo Picasso.", forSale: false },

  /* ---------- Earthsworld — la série (dessins finis) ---------- */
  { file: "images/works/real/earthsworld-6.jpeg", title: "L'aventurier", series: "earthsworld", category: "divers", desc: "Caricature de la série Earthsworld.", forSale: false },
  { file: "images/works/real/earthsworld-7.jpeg", title: "L'érudit", series: "earthsworld", category: "divers", desc: "Caricature de la série Earthsworld.", forSale: false },
  { file: "images/works/real/earthsworld-8.jpeg", title: "Portrait Earthsworld", series: "earthsworld", category: "divers", desc: "Caricature de la série Earthsworld.", forSale: false },
  { file: "images/works/real/earthsworld-9.jpeg", title: "La diva aux grandes lunettes", series: "earthsworld", category: "musique", desc: "Caricature de la série Earthsworld.", forSale: false },
  { file: "images/works/real/earthsworld-10.jpeg", title: "Le savant décoiffé", series: "earthsworld", category: "divers", desc: "Caricature de la série Earthsworld.", forSale: false },
  { file: "images/works/real/earthsworld-11.jpeg", title: "La mauvaise foi", series: "earthsworld", category: "divers", desc: "Caricature de la série Earthsworld.", forSale: false },
  { file: "images/works/real/earthsworld-12.jpeg", title: "Le rocker aux lunettes", series: "earthsworld", category: "musique", desc: "Caricature de la série Earthsworld.", forSale: false },
  { file: "images/works/real/earthsworld-13.jpeg", title: "L'homme au chapeau de paille", series: "earthsworld", category: "divers", desc: "Caricature de la série Earthsworld.", forSale: false },
  { file: "images/works/real/earthsworld-15.jpeg", title: "Le chapelier", series: "earthsworld", category: "divers", desc: "Caricature de la série Earthsworld.", forSale: false },
  { file: "images/works/real/earthsworld-16.jpeg", title: "Profil noir et blanc", series: "earthsworld", category: "divers", desc: "Caricature de la série Earthsworld.", forSale: false },
  { file: "images/works/real/earthsworld-17.jpeg", title: "La dame à moustache", series: "earthsworld", category: "divers", desc: "Caricature de la série Earthsworld.", forSale: false },
  { file: "images/works/real/earthsworld-18.jpeg", title: "L'homme au cache-oreilles", series: "earthsworld", category: "divers", desc: "Caricature de la série Earthsworld.", forSale: false },
  { file: "images/works/real/earthsworld-19.jpeg", title: "Le serveur", series: "earthsworld", category: "divers", desc: "Caricature de la série Earthsworld.", forSale: false },

  /* ---------- Portraits & commandes ---------- */
  { file: "images/works/real/commande-1.jpeg", wide: true, title: "Commande n°1", series: "portraits", category: "portraits", desc: "Caricature personnalisée sur commande.", forSale: false },
  { file: "images/works/real/commande-2.jpeg", title: "Commande n°2", series: "portraits", category: "portraits", desc: "Caricature personnalisée sur commande.", forSale: false },
  { file: "images/works/real/commande-3.jpeg", title: "Commande n°3", series: "portraits", category: "portraits", desc: "Caricature personnalisée sur commande.", forSale: false },
  { file: "images/works/real/commande-4.jpeg", title: "Commande n°4", series: "portraits", category: "portraits", desc: "Caricature personnalisée sur commande.", forSale: false },
  { file: "images/works/real/commande-5.jpeg", title: "Commande n°5", series: "portraits", category: "portraits", desc: "Caricature personnalisée sur commande.", forSale: false },
  { file: "images/works/real/commande-6.jpeg", title: "Commande n°6", series: "portraits", category: "portraits", desc: "Caricature personnalisée sur commande.", forSale: false },
  { file: "images/works/real/commande-7.jpeg", title: "Commande n°7", series: "portraits", category: "portraits", desc: "Caricature personnalisée sur commande.", forSale: false },
  { file: "images/works/real/commande-8.jpeg", title: "Commande n°8", series: "portraits", category: "sport", desc: "Caricature personnalisée sur commande.", forSale: false },
  { file: "images/works/real/commande-9.jpeg", title: "Commande n°9", series: "portraits", category: "sport", desc: "Caricature personnalisée sur commande.", forSale: false },
  { file: "images/works/real/commande-10.jpeg", title: "Commande n°10", series: "portraits", category: "portraits", desc: "Caricature personnalisée sur commande.", forSale: false },
  { file: "images/works/real/commande-11.jpeg", title: "Commande n°11", series: "portraits", category: "portraits", desc: "Caricature personnalisée sur commande.", forSale: false },
  { file: "images/works/real/commande-12.jpeg", wide: true, title: "Commande n°12", series: "portraits", category: "portraits", desc: "Caricature personnalisée sur commande.", forSale: false },
  { file: "images/works/real/commande-13.jpeg", title: "Commande n°13", series: "portraits", category: "portraits", desc: "Caricature personnalisée sur commande.", forSale: false },

  /* ---------- Croquis & études ---------- */
  { file: "images/works/real/croquis-beethoven.jpeg", title: "Ludwig van Beethoven", series: "croquis", category: "musique", desc: "Croquis de Beethoven.", forSale: false },
  { file: "images/works/real/croquis-clint-eastwood.jpeg", title: "Clint Eastwood", series: "croquis", category: "acteurs", desc: "Croquis de Clint Eastwood.", forSale: false },
  { file: "images/works/real/croquis-dali.jpeg", title: "Salvador Dalí", series: "croquis", category: "ecrivains", desc: "Croquis de Salvador Dalí.", forSale: false },
  { file: "images/works/real/croquis-elvis.jpeg", title: "Elvis Presley", series: "croquis", category: "musique", desc: "Croquis d'Elvis Presley.", forSale: false },
  { file: "images/works/real/croquis-louis-armstrong.jpeg", title: "Louis Armstrong", series: "croquis", category: "musique", desc: "Croquis de Louis Armstrong.", forSale: false },
  { file: "images/works/real/croquis-hans-zimmer.jpeg", title: "Hans Zimmer", series: "croquis", category: "musique", desc: "Croquis de Hans Zimmer.", forSale: false },
  { file: "images/works/real/croquis-hitchcock.jpeg", title: "Alfred Hitchcock", series: "croquis", category: "acteurs", desc: "Croquis d'Alfred Hitchcock.", forSale: false },
  { file: "images/works/real/croquis-kubrick.jpeg", title: "Stanley Kubrick", series: "croquis", category: "acteurs", desc: "Croquis de Stanley Kubrick.", forSale: false },
  { file: "images/works/real/croquis-sheldon.jpeg", title: "Sheldon Cooper", series: "croquis", category: "acteurs", desc: "Croquis de Sheldon Cooper (The Big Bang Theory).", forSale: false },
  { file: "images/works/real/croquis-chabal.jpeg", wide: true, title: "Sébastien Chabal", series: "croquis", category: "sport", desc: "Croquis de Sébastien Chabal.", forSale: false },
  { file: "images/works/real/croquis-bill-gates.jpeg", title: "Bill Gates", series: "croquis", category: "divers", desc: "Croquis de Bill Gates.", forSale: false },
  { file: "images/works/real/croquis-tolkien.jpeg", title: "J. R. R. Tolkien", series: "croquis", category: "ecrivains", desc: "Croquis de J. R. R. Tolkien.", forSale: false },
  { file: "images/works/real/croquis-last-of-us.jpeg", title: "The Last of Us", series: "croquis", category: "divers", desc: "Croquis inspiré de The Last of Us.", forSale: false },

  /* ---------- Croquis Earthsworld (visibles dans Croquis ET Earthsworld) ---------- */
  { file: "images/works/real/croquis-earthsworld.jpeg", wide: true, title: "Étude Earthsworld", series: "croquis", also: ["earthsworld"], category: "divers", desc: "Croquis préparatoire de la série Earthsworld.", forSale: false },
  { file: "images/works/real/croquis-earthsworld-1.jpeg", title: "Étude Earthsworld n°1", series: "croquis", also: ["earthsworld"], category: "divers", desc: "Croquis préparatoire de la série Earthsworld.", forSale: false },
  { file: "images/works/real/croquis-earthsworld-2.jpeg", title: "Étude Earthsworld n°2", series: "croquis", also: ["earthsworld"], category: "divers", desc: "Croquis préparatoire de la série Earthsworld.", forSale: false },
  { file: "images/works/real/croquis-earthsworld-3.jpeg", title: "Étude Earthsworld n°3", series: "croquis", also: ["earthsworld"], category: "divers", desc: "Croquis préparatoire de la série Earthsworld.", forSale: false },
  { file: "images/works/real/croquis-earthsworld-4.jpeg", title: "Étude Earthsworld n°4", series: "croquis", also: ["earthsworld"], category: "divers", desc: "Croquis préparatoire de la série Earthsworld.", forSale: false },
  { file: "images/works/real/croquis-earthsworld-5.jpeg", title: "Étude Earthsworld n°5", series: "croquis", also: ["earthsworld"], category: "divers", desc: "Croquis préparatoire de la série Earthsworld.", forSale: false },
  { file: "images/works/real/croquis-earthsworld-14.jpeg", title: "Étude — l'homme au chapeau de paille", series: "croquis", also: ["earthsworld"], category: "divers", desc: "Croquis préparatoire de la série Earthsworld.", forSale: false },
];

const SERIES = {
  earthsworld: "Earthsworld",
  celebrite: "Célébrités",
  portraits: "Caricatures personnalisées",
  croquis: "Croquis & études",
};

const CATEGORIES = {
  portraits: "Caricatures personnalisées",
  croquis: "Croquis & études",
  acteurs: "Acteurs & cinéma",
  musique: "Chanteurs & musiciens",
  ecrivains: "Écrivains & artistes",
  sport: "Sportifs",
  divers: "Personnalités",
};
