import { db } from '$lib/server/db';
import { reservations } from '$lib/server/db/schema';
import { sendEmail, reservationConfirmationEmail } from '$lib/server/email';
import { fail, redirect } from '@sveltejs/kit';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ url }) => {
	return {
		title: 'Table Reservations',
		// SEO Metadata
		seo: {
			title: 'Réservation - Monplaisir Côté Cour',
			description: 'Réservez votre table chez Monplaisir Côté Cour. Disponibilités en temps réel pour déjeuner ou dîner dans notre bistro bohème de Lyon.',
			url: url.origin + '/reservations',
			type: 'website',
		}
	};
};

export const actions: Actions = {
	submitReservation: async ({ request }) => {
		const formData = await request.formData();

		const name = formData.get('name')?.toString().trim();
		const email = formData.get('email')?.toString().trim();
		const phone = formData.get('phone')?.toString().trim();
		const date = formData.get('date')?.toString().trim();
		const time = formData.get('time')?.toString().trim();
		const guests = parseInt(formData.get('guests')?.toString() || '0');
		const notes = formData.get('notes')?.toString().trim() || '';

		// Validation
		if (!name || !email || !phone || !date || !time || guests < 1) {
			return fail(400, {
				type: 'reservation',
				error: true,
				message: 'Tous les champs obligatoires doivent être remplis.'
			});
		}

		if (guests > 20) {
			return fail(400, {
				type: 'reservation',
				error: true,
				message: 'Pour les groupes de plus de 20 personnes, contactez-nous directement.'
			});
		}

		try {
			// Insert into database
			const result = await db
				.insert(reservations)
				.values({
					name,
					email,
					phone,
					date,
					time,
					guests,
					notes: notes || null,
					status: 'pending'
				})
				.returning({ id: reservations.id });

			// Send confirmation email
			try {
				const emailContent = reservationConfirmationEmail({
					name,
					date,
					time,
					guests,
					email,
					phone
				});
				await sendEmail(emailContent);
			} catch (emailError) {
				console.error('Email sending error:', emailError);
				// Continue despite email error - reservation was still created
			}

			return {
				type: 'reservation',
				success: true,
				message: 'Votre réservation a été confirmée ! Un email de confirmation a été envoyé.'
			};
		} catch (error) {
			console.error('Reservation error:', error);
			return fail(500, {
				type: 'reservation',
				error: true,
				message: 'Une erreur est survenue. Veuillez réessayer ou nous contacter directement.'
			});
		}
	}
};
