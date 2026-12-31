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
  { file: "../images/works/real/audrey-hepburn.webp", title: "Audrey Hepburn", series: "celebrite", category: "acteurs", desc: "Karikatuur van Audrey Hepburn, filmicoon.", forSale: false },
  { file: "../images/works/real/george-lucas.webp", title: "George Lucas", series: "celebrite", category: "acteurs", desc: "Karikatuur van George Lucas, bedenker van Star Wars.", forSale: false },
  { file: "../images/works/real/steven-spielberg.webp", title: "Steven Spielberg", series: "celebrite", category: "acteurs", desc: "Karikatuur van Steven Spielberg.", forSale: false },
  { file: "../images/works/real/tim-burton.webp", title: "Tim Burton", series: "celebrite", category: "acteurs", desc: "Karikatuur van Tim Burton.", forSale: false },
  { file: "../images/works/real/picasso.webp", title: "Pablo Picasso", series: "celebrite", category: "ecrivains", desc: "Karikatuur van Pablo Picasso.", forSale: false },

  /* ---------- Earthsworld — la série (dessins finis) ---------- */
  { file: "../images/works/real/earthsworld-6.webp", title: "De avonturier", series: "earthsworld", category: "divers", desc: "Karikatuur uit de Earthsworld-reeks.", forSale: false },
  { file: "../images/works/real/earthsworld-7.webp", title: "De erudiet", series: "earthsworld", category: "divers", desc: "Karikatuur uit de Earthsworld-reeks.", forSale: false },
  { file: "../images/works/real/earthsworld-8.webp", title: "Earthsworld-portret", series: "earthsworld", category: "divers", desc: "Karikatuur uit de Earthsworld-reeks.", forSale: false },
  { file: "../images/works/real/earthsworld-9.webp", title: "De diva met de grote bril", series: "earthsworld", category: "musique", desc: "Karikatuur uit de Earthsworld-reeks.", forSale: false },
  { file: "../images/works/real/earthsworld-10.webp", title: "De verstrooide geleerde", series: "earthsworld", category: "divers", desc: "Karikatuur uit de Earthsworld-reeks.", forSale: false },
  { file: "../images/works/real/earthsworld-11.webp", title: "Het slechte geloof", series: "earthsworld", category: "divers", desc: "Karikatuur uit de Earthsworld-reeks.", forSale: false },
  { file: "../images/works/real/earthsworld-12.webp", title: "De rocker met de bril", series: "earthsworld", category: "musique", desc: "Karikatuur uit de Earthsworld-reeks.", forSale: false },
  { file: "../images/works/real/earthsworld-13.webp", title: "De man met de strohoed", series: "earthsworld", category: "divers", desc: "Karikatuur uit de Earthsworld-reeks.", forSale: false },
  { file: "../images/works/real/earthsworld-15.webp", title: "De hoedenmaker", series: "earthsworld", category: "divers", desc: "Karikatuur uit de Earthsworld-reeks.", forSale: false },
  { file: "../images/works/real/earthsworld-16.webp", title: "Zwart-wit profiel", series: "earthsworld", category: "divers", desc: "Karikatuur uit de Earthsworld-reeks.", forSale: false },
  { file: "../images/works/real/earthsworld-17.webp", title: "De dame met de snor", series: "earthsworld", category: "divers", desc: "Karikatuur uit de Earthsworld-reeks.", forSale: false },
  { file: "../images/works/real/earthsworld-18.webp", title: "De man met de oorbeschermers", series: "earthsworld", category: "divers", desc: "Karikatuur uit de Earthsworld-reeks.", forSale: false },
  { file: "../images/works/real/earthsworld-19.webp", title: "De ober", series: "earthsworld", category: "divers", desc: "Karikatuur uit de Earthsworld-reeks.", forSale: false },

  /* ---------- Portraits & commandes ---------- */
  { file: "../images/works/real/commande-1.webp", wide: true, title: "Bestelling nr.1", series: "portraits", category: "portraits", desc: "Gepersonaliseerde karikatuur op bestelling.", forSale: false },
  { file: "../images/works/real/commande-2.webp", title: "Bestelling nr.2", series: "portraits", category: "portraits", desc: "Gepersonaliseerde karikatuur op bestelling.", forSale: false },
  { file: "../images/works/real/commande-3.webp", title: "Bestelling nr.3", series: "portraits", category: "portraits", desc: "Gepersonaliseerde karikatuur op bestelling.", forSale: false },
  { file: "../images/works/real/commande-4.webp", title: "Bestelling nr.4", series: "portraits", category: "portraits", desc: "Gepersonaliseerde karikatuur op bestelling.", forSale: false },
  { file: "../images/works/real/commande-5.webp", title: "Bestelling nr.5", series: "portraits", category: "portraits", desc: "Gepersonaliseerde karikatuur op bestelling.", forSale: false },
  { file: "../images/works/real/commande-6.webp", title: "Bestelling nr.6", series: "portraits", category: "portraits", desc: "Gepersonaliseerde karikatuur op bestelling.", forSale: false },
  { file: "../images/works/real/commande-7.webp", title: "Bestelling nr.7", series: "portraits", category: "portraits", desc: "Gepersonaliseerde karikatuur op bestelling.", forSale: false },
  { file: "../images/works/real/commande-8.webp", title: "Bestelling nr.8", series: "portraits", category: "sport", desc: "Gepersonaliseerde karikatuur op bestelling.", forSale: false },
  { file: "../images/works/real/commande-9.webp", title: "Bestelling nr.9", series: "portraits", category: "sport", desc: "Gepersonaliseerde karikatuur op bestelling.", forSale: false },
  { file: "../images/works/real/commande-10.webp", title: "Bestelling nr.10", series: "portraits", category: "portraits", desc: "Gepersonaliseerde karikatuur op bestelling.", forSale: false },
  { file: "../images/works/real/commande-11.webp", title: "Bestelling nr.11", series: "portraits", category: "portraits", desc: "Gepersonaliseerde karikatuur op bestelling.", forSale: false },
  { file: "../images/works/real/commande-12.webp", wide: true, title: "Bestelling nr.12", series: "portraits", category: "portraits", desc: "Gepersonaliseerde karikatuur op bestelling.", forSale: false },
  { file: "../images/works/real/commande-13.webp", title: "Bestelling nr.13", series: "portraits", category: "portraits", desc: "Gepersonaliseerde karikatuur op bestelling.", forSale: false },

  /* ---------- Croquis & études ---------- */
  { file: "../images/works/real/croquis-beethoven.webp", title: "Ludwig van Beethoven", series: "croquis", category: "musique", desc: "Schets van Beethoven.", forSale: false },
  { file: "../images/works/real/croquis-clint-eastwood.webp", title: "Clint Eastwood", series: "croquis", category: "acteurs", desc: "Schets van Clint Eastwood.", forSale: false },
  { file: "../images/works/real/croquis-dali.webp", title: "Salvador Dalí", series: "croquis", category: "ecrivains", desc: "Schets van Salvador Dalí.", forSale: false },
  { file: "../images/works/real/croquis-elvis.webp", title: "Elvis Presley", series: "croquis", category: "musique", desc: "Schets van Elvis Presley.", forSale: false },
  { file: "../images/works/real/croquis-louis-armstrong.webp", title: "Louis Armstrong", series: "croquis", category: "musique", desc: "Schets van Louis Armstrong.", forSale: false },
  { file: "../images/works/real/croquis-hans-zimmer.webp", title: "Hans Zimmer", series: "croquis", category: "musique", desc: "Schets van Hans Zimmer.", forSale: false },
  { file: "../images/works/real/croquis-hitchcock.webp", title: "Alfred Hitchcock", series: "croquis", category: "acteurs", desc: "Schets van Alfred Hitchcock.", forSale: false },
  { file: "../images/works/real/croquis-kubrick.webp", title: "Stanley Kubrick", series: "croquis", category: "acteurs", desc: "Schets van Stanley Kubrick.", forSale: false },
  { file: "../images/works/real/croquis-sheldon.webp", title: "Sheldon Cooper", series: "croquis", category: "acteurs", desc: "Schets van Sheldon Cooper (The Big Bang Theory).", forSale: false },
  { file: "../images/works/real/croquis-chabal.webp", wide: true, title: "Sébastien Chabal", series: "croquis", category: "sport", desc: "Schets van Sébastien Chabal.", forSale: false },
  { file: "../images/works/real/croquis-bill-gates.webp", title: "Bill Gates", series: "croquis", category: "divers", desc: "Schets van Bill Gates.", forSale: false },
  { file: "../images/works/real/croquis-tolkien.webp", title: "J. R. R. Tolkien", series: "croquis", category: "ecrivains", desc: "Schets van J. R. R. Tolkien.", forSale: false },
  { file: "../images/works/real/croquis-last-of-us.webp", title: "The Last of Us", series: "croquis", category: "divers", desc: "Schets geïnspireerd op The Last of Us.", forSale: false },

  /* ---------- Croquis Earthsworld (visibles dans Croquis ET Earthsworld) ---------- */
  { file: "../images/works/real/croquis-earthsworld.webp", wide: true, title: "Earthsworld-studie", series: "croquis", also: ["earthsworld"], category: "divers", desc: "Voorbereidende schets uit de Earthsworld-reeks.", forSale: false },
  { file: "../images/works/real/croquis-earthsworld-1.webp", title: "Earthsworld-studie nr.1", series: "croquis", also: ["earthsworld"], category: "divers", desc: "Voorbereidende schets uit de Earthsworld-reeks.", forSale: false },
  { file: "../images/works/real/croquis-earthsworld-2.webp", title: "Earthsworld-studie nr.2", series: "croquis", also: ["earthsworld"], category: "divers", desc: "Voorbereidende schets uit de Earthsworld-reeks.", forSale: false },
  { file: "../images/works/real/croquis-earthsworld-3.webp", title: "Earthsworld-studie nr.3", series: "croquis", also: ["earthsworld"], category: "divers", desc: "Voorbereidende schets uit de Earthsworld-reeks.", forSale: false },
  { file: "../images/works/real/croquis-earthsworld-4.webp", title: "Earthsworld-studie nr.4", series: "croquis", also: ["earthsworld"], category: "divers", desc: "Voorbereidende schets uit de Earthsworld-reeks.", forSale: false },
  { file: "../images/works/real/croquis-earthsworld-5.webp", title: "Earthsworld-studie nr.5", series: "croquis", also: ["earthsworld"], category: "divers", desc: "Voorbereidende schets uit de Earthsworld-reeks.", forSale: false },
  { file: "../images/works/real/croquis-earthsworld-14.webp", title: "Studie — de man met de strohoed", series: "croquis", also: ["earthsworld"], category: "divers", desc: "Voorbereidende schets uit de Earthsworld-reeks.", forSale: false },
];

const SERIES = {
  earthsworld: "Earthsworld",
  celebrite: "Bekendheden",
  portraits: "Gepersonaliseerde karikaturen",
  croquis: "Schetsen & studies",
};

const CATEGORIES = {
  portraits: "Gepersonaliseerde karikaturen",
  croquis: "Schetsen & studies",
  acteurs: "Acteurs & cinema",
  musique: "Zangers & muzikanten",
  ecrivains: "Schrijvers & kunstenaars",
  sport: "Sporters",
  divers: "Bekende gezichten",
};
