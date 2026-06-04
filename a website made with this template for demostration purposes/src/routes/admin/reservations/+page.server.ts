import { db } from '$lib/server/db';
import { reservations } from '$lib/server/db/schema';
import { eq, desc } from 'drizzle-orm';
import { fail } from '@sveltejs/kit';
import { requireStaffOrAdmin } from '$lib/server/guards';
import type { Actions, PageServerLoad } from './$types';

const ITEMS_PER_PAGE = 25;

export const load: PageServerLoad = async (event) => {
    // Staff and admins can view reservations
    requireStaffOrAdmin(event.locals);
    
    const page = parseInt(event.url.searchParams.get('page') || '1');
    const offset = (page - 1) * ITEMS_PER_PAGE;
    
    const list = await db.select().from(reservations).orderBy(desc(reservations.createdAt)).limit(ITEMS_PER_PAGE).offset(offset);
    
    const countResult = await db.select().from(reservations);
    const totalReservations = countResult.length;
    const totalPages = Math.ceil(totalReservations / ITEMS_PER_PAGE);
    
    return {
        reservations: list,
        currentPage: page,
        totalPages,
        totalReservations,
        currentUser: event.locals.user,
    };
};

export const actions: Actions = {
    updateStatus: async (event) => {
        requireStaffOrAdmin(event.locals);
        
        const formData = await event.request.formData();
        const id = parseInt(formData.get('id') as string);
        const status = formData.get('status') as 'pending' | 'confirmed' | 'cancelled';
        
        if (!id || !status) return fail(400, { message: 'Missing fields' });
        
        try {
            await db.update(reservations).set({ status }).where(eq(reservations.id, id));
            return { success: true, message: 'Reservation status updated' };
        } catch (error) {
            return fail(500, { message: 'Failed to update reservation' });
        }
    },
    
    deleteReservation: async (event) => {
        requireStaffOrAdmin(event.locals);
        
        const formData = await event.request.formData();
        const id = parseInt(formData.get('id') as string);
        
        if (!id) return fail(400, { message: 'Invalid reservation ID' });
        
        try {
            await db.delete(reservations).where(eq(reservations.id, id));
            return { success: true, message: 'Reservation deleted' };
        } catch (error) {
            return fail(500, { message: 'Failed to delete reservation' });
        }
    },

    updateReservation: async (event) => {
        requireStaffOrAdmin(event.locals);
        
        const formData = await event.request.formData();
        const id = parseInt(formData.get('id') as string);
        const name = formData.get('name')?.toString().trim();
        const email = formData.get('email')?.toString().trim();
        const phone = formData.get('phone')?.toString().trim();
        const date = formData.get('date')?.toString().trim();
        const time = formData.get('time')?.toString().trim();
        const guests = parseInt(formData.get('guests')?.toString() || '0');
        const notes = formData.get('notes')?.toString().trim();

        if (!id || !name || !email || !phone || !date || !time || guests < 1) {
            return fail(400, { message: 'All required fields must be filled' });
        }

        if (guests > 20) {
            return fail(400, { message: 'For groups over 20 people, please contact directly' });
        }

        try {
            await db.update(reservations).set({
                name,
                email,
                phone,
                date,
                time,
                guests,
                notes: notes || null,
            }).where(eq(reservations.id, id));
            
            return { success: true, message: 'Reservation updated successfully' };
        } catch (error) {
            console.error('Failed to update reservation:', error);
            return fail(500, { message: 'Failed to update reservation' });
        }
    }
};
