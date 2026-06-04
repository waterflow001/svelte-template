// src/lib/server/cms-sync.ts
import { db } from './db';
import { menuItems } from './db/schema';
import { eq } from 'drizzle-orm';
// Import menu data directly (Cloudflare Workers compatible - no fs/path needed)
import menuData from '../../../data/menu.json';

interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image?: string;
  isSignature?: boolean;
  isVegetarian?: boolean;
  allergens?: string[];
  calories?: number;
  isAvailable?: boolean;
}

export async function syncMenuItemsFromCMS() {
  try {
    const itemsToSync: MenuItem[] = [];

    // Extract menu items from the imported JSON data
    const menuObj = (menuData as { menu?: Record<string, MenuItem[]> }).menu;
    
    if (!menuObj) {
      console.warn('⚠️  No menu data found in menu.json');
      return;
    }

    // Flatten all categories into a single array
    for (const [category, items] of Object.entries(menuObj)) {
      if (Array.isArray(items)) {
        items.forEach(item => {
          itemsToSync.push({
            ...item,
            category: category, // Use the category key as the category name
            isAvailable: item.isAvailable ?? true,
            isSignature: item.isSignature ?? false,
            isVegetarian: item.isVegetarian ?? false,
            allergens: item.allergens ?? [],
          });
        });
      }
    }

    // Sync each item to the database
    for (const data of itemsToSync) {
      await db
        .insert(menuItems)
        .values({
          name: data.name,
          description: data.description,
          price: data.price.toString(),
          category: data.category,
          image: data.image,
          isSignature: data.isSignature,
          isVegetarian: data.isVegetarian,
          allergens: data.allergens ? JSON.stringify(data.allergens) : null,
          isAvailable: data.isAvailable,
        })
        .onConflictDoUpdate({
          target: menuItems.name,
          set: {
            description: data.description,
            price: data.price.toString(),
            category: data.category,
            image: data.image,
            isSignature: data.isSignature,
            isVegetarian: data.isVegetarian,
            allergens: data.allergens ? JSON.stringify(data.allergens) : null,
            isAvailable: data.isAvailable,
            updatedAt: new Date(),
          },
        })
        .catch(err => {
          console.error(`Error syncing menu item "${data.name}":`, err);
        });
    }

    console.log(`✅ Synced ${itemsToSync.length} menu items from CMS to DB.`);
  } catch (error) {
    console.error('❌ Error syncing menu items:', error);
    throw error;
  }
}