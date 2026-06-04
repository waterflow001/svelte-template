import { db } from '$lib/server/db';
import { reviews } from '$lib/server/db/schema';
import { sendEmail, newReviewNotificationEmail } from '$lib/server/email';
import { fail } from '@sveltejs/kit';
import { eq, desc } from 'drizzle-orm';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ url }) => {
	// Fetch approved reviews from database
	const dbReviews = await db.select().from(reviews).where(eq(reviews.isApproved, true)).orderBy(desc(reviews.createdAt)).limit(50);

	return {
		title: 'Guest Reviews',
		reviews: dbReviews.map((r) => ({
			id: r.id,
			name: r.name,
			comment: r.comment,
			rating: r.rating,
			createdAt: r.createdAt
		})),
		// SEO Metadata
		seo: {
			title: 'Avis Clients - Monplaisir Côté Cour',
			description: 'Découvrez les avis de nos clients. 4.6/5 étoiles. Retrouvez les commentaires et témoignages de nos visiteurs sur notre bistro familial.',
			url: url.origin + '/reviews',
			type: 'website',
		}
	};
};

export const actions: Actions = {
	submitReview: async ({ request }) => {
		const formData = await request.formData();

		const name = formData.get('name')?.toString().trim();
		const email = formData.get('email')?.toString().trim();
		const comment = formData.get('comment')?.toString().trim();
		const rating = parseInt(formData.get('rating')?.toString() || '5');

		// Validation
		if (!name || !email || !comment) {
			return fail(400, {
				type: 'review',
				error: true,
				message: 'Tous les champs doivent être remplis.'
			});
		}

		if (comment.length < 10) {
			return fail(400, {
				type: 'review',
				error: true,
				message: 'Votre avis doit contenir au moins 10 caractères.'
			});
		}

		if (rating < 1 || rating > 5) {
			return fail(400, {
				type: 'review',
				error: true,
				message: 'Veuillez sélectionner une note valide.'
			});
		}

		try {
			// Insert into database
			const result = await db
				.insert(reviews)
				.values({
					name,
					comment,
					rating,
					isApproved: false
				})
				.returning({ id: reviews.id });

			// Send admin notification email
			try {
				const emailContent = newReviewNotificationEmail({
					name,
					rating,
					comment,
					createdAt: new Date().toLocaleString('fr-FR')
				});
				await sendEmail(emailContent);
			} catch (emailError) {
				console.error('Email sending error:', emailError);
				// Continue despite email error - review was still created
			}

			return {
				type: 'review',
				success: true,
				message:
					'Merci pour votre avis! Il sera publié après modération par notre équipe.'
			};
		} catch (error) {
			console.error('Review submission error:', error);
			return fail(500, {
				type: 'review',
				error: true,
				message: 'Une erreur est survenue. Veuillez réessayer.'
			});
		}
	}
};
