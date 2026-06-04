import { db } from '$lib/server/db';
import { menuItems, reservations, reviews } from '$lib/server/db/schema';
import { count, eq } from 'drizzle-orm';
import type { PageServerLoad } from './$types';

// Disable SSR for admin pages (no SEO needed, client-side rendering preferred)
export const ssr = false;

export const load: PageServerLoad = async () => {
    const totalMenuItems = await db.select({ value: count() }).from(menuItems);
    const pendingReservations = await db.select({ value: count() }).from(reservations).where(eq(reservations.status, 'pending'));
    const pendingReviews = await db.select({ value: count() }).from(reviews).where(eq(reviews.isApproved, false));

    return {
        stats: {
            menuItems: totalMenuItems[0].value,
            pendingReservations: pendingReservations[0].value,
            pendingReviews: pendingReviews[0].value,
        }
    };
};
