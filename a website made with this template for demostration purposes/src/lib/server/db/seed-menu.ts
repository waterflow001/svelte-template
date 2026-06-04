/**
 * Seed menu items from restaurant data
 * Run: bun run src/lib/server/db/seed-menu.ts
 */

import { db } from './seed-connection';
import { menuItems } from './schema';

const MENU_DATA = [
  // STARTERS
  {
    category: 'Entrées',
    name: 'Salade Fraîcheur',
    price: '€10.90',
    description: 'Mesclun, tomate, pomme et noisette',
    image: null,
  },
  {
    category: 'Entrées',
    name: 'Salade César du MCC',
    price: '€15.90',
    description: 'Salade romaine, éclats de cacahuètes, dés de pommes, Grana Padano et aiguillettes de poulet panées croustillantes',
    image: null,
  },
  {
    category: 'Entrées',
    name: 'Œufs Gourmets Sauce Parmesan',
    price: '€8.90',
    description: 'Œufs panés et pochés maison avec sauce parmesan',
    image: null,
  },
  {
    category: 'Entrées',
    name: 'Salade de chèvre aux amandes',
    price: '€12.50',
    description: 'Fromage de chèvre frais avec amandes grillées',
    image: null,
  },

  // FLAMMEKUECHE
  {
    category: 'Flammekueche',
    name: 'Classique',
    price: '€9.90',
    description: 'Lardon et origan',
    image: null,
  },
  {
    category: 'Flammekueche',
    name: 'Forestière',
    price: '€9.90',
    description: 'Lardons, champignons et origan',
    image: null,
  },
  {
    category: 'Flammekueche',
    name: 'Norvégienne',
    price: '€10.90',
    description: 'Saumon et pesto vert maison',
    image: null,
  },
  {
    category: 'Flammekueche',
    name: 'Chèvre-miel',
    price: '€10.90',
    description: 'Fromage de chèvre, miel et herbes de Provence',
    image: null,
  },
  {
    category: 'Flammekueche',
    name: 'Végétarienne',
    price: '€10.90',
    description: 'Poêlée de légumes confits du moment, champignons et pesto vert maison',
    image: null,
  },

  // MAIN COURSES - MEAT
  {
    category: 'Plats Principaux',
    name: 'Burger MonPlaisir',
    price: '€17.90',
    description: 'Notre signature depuis 2011 - maison depuis 2011, généreuses portions',
    image: null,
  },
  {
    category: 'Plats Principaux',
    name: 'Confit de bœuf façon bourguignon',
    price: '€19.90',
    description: 'Servi avec son écrasé de pommes de terre maison et sa sauce vin rouge',
    image: null,
  },
  {
    category: 'Plats Principaux',
    name: 'Pavé de bœuf façon Rossini',
    price: '€19.90',
    description: 'Pavé 180g servi avec son riz crémeux du chef, crumble et son sorbet de citron',
    image: null,
  },
  {
    category: 'Plats Principaux',
    name: 'Suprême de poulet jaune',
    price: '€19.90',
    description: 'Cuit en basse température avec son écrasé de pommes de terre maison et sauce forestière',
    image: null,
  },
  {
    category: 'Plats Principaux',
    name: 'Tartare de boeuf',
    price: '€18.90',
    description: 'Façon bouchère coupé au couteau, servi avec frites et salade',
    image: null,
  },
  {
    category: 'Plats Principaux',
    name: 'Magret de canard',
    price: '€24.90',
    description: 'Servi avec son écrasé de pommes de terre maison et son élixir poire',
    image: null,
  },
  {
    category: 'Plats Principaux',
    name: 'Souris d\'agneau',
    price: '€23.90',
    description: 'Servie avec son écrasé de pommes de terre, crumble de fruits secs, jus aux épices',
    image: null,
  },

  // SEAFOOD & FISH
  {
    category: 'Fruits de Mer',
    name: 'Tartare de saumon',
    price: '€18.90',
    description: 'Mariné, découpé et assaisonné par nos soins, servi avec frites et salade',
    image: null,
  },
  {
    category: 'Fruits de Mer',
    name: 'Gambas croquantes marinées yuzu',
    price: '€18.90',
    description: 'Gambas marinées au yuzu, riz crémeux, mayonnaise du chef',
    image: null,
  },
  {
    category: 'Fruits de Mer',
    name: 'Moules marinières',
    price: '€14.50',
    description: 'Moules fraîches à la marinière',
    image: null,
  },
  {
    category: 'Fruits de Mer',
    name: 'Moules à volonté',
    price: '€14.50',
    description: 'Tous les jeudis soir avant 22h - toutes-vous-can-eat moules',
    image: null,
  },

  // VEGETARIAN
  {
    category: 'Végétarien',
    name: 'Agnolotti forestière',
    price: '€16.90',
    description: 'Agnolotti parfumés à la forestière et ses légumes gratinés à la mozzarella',
    image: null,
  },
  {
    category: 'Végétarien',
    name: 'Butternut rôti',
    price: '€15.90',
    description: 'Butternut rôti au parmesan, velouté de butternut, croûtons de gaufres, servi avec frites ou chou rouge',
    image: null,
  },
  {
    category: 'Végétarien',
    name: 'Gaufre salée Burrata',
    price: '€15.90',
    description: 'Burrata stracciatella, servie avec frites ou chou rouge',
    image: null,
  },

  // DAILY SPECIALS
  {
    category: 'Spécialité du Jour',
    name: 'Plat du jour',
    price: '€9.00',
    description: 'Spécialité du jour - consultez nos serveurs',
    image: null,
  },
  {
    category: 'Spécialité du Jour',
    name: 'Formule Pro',
    price: '€9.90',
    description: 'Lundi au vendredi midi: Poisson OU Viande + café gourmand',
    image: null,
  },

  // DESSERTS
  {
    category: 'Desserts',
    name: 'Île flottante aux éclats de nougatine',
    price: '€8.90',
    description: 'Classique français revisité',
    image: null,
  },
  {
    category: 'Desserts',
    name: 'Soufflé glacé au Grand Marnier',
    price: '€8.90',
    description: 'Soufflé glacé aux agrumes et Grand Marnier',
    image: null,
  },
  {
    category: 'Desserts',
    name: 'Café ou thé gourmand',
    price: '€8.90',
    description: 'Pour finir en douceur et avec gourmandise - café ou thé au choix',
    image: null,
  },
  {
    category: 'Desserts',
    name: 'Gaufre liégeoise et sa sauce chocolat',
    price: '€8.90',
    description: 'Gaufre de Liège avec sauce chocolat',
    image: null,
  },
  {
    category: 'Desserts',
    name: 'Brioche façon pain perdu tatin',
    price: '€8.90',
    description: 'Brioche façon pain perdu avec saveur tatin',
    image: null,
  },
  {
    category: 'Desserts',
    name: 'Crème brûlée éclats de M&M\'s',
    price: '€8.90',
    description: 'Crème brûlée avec éclats de M&M\'s',
    image: null,
  },
  {
    category: 'Desserts',
    name: 'Maxi Pavlova by MCC',
    price: '€10.90',
    description: 'Grande pavlova avec fruits frais et crème',
    image: null,
  },
  {
    category: 'Desserts',
    name: 'Profiteroles revisitées avec crémeux Nutella',
    price: '€8.90',
    description: 'Profiteroles avec crème Nutella',
    image: null,
  },
  {
    category: 'Desserts',
    name: 'Glace 2 boules',
    price: '€4.90',
    description: '2 boules de glace au choix',
    image: null,
  },
  {
    category: 'Desserts',
    name: 'Glace 3 boules',
    price: '€6.90',
    description: '3 boules de glace au choix',
    image: null,
  },

  // BEVERAGES
  {
    category: 'Boissons',
    name: 'Cocktail Maison',
    price: '€4.00',
    description: 'Rhum blanc, jus d\'orange, jus de pomme, grenadine',
    image: null,
  },
  {
    category: 'Boissons',
    name: 'Mojito',
    price: '€7.50',
    description: 'Rhum, menthe fraîche, Perrier, citron vert',
    image: null,
  },
  {
    category: 'Boissons',
    name: 'Coupe de Champagne',
    price: '€6.50',
    description: 'Champagne Louis Casters',
    image: null,
  },
  {
    category: 'Boissons',
    name: 'Bière pression Kronenbourg 25cl',
    price: '€3.00',
    description: 'Bière blonde à la pression',
    image: null,
  },
  {
    category: 'Boissons',
    name: 'Bière pression Kronenbourg 50cl',
    price: '€5.50',
    description: 'Bière blonde à la pression',
    image: null,
  },
  {
    category: 'Boissons',
    name: 'Eau minérale Evian 50cl',
    price: '€3.00',
    description: 'Eau minérale plate',
    image: null,
  },
];

async function seedMenu() {
  try {
    console.log('🌱 Starting menu seed...');

    // Clear existing menu (optional)
    // await db.delete(menuItems);

    let insertedCount = 0;
    for (const item of MENU_DATA) {
      try {
        await db.insert(menuItems).values({
          name: item.name,
          description: item.description,
          price: item.price,
          category: item.category,
          image: item.image,
          isAvailable: true,
        }).onConflictDoNothing(); // Skip if already exists

        insertedCount++;
      } catch (error) {
        console.warn(`Skipped ${item.name} (may already exist)`);
      }
    }

    console.log(`✅ Menu seeded successfully! ${insertedCount} items added.`);
  } catch (error) {
    console.error('❌ Error seeding menu:', error);
    process.exit(1);
  }
}

seedMenu().then(() => {
  process.exit(0);
});
