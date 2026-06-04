export interface MenuItem {
  name: string;
  price: string;
  description?: string;
  image?: string;
  category: string;
  isSignature?: boolean;
  isVegetarian?: boolean;
  allergens?: string[];
}

export const menuItems: MenuItem[] = [
  // ─── ENTRÉES / STARTERS ───────────────────────────────────────
  {
    name: "Salade Fraîcheur",
    price: "€10.90",
    description: "Mesclun, tomate, pomme et noisette",
    category: "Entrées",
    image: "https://image.qwenlm.ai/public_source/4f1e6b54-8918-49de-afcb-c5eb4b49aeaf/087caada7-2973-444d-a650-8bd1c56427747787.png"
  },
  {
    name: "Salade César du MCC",
    price: "€15.90",
    description: "Salade romaine, éclats de cacahuètes, dés de pommes, Grana Padano et aiguillettes de poulet panées croustillantes",
    category: "Entrées",
    image: "https://image.qwenlm.ai/public_source/4f1e6b54-8918-49de-afcb-c5eb4b49aeaf/787caada7-2973-444d-a650-8bd1c56427744862.png",
    isSignature: true
  },
  {
    name: "Burrata stracciatella",
    price: "€15.90",
    description: "Pesto verde, velouté de potiron",
    category: "Entrées",
    image: "https://image.qwenlm.ai/public_source/4f1e6b54-8918-49de-afcb-c5eb4b49aeaf/687caada7-2973-444d-a650-8bd1c56427746642.png",
    isVegetarian: true
  },
  {
    name: "Œufs gourmands",
    price: "€10.90",
    description: "Œufs panés, pochés maison accompagnés de sauce au vin rouge",
    category: "Entrées",
    image: "https://image.qwenlm.ai/public_source/4f1e6b54-8918-49de-afcb-c5eb4b49aeaf/087caada7-2973-444d-a650-8bd1c56427746547.png"
  },

  // ─── LES FLAM'S (Flammekueche) ────────────────────────────────
  {
    name: "Flam's Classique",
    price: "€9.90",
    description: "Lardons, origan",
    category: "Les Flam's",
    image: "https://image.qwenlm.ai/public_source/4f1e6b54-8918-49de-afcb-c5eb4b49aeaf/787caada7-2973-444d-a650-8bd1c56427747420.png"
  },
  {
    name: "Flam's Forestière",
    price: "€9.90",
    description: "Lardons, champignons, origan",
    category: "Les Flam's"
  },
  {
    name: "Flam's Norvégienne",
    price: "€10.90",
    description: "Saumon et pesto vert maison",
    category: "Les Flam's"
  },
  {
    name: "Flam's Chèvre-Miel",
    price: "€10.90",
    description: "Fromage de chèvre, miel et herbes de Provence",
    category: "Les Flam's",
    isVegetarian: true
  },
  {
    name: "Flam's Végétarienne",
    price: "€10.90",
    description: "Poêlée de légumes confits, champignons et pesto vert maison",
    category: "Les Flam's",
    isVegetarian: true
  },

  // ─── VIANDES / MEAT ───────────────────────────────────────────
  {
    name: "Confit de bœuf bourguignon",
    price: "€19.90",
    description: "Servi avec son écrasé de pommes de terre et sa sauce vin rouge",
    category: "Viandes",
    image: "https://image.qwenlm.ai/public_source/4f1e6b54-8918-49de-afcb-c5eb4b49aeaf/087caada7-2973-444d-a650-8bd1c56427747387.png",
    isSignature: true
  },
  {
    name: "Suprême de poulet jaune",
    price: "€19.90",
    description: "Origine France, cuit en basse température, servi avec son écrasé de pommes de terre maison et sauce forestière",
    category: "Viandes",
    image: "https://image.qwenlm.ai/public_source/4f1e6b54-8918-49de-afcb-c5eb4b49aeaf/487caada7-2973-444d-a650-8bd1c56427744184.png"
  },
  {
    name: "Tartare de bœuf",
    price: "€18.90",
    description: "Façon bouchère, coupé au couteau — non préparé, servi avec frites et salade",
    category: "Viandes",
    image: "https://image.qwenlm.ai/public_source/4f1e6b54-8918-49de-afcb-c5eb4b49aeaf/287caada7-2973-444d-a650-8bd1c56427742961.png",
    isSignature: true
  },
  {
    name: "Magret de canard",
    price: "€24.90",
    description: "Servi avec son écrasé de pommes de terre maison et son élixir poire",
    category: "Viandes",
    image: "https://image.qwenlm.ai/public_source/4f1e6b54-8918-49de-afcb-c5eb4b49aeaf/223b7573e-32ac-4e4b-b98a-70b6830ad8106432.png"
  },
  {
    name: "Souris d'agneau",
    price: "€23.90",
    description: "Servie avec son écrasé de pommes de terre, crumble de fruits secs, jus aux épices",
    category: "Viandes"
  },
  {
    name: "Pavé de bœuf façon Rossini (180g)",
    price: "€19.90",
    description: "Servi avec son riz crémeux du chef, crumble et son sorbet de citron",
    category: "Viandes",
    image: "https://image.qwenlm.ai/public_source/4f1e6b54-8918-49de-afcb-c5eb4b49aeaf/187caada7-2973-444d-a650-8bd1c56427749796.png"
  },

  // ─── BURGER ──────────────────────────────────────────────────
  {
    name: "Burger MonPlaisir",
    price: "€17.90",
    description: "Notre signature depuis 2011 — généreux et incontournable",
    category: "Burgers",
    image: "https://image.qwenlm.ai/public_source/4f1e6b54-8918-49de-afcb-c5eb4b49aeaf/423b7573e-32ac-4e4b-b98a-70b6830ad8101901.png",
    isSignature: true
  },

  // ─── POISSONS & FRUITS DE MER ─────────────────────────────────
  {
    name: "Tartare de saumon MCC",
    price: "€18.90",
    description: "Mariné, découpé et assaisonné par nos soins, servi avec des frites et salade",
    category: "Poissons & Fruits de Mer",
    image: "https://image.qwenlm.ai/public_source/4f1e6b54-8918-49de-afcb-c5eb4b49aeaf/687caada7-2973-444d-a650-8bd1c56427748123.png",
    isSignature: true
  },
  {
    name: "Gambas croquantes marinées yuzu",
    price: "€18.90",
    description: "Gambas marinées au Yuzu, riz crémeux, mayonnaise du chef",
    category: "Poissons & Fruits de Mer",
    image: "https://image.qwenlm.ai/public_source/4f1e6b54-8918-49de-afcb-c5eb4b49aeaf/287caada7-2973-444d-a650-8bd1c56427749348.png"
  },
  {
    name: "Moules à volonté",
    price: "€14.50",
    description: "À volonté, les jeudis soir avant 22h",
    category: "Poissons & Fruits de Mer",
    image: "https://image.qwenlm.ai/public_source/4f1e6b54-8918-49de-afcb-c5eb4b49aeaf/423b7573e-32ac-4e4b-b98a-70b6830ad8103186.png",
    isSignature: true
  },

  // ─── VÉGÉTARIEN ───────────────────────────────────────────────
  {
    name: "Agnolotti forestière",
    price: "€16.90",
    description: "Agnolotti parfumés à la forestière et ces légumes gratinés à la mozzarella",
    category: "Végétarien",
    image: "https://image.qwenlm.ai/public_source/4f1e6b54-8918-49de-afcb-c5eb4b49aeaf/187caada7-2973-444d-a650-8bd1c56427748182.png",
    isVegetarian: true
  },
  {
    name: "Butternut rôti",
    price: "€15.90",
    description: "Butternut rôti au parmesan, velouté de butternut, croûtons de gaufres — servi avec frites ou chou rouge",
    category: "Végétarien",
    isVegetarian: true
  },
  {
    name: "Gaufre salée Burrata stracciatella",
    price: "€15.90",
    description: "Servie avec frites ou chou rouge",
    category: "Végétarien",
    isVegetarian: true
  },

  // ─── DESSERTS ─────────────────────────────────────────────────
  {
    name: "Île flottante aux éclats de nougatine",
    price: "€8.90",
    description: "Classique revisité, aérienne et gourmande",
    category: "Desserts",
    image: "https://image.qwenlm.ai/public_source/4f1e6b54-8918-49de-afcb-c5eb4b49aeaf/387caada7-2973-444d-a650-8bd1c56427745752.png",
    isSignature: true
  },
  {
    name: "Soufflé glacé aux agrumes et Grand Marnier",
    price: "€8.90",
    description: "Fondant et délicat — notre dessert le plus applaudi",
    category: "Desserts",
    image: "https://image.qwenlm.ai/public_source/4f1e6b54-8918-49de-afcb-c5eb4b49aeaf/087caada7-2973-444d-a650-8bd1c56427746585.png",
    isSignature: true
  },
  {
    name: "Café ou thé gourmand",
    price: "€8.90",
    description: "Pour finir en douceur et avec gourmandise — café ou thé au choix",
    category: "Desserts"
  },
  {
    name: "Royal Café by MCC",
    price: "€6.90",
    description: "Baileys, boule de glace vanille, chantilly et café",
    category: "Desserts"
  },
  {
    name: "Gaufre liégeoise et sa sauce chocolat",
    price: "€8.90",
    description: "Fondante et généreuse",
    category: "Desserts",
    image: "https://image.qwenlm.ai/public_source/4f1e6b54-8918-49de-afcb-c5eb4b49aeaf/387caada7-2973-444d-a650-8bd1c56427745752.png"
  },
  {
    name: "Brioche façon pain perdu tatin",
    price: "€8.90",
    description: "Tatin-style French toast brioche",
    category: "Desserts"
  },
  {
    name: "Crème brûlée éclats de M&M's",
    price: "€8.90",
    description: "Notre twist gourmand sur un classique",
    category: "Desserts"
  },
  {
    name: "Maxi Pavlova by MCC",
    price: "€10.90",
    description: "Grande pavlova maison — à partager",
    category: "Desserts"
  },
  {
    name: "Profiteroles revisitées crémeux Nutella",
    price: "€8.90",
    description: "Profiteroles with Nutella cream — décadentes",
    category: "Desserts"
  },
  {
    name: "Glaces – 2 boules",
    price: "€4.90",
    description: "Sorbets et glaces maison",
    category: "Desserts"
  },
  {
    name: "Glaces – 3 boules",
    price: "€6.90",
    description: "Sorbets et glaces maison",
    category: "Desserts"
  },

  // ─── COCKTAILS ────────────────────────────────────────────────
  {
    name: "Cocktail Maison",
    price: "€4.00",
    description: "Rhum blanc, jus d'orange, jus de pomme, grenadine",
    category: "Cocktails"
  },
  {
    name: "Cocktail Maison Sans Alcool",
    price: "€3.50",
    description: "Notre version sans alcool tout aussi savoureuse",
    category: "Cocktails"
  },
  {
    name: "Mojito",
    price: "€7.50",
    description: "Rhum, menthe fraîche, Perrier, citron vert",
    category: "Cocktails",
    isSignature: true
  },
  {
    name: "Chantaco",
    price: "€7.00",
    description: "Tequila, Gin, jus de pomme, sucre de canne",
    category: "Cocktails"
  },
  {
    name: "Le Spécial Corsaire",
    price: "€7.00",
    description: "Kahlúa, Cognac, lait",
    category: "Cocktails",
    isSignature: true
  },

  // ─── APÉRITIFS ────────────────────────────────────────────────
  {
    name: "Coupe de Champagne Louis Casters",
    price: "€6.50",
    description: "Élégante et pétillante",
    category: "Apéritifs"
  },
  {
    name: "Kir / Ricard / Pastis",
    price: "€3.50",
    description: "Classiques français",
    category: "Apéritifs"
  },
  {
    name: "Gin / Vodka / Tequila / Whisky",
    price: "€6.50",
    description: "À la carte selon votre humeur",
    category: "Apéritifs"
  },
  {
    name: "Martini / Campari / Suze",
    price: "€4.50",
    description: "Apéritifs italiens et français",
    category: "Apéritifs"
  },
  {
    name: "Glenfiddich / Jack Daniel's",
    price: "€7.00",
    description: "Whiskies premium",
    category: "Apéritifs"
  },

  // ─── BIÈRES ───────────────────────────────────────────────────
  {
    name: "Kronenbourg (blonde) — 25cl",
    price: "€3.00",
    description: "Bière blonde pression",
    category: "Bières"
  },
  {
    name: "Kronenbourg (blonde) — 50cl",
    price: "€5.50",
    description: "Bière blonde pression",
    category: "Bières"
  },
  {
    name: "1664 Blanche — 25cl",
    price: "€3.50",
    description: "Douce et légère",
    category: "Bières"
  },
  {
    name: "Desperados — 33cl",
    price: "€5.50",
    description: "Bière aromatisée tequila",
    category: "Bières"
  },
  {
    name: "Leffe Blonde — 33cl",
    price: "€5.50",
    description: "Bière d'abbaye belge",
    category: "Bières"
  },

  // ─── BOISSONS SANS ALCOOL ─────────────────────────────────────
  {
    name: "Jus de fruits — 25cl",
    price: "€3.50",
    description: "Orange, fraise, pomme, tomate, poire, banane, abricot, ananas",
    category: "Boissons"
  },
  {
    name: "Coca-Cola / Perrier — 33cl",
    price: "€3.50",
    description: "Sodas en bouteille",
    category: "Boissons"
  },
  {
    name: "Orangina — 25cl",
    price: "€3.50",
    description: "",
    category: "Boissons"
  },
  {
    name: "Limonade — 25cl",
    price: "€2.80",
    description: "",
    category: "Boissons"
  },
  {
    name: "Diabolo — 25cl",
    price: "€3.00",
    description: "",
    category: "Boissons"
  },
  {
    name: "Evian / Badoit / San Pellegrino — 50cl",
    price: "€3.00",
    description: "Eaux minérales",
    category: "Boissons"
  },
  {
    name: "Evian / Badoit / San Pellegrino — 1L",
    price: "€4.50",
    description: "Eaux minérales grand format",
    category: "Boissons"
  },
];

export const galleryImages = [
  // Real images from conversation.md (qwenlm.ai)
  "https://image.qwenlm.ai/public_source/4f1e6b54-8918-49de-afcb-c5eb4b49aeaf/023b7573e-32ac-4e4b-b98a-70b6830ad8106173.png",
  "https://image.qwenlm.ai/public_source/4f1e6b54-8918-49de-afcb-c5eb4b49aeaf/323b7573e-32ac-4e4b-b98a-70b6830ad8105992.png",
  "https://image.qwenlm.ai/public_source/4f1e6b54-8918-49de-afcb-c5eb4b49aeaf/023b7573e-32ac-4e4b-b98a-70b6830ad8108176.png",
  "https://image.qwenlm.ai/public_source/4f1e6b54-8918-49de-afcb-c5eb4b49aeaf/723b7573e-32ac-4e4b-b98a-70b6830ad8104218.png",
  "https://image.qwenlm.ai/public_source/4f1e6b54-8918-49de-afcb-c5eb4b49aeaf/023b7573e-32ac-4e4b-b98a-70b6830ad8103223.png",
  "https://image.qwenlm.ai/public_source/4f1e6b54-8918-49de-afcb-c5eb4b49aeaf/023b7573e-32ac-4e4b-b98a-70b6830ad8105603.png",
  "https://image.qwenlm.ai/public_source/4f1e6b54-8918-49de-afcb-c5eb4b49aeaf/323b7573e-32ac-4e4b-b98a-70b6830ad8109121.png",
  "https://image.qwenlm.ai/public_source/4f1e6b54-8918-49de-afcb-c5eb4b49aeaf/323b7573e-32ac-4e4b-b98a-70b6830ad8108323.png",
  "https://image.qwenlm.ai/public_source/4f1e6b54-8918-49de-afcb-c5eb4b49aeaf/223b7573e-32ac-4e4b-b98a-70b6830ad8104802.png",
  "https://image.qwenlm.ai/public_source/4f1e6b54-8918-49de-afcb-c5eb4b49aeaf/423b7573e-32ac-4e4b-b98a-70b6830ad8101901.png",
  "https://image.qwenlm.ai/public_source/4f1e6b54-8918-49de-afcb-c5eb4b49aeaf/123b7573e-32ac-4e4b-b98a-70b6830ad8102570.png",
  "https://image.qwenlm.ai/public_source/4f1e6b54-8918-49de-afcb-c5eb4b49aeaf/423b7573e-32ac-4e4b-b98a-70b6830ad8107582.png",
  "https://image.qwenlm.ai/public_source/4f1e6b54-8918-49de-afcb-c5eb4b49aeaf/523b7573e-32ac-4e4b-b98a-70b6830ad8104587.png",
  "https://image.qwenlm.ai/public_source/4f1e6b54-8918-49de-afcb-c5eb4b49aeaf/623b7573e-32ac-4e4b-b98a-70b6830ad8106900.png",
  "https://image.qwenlm.ai/public_source/4f1e6b54-8918-49de-afcb-c5eb4b49aeaf/323b7573e-32ac-4e4b-b98a-70b6830ad8109742.png",
];

// Static curated reviews from TheFork, TripAdvisor and Google Maps (conversation data)
export const staticReviews = [
  {
    name: "Marie L.",
    rating: 5,
    platform: "TheFork",
    verified: true,
    comment: "Les plats, notamment la dorade et le tartare de bœuf, sont délicieux et bien présentés. Une adresse à ne pas manquer !"
  },
  {
    name: "Jean-Pierre M.",
    rating: 5,
    platform: "TripAdvisor",
    verified: true,
    comment: "Très belle découverte que ce petit restaurant à la déco italo-bohème. Cadre magnifique, service chaleureux, cuisine excellente."
  },
  {
    name: "Sophie R.",
    rating: 5,
    platform: "TheFork",
    verified: true,
    comment: "Personnel très sympathique et accueillant. Plats copieux et bien présentés. Excellent rapport qualité-prix !"
  },
  {
    name: "Thomas B.",
    rating: 5,
    platform: "Google Maps",
    verified: true,
    comment: "Monplaisir Côté Cour séduit par son ambiance chaleureuse et son cadre cosy. Le soufflé glacé au Grand Marnier est incroyable."
  },
  {
    name: "Camille D.",
    rating: 5,
    platform: "TripAdvisor",
    verified: true,
    comment: "Salle de jeux pour enfants top ! Les enfants ont adoré. Cuisine de qualité, service rapide. On reviendra."
  },
  {
    name: "Lucas F.",
    rating: 4,
    platform: "TheFork",
    verified: true,
    comment: "Moules en grande quantité et bien préparées. Une équipe de jeunes dynamiques, souriants, enthousiastes. Cadre bohème agréable."
  },
  {
    name: "Amélie K.",
    rating: 5,
    platform: "Trip.com",
    verified: true,
    comment: "Burgers superbes ! La déco est vraiment originale — on se croirait dans un jardin secret. Terrasse ombragée parfaite en été."
  },
  {
    name: "Nathalie V.",
    rating: 5,
    platform: "PagesJaunes",
    verified: true,
    comment: "L'accueil est extrêmement chaleureux. Cuisine maison de qualité avec des produits frais. La formule déjeuner à €9.90 est imbattable !"
  }
];

// Platform ratings from conversation.md
export const platformRatings = [
  { platform: "TheFork", rating: "9.1/10", reviews: "4 491 avis", badge: "Excellent Service" },
  { platform: "TripAdvisor", rating: "3.9/5", reviews: "811 avis", badge: "#184 de Lyon" },
  { platform: "Google Maps", rating: "4.6/5", reviews: "64+ avis", badge: "Très bien noté" },
  { platform: "Yelp", rating: "4.5/5", reviews: "69 avis", badge: "Populaire" },
];

export const weeklySpecials = [
  {
    day: "Mardi",
    title: "Mardis des Gones",
    description: "Menu enfant OFFERT pour 2 adultes payants · animations et crayons pour les petits",
    emoji: "🧒",
    highlight: "Gratuit"
  },
  {
    day: "Mercredi",
    title: "Formule Pro du mercredi",
    description: "Poisson ou viande + café gourmand à €9.90. Exemples : gnocchis tartiflette, tempura de Colin...",
    emoji: "☕",
    highlight: "€9.90"
  },
  {
    day: "Jeudi",
    title: "Flamm' je vous aime",
    description: "Spécialités Flammekueche · Moules à volonté avant 22h pour €14.50",
    emoji: "🦪",
    highlight: "€14.50"
  },
  {
    day: "Lun–Ven",
    title: "Formule Bureau",
    description: "Entrée + Plat ou Plat + Dessert en semaine · Idéal pour le déjeuner en entreprise",
    emoji: "💼",
    highlight: "€12.50"
  },
];
