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
  { file: "../images/works/real/audrey-hepburn.webp", title: "Audrey Hepburn", series: "celebrite", category: "acteurs", desc: "Caricature of Audrey Hepburn, film icon.", forSale: false },
  { file: "../images/works/real/george-lucas.webp", title: "George Lucas", series: "celebrite", category: "acteurs", desc: "Caricature of George Lucas, creator of Star Wars.", forSale: false },
  { file: "../images/works/real/steven-spielberg.webp", title: "Steven Spielberg", series: "celebrite", category: "acteurs", desc: "Caricature of Steven Spielberg.", forSale: false },
  { file: "../images/works/real/tim-burton.webp", title: "Tim Burton", series: "celebrite", category: "acteurs", desc: "Caricature of Tim Burton.", forSale: false },
  { file: "../images/works/real/picasso.webp", title: "Pablo Picasso", series: "celebrite", category: "ecrivains", desc: "Caricature of Pablo Picasso.", forSale: false },

  /* ---------- Earthsworld — la série (dessins finis) ---------- */
  { file: "../images/works/real/earthsworld-6.webp", title: "The adventurer", series: "earthsworld", category: "divers", desc: "Caricature from the Earthsworld series.", forSale: false },
  { file: "../images/works/real/earthsworld-7.webp", title: "The scholar", series: "earthsworld", category: "divers", desc: "Caricature from the Earthsworld series.", forSale: false },
  { file: "../images/works/real/earthsworld-8.webp", title: "Earthsworld portrait", series: "earthsworld", category: "divers", desc: "Caricature from the Earthsworld series.", forSale: false },
  { file: "../images/works/real/earthsworld-9.webp", title: "The diva with the big glasses", series: "earthsworld", category: "musique", desc: "Caricature from the Earthsworld series.", forSale: false },
  { file: "../images/works/real/earthsworld-10.webp", title: "The dishevelled scholar", series: "earthsworld", category: "divers", desc: "Caricature from the Earthsworld series.", forSale: false },
  { file: "../images/works/real/earthsworld-11.webp", title: "Bad faith", series: "earthsworld", category: "divers", desc: "Caricature from the Earthsworld series.", forSale: false },
  { file: "../images/works/real/earthsworld-12.webp", title: "The rocker with glasses", series: "earthsworld", category: "musique", desc: "Caricature from the Earthsworld series.", forSale: false },
  { file: "../images/works/real/earthsworld-13.webp", title: "The man with the straw hat", series: "earthsworld", category: "divers", desc: "Caricature from the Earthsworld series.", forSale: false },
  { file: "../images/works/real/earthsworld-15.webp", title: "The hatter", series: "earthsworld", category: "divers", desc: "Caricature from the Earthsworld series.", forSale: false },
  { file: "../images/works/real/earthsworld-16.webp", title: "Black-and-white profile", series: "earthsworld", category: "divers", desc: "Caricature from the Earthsworld series.", forSale: false },
  { file: "../images/works/real/earthsworld-17.webp", title: "The lady with a moustache", series: "earthsworld", category: "divers", desc: "Caricature from the Earthsworld series.", forSale: false },
  { file: "../images/works/real/earthsworld-18.webp", title: "The man with the ear muffs", series: "earthsworld", category: "divers", desc: "Caricature from the Earthsworld series.", forSale: false },
  { file: "../images/works/real/earthsworld-19.webp", title: "The waiter", series: "earthsworld", category: "divers", desc: "Caricature from the Earthsworld series.", forSale: false },

  /* ---------- Portraits & commandes ---------- */
  { file: "../images/works/real/commande-1.webp", wide: true, title: "Commission no.1", series: "portraits", category: "portraits", desc: "Custom caricature made to order.", forSale: false },
  { file: "../images/works/real/commande-2.webp", title: "Commission no.2", series: "portraits", category: "portraits", desc: "Custom caricature made to order.", forSale: false },
  { file: "../images/works/real/commande-3.webp", title: "Commission no.3", series: "portraits", category: "portraits", desc: "Custom caricature made to order.", forSale: false },
  { file: "../images/works/real/commande-4.webp", title: "Commission no.4", series: "portraits", category: "portraits", desc: "Custom caricature made to order.", forSale: false },
  { file: "../images/works/real/commande-5.webp", title: "Commission no.5", series: "portraits", category: "portraits", desc: "Custom caricature made to order.", forSale: false },
  { file: "../images/works/real/commande-6.webp", title: "Commission no.6", series: "portraits", category: "portraits", desc: "Custom caricature made to order.", forSale: false },
  { file: "../images/works/real/commande-7.webp", title: "Commission no.7", series: "portraits", category: "portraits", desc: "Custom caricature made to order.", forSale: false },
  { file: "../images/works/real/commande-8.webp", title: "Commission no.8", series: "portraits", category: "sport", desc: "Custom caricature made to order.", forSale: false },
  { file: "../images/works/real/commande-9.webp", title: "Commission no.9", series: "portraits", category: "sport", desc: "Custom caricature made to order.", forSale: false },
  { file: "../images/works/real/commande-10.webp", title: "Commission no.10", series: "portraits", category: "portraits", desc: "Custom caricature made to order.", forSale: false },
  { file: "../images/works/real/commande-11.webp", title: "Commission no.11", series: "portraits", category: "portraits", desc: "Custom caricature made to order.", forSale: false },
  { file: "../images/works/real/commande-12.webp", wide: true, title: "Commission no.12", series: "portraits", category: "portraits", desc: "Custom caricature made to order.", forSale: false },
  { file: "../images/works/real/commande-13.webp", title: "Commission no.13", series: "portraits", category: "portraits", desc: "Custom caricature made to order.", forSale: false },

  /* ---------- Croquis & études ---------- */
  { file: "../images/works/real/croquis-beethoven.webp", title: "Ludwig van Beethoven", series: "croquis", category: "musique", desc: "Sketch of Beethoven.", forSale: false },
  { file: "../images/works/real/croquis-clint-eastwood.webp", title: "Clint Eastwood", series: "croquis", category: "acteurs", desc: "Sketch of Clint Eastwood.", forSale: false },
  { file: "../images/works/real/croquis-dali.webp", title: "Salvador Dalí", series: "croquis", category: "ecrivains", desc: "Sketch of Salvador Dalí.", forSale: false },
  { file: "../images/works/real/croquis-elvis.webp", title: "Elvis Presley", series: "croquis", category: "musique", desc: "Sketch of Elvis Presley.", forSale: false },
  { file: "../images/works/real/croquis-louis-armstrong.webp", title: "Louis Armstrong", series: "croquis", category: "musique", desc: "Sketch of Louis Armstrong.", forSale: false },
  { file: "../images/works/real/croquis-hans-zimmer.webp", title: "Hans Zimmer", series: "croquis", category: "musique", desc: "Sketch of Hans Zimmer.", forSale: false },
  { file: "../images/works/real/croquis-hitchcock.webp", title: "Alfred Hitchcock", series: "croquis", category: "acteurs", desc: "Sketch of Alfred Hitchcock.", forSale: false },
  { file: "../images/works/real/croquis-kubrick.webp", title: "Stanley Kubrick", series: "croquis", category: "acteurs", desc: "Sketch of Stanley Kubrick.", forSale: false },
  { file: "../images/works/real/croquis-sheldon.webp", title: "Sheldon Cooper", series: "croquis", category: "acteurs", desc: "Sketch of Sheldon Cooper (The Big Bang Theory).", forSale: false },
  { file: "../images/works/real/croquis-chabal.webp", wide: true, title: "Sébastien Chabal", series: "croquis", category: "sport", desc: "Sketch of Sébastien Chabal.", forSale: false },
  { file: "../images/works/real/croquis-bill-gates.webp", title: "Bill Gates", series: "croquis", category: "divers", desc: "Sketch of Bill Gates.", forSale: false },
  { file: "../images/works/real/croquis-tolkien.webp", title: "J. R. R. Tolkien", series: "croquis", category: "ecrivains", desc: "Sketch of J. R. R. Tolkien.", forSale: false },
  { file: "../images/works/real/croquis-last-of-us.webp", title: "The Last of Us", series: "croquis", category: "divers", desc: "Sketch inspired by The Last of Us.", forSale: false },

  /* ---------- Croquis Earthsworld (visibles dans Croquis ET Earthsworld) ---------- */
  { file: "../images/works/real/croquis-earthsworld.webp", wide: true, title: "Earthsworld study", series: "croquis", also: ["earthsworld"], category: "divers", desc: "Preparatory sketch from the Earthsworld series.", forSale: false },
  { file: "../images/works/real/croquis-earthsworld-1.webp", title: "Earthsworld study no.1", series: "croquis", also: ["earthsworld"], category: "divers", desc: "Preparatory sketch from the Earthsworld series.", forSale: false },
  { file: "../images/works/real/croquis-earthsworld-2.webp", title: "Earthsworld study no.2", series: "croquis", also: ["earthsworld"], category: "divers", desc: "Preparatory sketch from the Earthsworld series.", forSale: false },
  { file: "../images/works/real/croquis-earthsworld-3.webp", title: "Earthsworld study no.3", series: "croquis", also: ["earthsworld"], category: "divers", desc: "Preparatory sketch from the Earthsworld series.", forSale: false },
  { file: "../images/works/real/croquis-earthsworld-4.webp", title: "Earthsworld study no.4", series: "croquis", also: ["earthsworld"], category: "divers", desc: "Preparatory sketch from the Earthsworld series.", forSale: false },
  { file: "../images/works/real/croquis-earthsworld-5.webp", title: "Earthsworld study no.5", series: "croquis", also: ["earthsworld"], category: "divers", desc: "Preparatory sketch from the Earthsworld series.", forSale: false },
  { file: "../images/works/real/croquis-earthsworld-14.webp", title: "Study — the man with the straw hat", series: "croquis", also: ["earthsworld"], category: "divers", desc: "Preparatory sketch from the Earthsworld series.", forSale: false },
];

const SERIES = {
  earthsworld: "Earthsworld",
  celebrite: "Celebrities",
  portraits: "Custom caricatures",
  croquis: "Sketches & studies",
};

const CATEGORIES = {
  portraits: "Custom caricatures",
  croquis: "Sketches & studies",
  acteurs: "Actors & film",
  musique: "Singers & musicians",
  ecrivains: "Writers & artists",
  sport: "Athletes",
  divers: "Personalities",
};
