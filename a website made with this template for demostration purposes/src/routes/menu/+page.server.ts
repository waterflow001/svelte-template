import { db } from '$lib/server/db';
import { menuItems as dbMenuItems } from '$lib/server/db/schema';
import { menuItems as staticItems } from '$lib/data';
import type { PageServerLoad } from './$types';
import { eq, asc } from 'drizzle-orm';

// Menu page - dynamic due to DB queries
export const prerender = false;
export const ssr = true; // Keep SSR for SEO

export const load: PageServerLoad = async ({ url }) => {
    const items = await db
        .select()
        .from(dbMenuItems)
        .where(eq(dbMenuItems.isAvailable, true))
        .orderBy(asc(dbMenuItems.category), asc(dbMenuItems.name));

    // Fallback to static data if DB is empty (not yet seeded)
    const menuItems = items.length > 0 ? items : staticItems.map((item, idx) => ({
        id: idx + 1,
        name: item.name,
        description: item.description ?? null,
        price: item.price,
        category: item.category,
        image: item.image ?? null,
        isAvailable: true,
        createdAt: new Date(),
    }));

    return {
        menuItems,
        // SEO Metadata
        seo: {
            title: 'Menu - Monplaisir Côté Cour',
            description: 'Découvrez notre menu complet : entrées, plats principaux, desserts et boissons. Cuisine fusion franco-italienne avec produits frais et de saison.',
            url: url.origin + '/menu',
            type: 'website',
        }
    };
};
