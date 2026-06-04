import { db } from '$lib/server/db';
import { reviews } from '$lib/server/db/schema';
import { eq, desc } from 'drizzle-orm';
import { fail } from '@sveltejs/kit';
import { requireStaffOrAdmin } from '$lib/server/guards';
import type { Actions, PageServerLoad } from './$types';

const ITEMS_PER_PAGE = 20;

export const load: PageServerLoad = async (event) => {
    // Staff and admins can view reviews
    requireStaffOrAdmin(event.locals);
    
    const page = parseInt(event.url.searchParams.get('page') || '1');
    const offset = (page - 1) * ITEMS_PER_PAGE;
    
    const list = await db.select().from(reviews).orderBy(desc(reviews.createdAt)).limit(ITEMS_PER_PAGE).offset(offset);
    
    const countResult = await db.select().from(reviews);
    const totalReviews = countResult.length;
    const totalPages = Math.ceil(totalReviews / ITEMS_PER_PAGE);
    
    return {
        reviews: list,
        currentPage: page,
        totalPages,
        totalReviews,
        currentUser: event.locals.user,
    };
};

export const actions: Actions = {
    approve: async (event) => {
        requireStaffOrAdmin(event.locals);
        
        const formData = await event.request.formData();
        const id = parseInt(formData.get('id') as string);
        if (!id) return fail(400, { message: 'Missing id' });
        
        try {
            await db.update(reviews).set({ isApproved: true }).where(eq(reviews.id, id));
            return { success: true, message: 'Review approved' };
        } catch (error) {
            return fail(500, { message: 'Failed to approve review' });
        }
    },
    
    reject: async (event) => {
        requireStaffOrAdmin(event.locals);
        
        const formData = await event.request.formData();
        const id = parseInt(formData.get('id') as string);
        if (!id) return fail(400, { message: 'Missing id' });
        
        try {
            await db.update(reviews).set({ isApproved: false }).where(eq(reviews.id, id));
            return { success: true, message: 'Review rejected' };
        } catch (error) {
            return fail(500, { message: 'Failed to reject review' });
        }
    },
    
    delete: async (event) => {
        requireStaffOrAdmin(event.locals);
        
        const formData = await event.request.formData();
        const id = parseInt(formData.get('id') as string);
        if (!id) return fail(400, { message: 'Missing id' });
        
        try {
            await db.delete(reviews).where(eq(reviews.id, id));
            return { success: true, message: 'Review deleted' };
        } catch (error) {
            return fail(500, { message: 'Failed to delete review' });
        }
    }
};
