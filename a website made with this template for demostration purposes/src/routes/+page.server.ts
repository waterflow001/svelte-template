import { db } from '$lib/server/db';
import { reviews, reservations } from '$lib/server/db/schema';
import { eq, desc } from 'drizzle-orm';
import { fail } from '@sveltejs/kit';
import type { Actions, PageServerLoad } from './$types';

// Optimize for static generation where possible
export const prerender = false; // Dynamic due to reviews
export const ssr = true; // Keep SSR for SEO

export const load: PageServerLoad = async ({ url }) => {
    const approvedReviews = await db
        .select()
        .from(reviews)
        .where(eq(reviews.isApproved, true))
        .orderBy(desc(reviews.createdAt))
        .limit(6);
    
    return {
        reviews: approvedReviews,
        // SEO Metadata
        seo: {
            title: 'Monplaisir Côté Cour - Bistro Familial Lyon',
            description: 'Découvrez Monplaisir Côté Cour, un bistro bohème avec cour intérieure cachée à Lyon. Cuisine fusion, terrasse couverte, salle de jeux enfants.',
            url: url.origin,
            image: `${url.origin}/images/hero.jpg`,
            type: 'website',
        }
    };
};

export const actions: Actions = {
    submitReview: async (event) => {
        const data = await event.request.formData();
        const name = (data.get('name') as string)?.trim();
        const rating = parseInt(data.get('rating') as string);
        const comment = (data.get('comment') as string)?.trim();

        if (!name || !rating || !comment) {
            return fail(400, { error: true, type: 'review', message: 'Tous les champs sont obligatoires.' });
        }
        if (rating < 1 || rating > 5) {
            return fail(400, { error: true, type: 'review', message: 'Note invalide.' });
        }
        if (comment.length < 10) {
            return fail(400, { error: true, type: 'review', message: 'Votre avis doit faire au moins 10 caractères.' });
        }
        try {
            await db.insert(reviews).values({
                name,
                rating,
                comment,
                userId: event.locals.user?.id ?? null,
                isApproved: false,
            });
            return { success: true, type: 'review', message: 'Merci pour votre avis ! Il sera publié après validation. ❤️' };
        } catch {
            return fail(500, { error: true, type: 'review', message: 'Erreur lors de l\'envoi. Réessayez.' });
        }
    },

    submitReservation: async (event) => {
        const data = await event.request.formData();
        const name = (data.get('name') as string)?.trim();
        const email = (data.get('email') as string)?.trim();
        const phone = (data.get('phone') as string)?.trim();
        const date = (data.get('date') as string)?.trim();
        const time = (data.get('time') as string)?.trim();
        const guests = parseInt(data.get('guests') as string);

        const notes = (data.get('notes') as string)?.trim() || null;

        if (!name || !email || !phone || !date || !time || !guests) {
            return fail(400, { error: true, type: 'reservation', message: 'Tous les champs obligatoires (*) doivent être remplis.' });
        }
        if (guests < 1 || guests > 50) {
            return fail(400, { error: true, type: 'reservation', message: 'Nombre de personnes invalide (1–50).' });
        }
        // Basic email check
        if (!email.includes('@')) {
            return fail(400, { error: true, type: 'reservation', message: 'Email invalide.' });
        }
        try {
            await db.insert(reservations).values({
                name,
                email,
                phone,
                date,
                time,
                guests,
                notes,
                userId: event.locals.user?.id ?? null,
                status: 'pending',
            });
            return {
                success: true,
                type: 'reservation',
                message: `Réservation reçue pour ${guests} personne(s) le ${date} à ${time}. Nous vous confirmons par téléphone ou email. À bientôt !`
            };
        } catch {
            return fail(500, { error: true, type: 'reservation', message: 'Erreur lors de la réservation. Réessayez ou appelez-nous.' });
        }
    },
};
