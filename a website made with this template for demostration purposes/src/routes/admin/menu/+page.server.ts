import { db } from '$lib/server/db';
import { menuItems } from '$lib/server/db/schema';
import { eq } from 'drizzle-orm';
import { fail } from '@sveltejs/kit';
import { requireAdmin } from '$lib/server/guards';
import type { Actions, PageServerLoad } from './$types';

// Disable SSR for admin menu page (no SEO needed, client-side rendering preferred)
export const ssr = false;

const ITEMS_PER_PAGE = 50;

export const load: PageServerLoad = async (event) => {
    // Only admins can manage menu
    requireAdmin(event.locals);
    
    const page = parseInt(event.url.searchParams.get('page') || '1');
    const offset = (page - 1) * ITEMS_PER_PAGE;
    
    const items = await db.select().from(menuItems).orderBy(menuItems.category, menuItems.name).limit(ITEMS_PER_PAGE).offset(offset);
    
    const countResult = await db.select().from(menuItems);
    const totalItems = countResult.length;
    const totalPages = Math.ceil(totalItems / ITEMS_PER_PAGE);
    
    return {
        items,
        currentPage: page,
        totalPages,
        totalItems,
        currentUser: event.locals.user,
    };
};

export const actions: Actions = {
    create: async (event) => {
        requireAdmin(event.locals);
        
        const formData = await event.request.formData();
        const name = formData.get('name')?.toString().trim();
        const price = formData.get('price')?.toString().trim();
        const category = formData.get('category')?.toString().trim();
        const description = formData.get('description')?.toString().trim();
        const image = formData.get('image')?.toString().trim();
        
        if (!name || !price || !category) {
            return fail(400, { message: 'Name, price, and category are required' });
        }

        try {
            await db.insert(menuItems).values({
                name,
                price,
                category,
                description: description || null,
                image: image || null,
                isAvailable: true,
            });
            return { success: true, message: 'Menu item added successfully' };
        } catch (error) {
            return fail(500, { message: 'Failed to add menu item' });
        }
    },
    
    update: async (event) => {
        requireAdmin(event.locals);
        
        const formData = await event.request.formData();
        const id = parseInt(formData.get('id') as string);
        const name = formData.get('name')?.toString().trim();
        const price = formData.get('price')?.toString().trim();
        const category = formData.get('category')?.toString().trim();
        const description = formData.get('description')?.toString().trim();
        const image = formData.get('image')?.toString().trim();
        const isSignature = formData.get('isSignature') === 'true';
        const isVegetarian = formData.get('isVegetarian') === 'true';
        const allergens = formData.get('allergens')?.toString().trim();
        const isAvailable = formData.get('isAvailable') === 'true';
        
        if (!id || !name || !price || !category) {
            return fail(400, { message: 'All required fields must be filled' });
        }

        try {
            await db.update(menuItems).set({
                name,
                price,
                category,
                description: description || null,
                image: image || null,
                isSignature,
                isVegetarian,
                allergens: allergens || null,
                isAvailable,
                updatedAt: new Date(),
            }).where(eq(menuItems.id, id));
            
            return { success: true, message: 'Menu item updated successfully' };
        } catch (error) {
            return fail(500, { message: 'Failed to update menu item' });
        }
    },
    
    delete: async (event) => {
        requireAdmin(event.locals);
        
        const formData = await event.request.formData();
        const id = parseInt(formData.get('id') as string);
        
        if (!id) return fail(400, { message: 'Invalid menu item ID' });
        
        try {
            await db.delete(menuItems).where(eq(menuItems.id, id));
            return { success: true, message: 'Menu item deleted successfully' };
        } catch (error) {
            return fail(500, { message: 'Failed to delete menu item' });
        }
    },
    
    toggleAvailability: async (event) => {
        requireAdmin(event.locals);
        
        const formData = await event.request.formData();
        const id = parseInt(formData.get('id') as string);
        const currentStatus = formData.get('currentStatus') === 'true';
        
        if (!id) return fail(400, { message: 'Invalid menu item ID' });
        
        try {
            await db.update(menuItems).set({
                isAvailable: !currentStatus
            }).where(eq(menuItems.id, id));
            
            return { success: true, message: 'Availability updated' };
        } catch (error) {
            return fail(500, { message: 'Failed to update availability' });
        }
    }
};
