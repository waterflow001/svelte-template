import { db } from '$lib/server/db';
import { menuItems } from '$lib/server/db/schema';
import { json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import { like, and, eq, or } from 'drizzle-orm';

export const GET: RequestHandler = async ({ url }) => {
    try {
        const search = url.searchParams.get('search')?.trim().toLowerCase();
        const category = url.searchParams.get('category')?.trim();

        // Build where conditions
        const conditions = [eq(menuItems.isAvailable, true)];

        if (search) {
            conditions.push(or(
                like(menuItems.name, `%${search}%`),
                like(menuItems.description, `%${search}%`)
            ));
        }

        if (category && category !== 'all') {
            conditions.push(eq(menuItems.category, category));
        }

        const items = await db
            .select({
                id: menuItems.id,
                name: menuItems.name,
                description: menuItems.description,
                price: menuItems.price,
                category: menuItems.category,
                image: menuItems.image,
                isAvailable: menuItems.isAvailable,
                isSignature: menuItems.isSignature,
                isVegetarian: menuItems.isVegetarian,
                allergens: menuItems.allergens,
            })
            .from(menuItems)
            .where(and(...conditions))
            .orderBy(menuItems.category)
            .then((items) => items.sort((a, b) => a.name.localeCompare(b.name)));

        // Get unique categories for filter
        const categories = await db
            .select({ category: menuItems.category })
            .from(menuItems)
            .distinct();

        return json({
            items,
            categories: categories.map((c) => c.category).sort(),
        });
    } catch (error) {
        console.error('Error fetching menu:', error);
        return json({
            error: true,
            message: 'Failed to fetch menu items',
        }, { status: 500 });
    }
};
