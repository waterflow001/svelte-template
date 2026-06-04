import { db } from '$lib/server/db';
import { reservations } from '$lib/server/db/schema';
import { json } from '@sveltejs/kit';
import { sendEmail, reservationConfirmationEmail } from '$lib/server/email';
import type { RequestHandler } from './$types';

export const POST: RequestHandler = async (event) => {
    const formData = await event.request.formData();
    
    const name = formData.get('name')?.toString().trim();
    const email = formData.get('email')?.toString().trim();
    const phone = formData.get('phone')?.toString().trim();
    const date = formData.get('date')?.toString().trim();
    const time = formData.get('time')?.toString().trim();
    const guests = parseInt(formData.get('guests')?.toString() || '0');
    const notes = formData.get('notes')?.toString().trim() || '';

    // Validation
    if (!name || !email || !phone || !date || !time || guests < 1) {
        return json({
            error: true,
            message: 'Veuillez remplir tous les champs obligatoires.',
        }, { status: 400 });
    }

    // Email validation
    if (!email.includes('@')) {
        return json({
            error: true,
            message: 'Adresse email invalide.',
        }, { status: 400 });
    }

    // Phone validation (basic)
    if (phone.length < 9) {
        return json({
            error: true,
            message: 'Numéro de téléphone invalide.',
        }, { status: 400 });
    }

    // Date validation (should be in future)
    const reservationDate = new Date(date);
    if (reservationDate < new Date()) {
        return json({
            error: true,
            message: 'La date de réservation doit être dans le futur.',
        }, { status: 400 });
    }

    // Guests validation
    if (guests < 1 || guests > 20) {
        return json({
            error: true,
            message: 'Le nombre de personnes doit être entre 1 et 20.',
        }, { status: 400 });
    }

    try {
        await db.insert(reservations).values({
            name,
            email,
            phone,
            date: date,
            time: time,
            guests,
            notes: notes || null,
            userId: event.locals.user?.id || null,
            status: 'pending',
        });

        // Send confirmation email
        const confirmationEmail = reservationConfirmationEmail({
            name,
            date,
            time,
            guests,
            email,
            phone,
        });

        const emailSent = await sendEmail(confirmationEmail);

        if (!emailSent) {
            console.warn('Reservation confirmation email failed to send for:', email);
        }

        console.log(`✅ Reservation created: ${name} on ${date} at ${time}`);

        return json({
            success: true,
            message: 'Réservation bien reçue! Nous vous confirmerons rapidement par email.',
        });
    } catch (error) {
        console.error('Reservation error:', error);
        return json({
            error: true,
            message: 'Une erreur est survenue. Veuillez réessayer.',
        }, { status: 500 });
    }
};
