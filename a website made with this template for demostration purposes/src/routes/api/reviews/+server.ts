import { db } from '$lib/server/db';
import { reviews } from '$lib/server/db/schema';
import { fail, json } from '@sveltejs/kit';
import { sendEmail, newReviewNotificationEmail } from '$lib/server/email';
import { eq } from 'drizzle-orm';
import type { RequestHandler } from './$types';

export const POST: RequestHandler = async (event) => {
    const formData = await event.request.formData();
    
    const name = formData.get('name')?.toString().trim();
    const rating = parseInt(formData.get('rating')?.toString() || '0');
    const comment = formData.get('comment')?.toString().trim();

    // Validation
    if (!name || !comment) {
        return json({
            error: true,
            message: 'Veuillez remplir tous les champs obligatoires.',
        }, { status: 400 });
    }

    if (rating < 1 || rating > 5) {
        return json({
            error: true,
            message: 'La note doit être entre 1 et 5 étoiles.',
        }, { status: 400 });
    }

    if (comment.length < 10) {
        return json({
            error: true,
            message: 'L\'avis doit contenir au moins 10 caractères.',
        }, { status: 400 });
    }

    if (comment.length > 1000) {
        return json({
            error: true,
            message: 'L\'avis ne doit pas dépasser 1000 caractères.',
        }, { status: 400 });
    }

    try {
        await db.insert(reviews).values({
            name,
            rating,
            comment,
            userId: event.locals.user?.id || null,
            isApproved: false, // Reviews need approval before showing
        });

        // Send notification email to admin
        const adminEmail = newReviewNotificationEmail({
            name,
            rating,
            comment,
            createdAt: new Date().toLocaleString('fr-FR'),
        });

        const emailSent = await sendEmail(adminEmail);

        if (!emailSent) {
            console.warn('Review notification email failed to send');
        }

        console.log(`✅ New review submitted: ${rating}⭐ from ${name}`);

        return json({
            success: true,
            message: 'Merci pour votre avis! Il sera publié après modération.',
        });
    } catch (error) {
        console.error('Review error:', error);
        return json({
            error: true,
            message: 'Une erreur est survenue. Veuillez réessayer.',
        }, { status: 500 });
    }
};

export const GET: RequestHandler = async () => {
    try {
        const approvedReviews = await db
            .select({
                id: reviews.id,
                name: reviews.name,
                rating: reviews.rating,
                comment: reviews.comment,
                createdAt: reviews.createdAt,
            })
            .from(reviews)
            .where(eq(reviews.isApproved, true));

        return json({
            reviews: approvedReviews,
        });
    } catch (error) {
        console.error('Error fetching reviews:', error);
        return json({
            error: true,
            message: 'Failed to fetch reviews',
        }, { status: 500 });
    }
};
