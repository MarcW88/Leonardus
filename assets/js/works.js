/* ============================================================
   Caric'Art — catalogue des œuvres de Marc Williame
   - file     : chemin vers l'image
   - title    : titre de l'œuvre
   - series   : "earthsworld" | "portraits" | "croquis"
   - category : thème éditorial (acteurs, musique, sport, divers...)
   - desc     : courte description
   - forSale  : true si l'œuvre est à vendre
   ============================================================ */

const WORKS = [
  { file: "images/works/real/IMG_2062.jpeg", title: "La dame austère", series: "earthsworld", category: "divers", desc: "Caricature de la série Earthsworld, réalisée d'après photo.", forSale: false },
  { file: "images/works/real/IMG_2067.jpeg", title: "La mauvaise foi", series: "earthsworld", category: "musique", desc: "Caricature de la série Earthsworld, réalisée d'après photo.", forSale: false },
  { file: "images/works/real/IMG_2068.jpeg", title: "Le bon vivant chauve", series: "earthsworld", category: "divers", desc: "Caricature de la série Earthsworld, réalisée d'après photo.", forSale: false },
  { file: "images/works/real/IMG_2069.jpeg", title: "Le dandy", series: "earthsworld", category: "musique", desc: "Caricature de la série Earthsworld, réalisée d'après photo.", forSale: false },
  { file: "images/works/real/IMG_2070.jpeg", title: "Le rockeur", series: "earthsworld", category: "musique", desc: "Caricature de la série Earthsworld, réalisée d'après photo.", forSale: false },
  { file: "images/works/real/IMG_2071.jpeg", title: "L'intello", series: "earthsworld", category: "divers", desc: "Caricature de la série Earthsworld, réalisée d'après photo.", forSale: false },
  { file: "images/works/real/IMG_2072.jpeg", title: "Le barbu chauve", series: "earthsworld", category: "divers", desc: "Caricature de la série Earthsworld, réalisée d'après photo.", forSale: false },
  { file: "images/works/real/IMG_2073.jpeg", title: "L'excentrique aux lunettes", series: "earthsworld", category: "divers", desc: "Caricature de la série Earthsworld, réalisée d'après photo.", forSale: false },
  { file: "images/works/real/IMG_2074.jpeg", title: "L'homme au chapeau de paille", series: "earthsworld", category: "divers", desc: "Caricature de la série Earthsworld, réalisée d'après photo.", forSale: false },
  { file: "images/works/real/IMG_2076.jpeg", title: "Le chapelier", series: "earthsworld", category: "divers", desc: "Caricature de la série Earthsworld, réalisée d'après photo.", forSale: false },
  { file: "images/works/real/IMG_2077.jpeg", title: "Le bougon", series: "earthsworld", category: "divers", desc: "Caricature de la série Earthsworld, réalisée d'après photo.", forSale: false },
  { file: "images/works/real/IMG_2078.jpeg", title: "La dame à moustache", series: "earthsworld", category: "divers", desc: "Caricature de la série Earthsworld, réalisée d'après photo.", forSale: false },
  { file: "images/works/real/IMG_2085.jpeg", title: "Le conteur", series: "earthsworld", category: "divers", desc: "Caricature de la série Earthsworld, réalisée d'après photo.", forSale: false },
  { file: "images/works/real/IMG_2086.jpeg", title: "Le bon vivant", series: "earthsworld", category: "divers", desc: "Caricature de la série Earthsworld, réalisée d'après photo.", forSale: false },
  { file: "images/works/real/IMG_2088.jpeg", title: "Le champion en jaune", series: "earthsworld", category: "sport", desc: "Caricature de la série Earthsworld, réalisée d'après photo.", forSale: false },
  { file: "images/works/real/IMG_2094.jpeg", title: "Le ténébreux", series: "earthsworld", category: "divers", desc: "Caricature de la série Earthsworld, réalisée d'après photo.", forSale: false },
  { file: "images/works/real/IMG_2095.jpeg", title: "George Lucas", series: "earthsworld", category: "acteurs", desc: "Caricature de la série Earthsworld, réalisée d'après photo.", forSale: false },
  { file: "images/works/real/IMG_2096.jpeg", title: "Audrey Hepburn", series: "earthsworld", category: "acteurs", desc: "Caricature de la série Earthsworld, réalisée d'après photo.", forSale: false },
  { file: "images/works/real/IMG_2097.jpeg", title: "Steven Spielberg", series: "earthsworld", category: "acteurs", desc: "Caricature de la série Earthsworld, réalisée d'après photo.", forSale: false },
  { file: "images/works/real/IMG_2081.jpeg", title: "Le boxeur et le guitariste", series: "portraits", category: "portraits", desc: "Portrait caricatural sur commande, réalisé d'après photo.", forSale: false },
  { file: "images/works/real/IMG_2082.jpeg", title: "Le batteur en bleu", series: "portraits", category: "portraits", desc: "Portrait caricatural sur commande, réalisé d'après photo.", forSale: false },
  { file: "images/works/real/IMG_2083.jpeg", title: "Le cow-boy à cheval", series: "portraits", category: "portraits", desc: "Portrait caricatural sur commande, réalisé d'après photo.", forSale: false },
  { file: "images/works/real/IMG_2084.jpeg", title: "Le duo barbu", series: "portraits", category: "portraits", desc: "Portrait caricatural sur commande, réalisé d'après photo.", forSale: false },
  { file: "images/works/real/IMG_2087.jpeg", title: "L'élégant en écharpe", series: "portraits", category: "portraits", desc: "Portrait caricatural sur commande, réalisé d'après photo.", forSale: false },
  { file: "images/works/real/IMG_2089.jpeg", title: "Le polo rouge", series: "portraits", category: "portraits", desc: "Portrait caricatural sur commande, réalisé d'après photo.", forSale: false },
  { file: "images/works/real/IMG_2090.jpeg", title: "Le ténébreux", series: "portraits", category: "portraits", desc: "Portrait caricatural sur commande, réalisé d'après photo.", forSale: false },
  { file: "images/works/real/IMG_2091.jpeg", title: "Le sourire espiègle", series: "portraits", category: "portraits", desc: "Portrait caricatural sur commande, réalisé d'après photo.", forSale: false },
  { file: "images/works/real/IMG_2092.jpeg", title: "Un demi-siècle d'amour", series: "portraits", category: "portraits", desc: "Portrait caricatural sur commande, réalisé d'après photo.", forSale: false },
  { file: "images/works/real/IMG_2093.jpeg", title: "La dame en rose", series: "portraits", category: "portraits", desc: "Portrait caricatural sur commande, réalisé d'après photo.", forSale: false },
  { file: "images/works/real/IMG_2048.jpeg", title: "Étude de visage", series: "croquis", category: "croquis", desc: "Étude et croquis préparatoire au crayon.", forSale: false },
  { file: "images/works/real/IMG_2049.jpeg", title: "Étude de visage", series: "croquis", category: "croquis", desc: "Étude et croquis préparatoire au crayon.", forSale: false },
  { file: "images/works/real/IMG_2050.jpeg", title: "Quatre essais de visages", series: "croquis", category: "croquis", desc: "Étude et croquis préparatoire au crayon.", forSale: false },
  { file: "images/works/real/IMG_2051.jpeg", title: "Étude de six visages", series: "croquis", category: "croquis", desc: "Étude et croquis préparatoire au crayon.", forSale: false },
  { file: "images/works/real/IMG_2052.jpeg", title: "Étude de visage", series: "croquis", category: "croquis", desc: "Étude et croquis préparatoire au crayon.", forSale: false },
  { file: "images/works/real/IMG_2053.jpeg", title: "Étude de visage", series: "croquis", category: "croquis", desc: "Étude et croquis préparatoire au crayon.", forSale: false },
  { file: "images/works/real/IMG_2054.jpeg", title: "Étude de visage", series: "croquis", category: "croquis", desc: "Étude et croquis préparatoire au crayon.", forSale: false },
  { file: "images/works/real/IMG_2055.jpeg", title: "Étude de visage", series: "croquis", category: "croquis", desc: "Étude et croquis préparatoire au crayon.", forSale: false },
  { file: "images/works/real/IMG_2056.jpeg", title: "Étude de visage", series: "croquis", category: "croquis", desc: "Étude et croquis préparatoire au crayon.", forSale: false },
  { file: "images/works/real/IMG_2057.jpeg", title: "Étude de visage", series: "croquis", category: "croquis", desc: "Étude et croquis préparatoire au crayon.", forSale: false },
  { file: "images/works/real/IMG_2058.jpeg", title: "Étude de visage", series: "croquis", category: "croquis", desc: "Étude et croquis préparatoire au crayon.", forSale: false },
  { file: "images/works/real/IMG_2059.jpeg", title: "Étude de visage", series: "croquis", category: "croquis", desc: "Étude et croquis préparatoire au crayon.", forSale: false },
  { file: "images/works/real/IMG_2060.jpeg", title: "Étude de visage", series: "croquis", category: "croquis", desc: "Étude et croquis préparatoire au crayon.", forSale: false },
  { file: "images/works/real/IMG_2061.jpeg", title: "L'homme au chapeau", series: "croquis", category: "croquis", desc: "Étude et croquis préparatoire au crayon.", forSale: false },
  { file: "images/works/real/IMG_2063.jpeg", title: "Étude de visage", series: "croquis", category: "croquis", desc: "Étude et croquis préparatoire au crayon.", forSale: false },
  { file: "images/works/real/IMG_2064.jpeg", title: "Étude de visage", series: "croquis", category: "croquis", desc: "Étude et croquis préparatoire au crayon.", forSale: false },
  { file: "images/works/real/IMG_2065.jpeg", title: "Étude de visage", series: "croquis", category: "croquis", desc: "Étude et croquis préparatoire au crayon.", forSale: false },
  { file: "images/works/real/IMG_2066.jpeg", title: "Étude de visage", series: "croquis", category: "croquis", desc: "Étude et croquis préparatoire au crayon.", forSale: false },
  { file: "images/works/real/IMG_2075.jpeg", title: "Étude de visage", series: "croquis", category: "croquis", desc: "Étude et croquis préparatoire au crayon.", forSale: false },
  { file: "images/works/real/IMG_2079.jpeg", title: "L'homme au cache-oreilles", series: "croquis", category: "croquis", desc: "Étude et croquis préparatoire au crayon.", forSale: false },
  { file: "images/works/real/IMG_2080.jpeg", title: "Le serveur", series: "croquis", category: "croquis", desc: "Étude et croquis préparatoire au crayon.", forSale: false },
];

const SERIES = {
  earthsworld: "Earthsworld",
  portraits: "Portraits & commandes",
  croquis: "Croquis & études",
};

const CATEGORIES = {
  earthsworld: "Earthsworld",
  portraits: "Portraits & commandes",
  croquis: "Croquis & études",
  acteurs: "Acteurs & cinéma",
  musique: "Chanteurs & musiciens",
  ecrivains: "Écrivains & artistes",
  sport: "Sportifs",
  divers: "Personnalités",
};
