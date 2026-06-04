import { fail } from '@sveltejs/kit';
import { sendEmail, contactFormResponseEmail } from '$lib/server/email';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ url }) => {
    return {
        // SEO Metadata
        seo: {
            title: 'Contact - Monplaisir Côté Cour',
            description: 'Nous contacter : adresse, téléphone, formulaire de contact. Monplaisir Côté Cour, 64 Avenue des Frères Lumière, 69008 Lyon.',
            url: url.origin + '/contact',
            type: 'website',
        }
    };
};

export const actions: Actions = {
    sendMessage: async (event) => {
        const data = await event.request.formData();
        const name = (data.get('name') as string)?.trim();
        const email = (data.get('email') as string)?.trim();
        const phone = (data.get('phone') as string)?.trim();
        const subject = (data.get('subject') as string)?.trim();
        const message = (data.get('message') as string)?.trim();

        if (!name || !email || !message) {
            return fail(400, { 
                error: true, 
                message: 'Veuillez remplir tous les champs obligatoires.' 
            });
        }

        // Email validation
        if (!email.includes('@')) {
            return fail(400, { 
                error: true, 
                message: 'Adresse email invalide.' 
            });
        }

        // Phone validation (if provided)
        if (phone && phone.length < 9) {
            return fail(400, { 
                error: true, 
                message: 'Numéro de téléphone invalide.' 
            });
        }

        // Message length validation
        if (message.length < 10) {
            return fail(400, { 
                error: true, 
                message: 'Le message doit contenir au moins 10 caractères.' 
            });
        }

        if (message.length > 2000) {
            return fail(400, { 
                error: true, 
                message: 'Le message ne doit pas dépasser 2000 caractères.' 
            });
        }

        try {
            // Send email to admin
            const emailToAdmin = contactFormResponseEmail({
                name,
                email,
                subject: subject || 'No subject',
                message,
            });

            const emailSent = await sendEmail(emailToAdmin);

            if (!emailSent) {
                console.warn('Email failed to send, but form submission will succeed');
            }

            console.log('Contact message received from:', name, email);

            return { 
                success: true, 
                message: 'Merci pour votre message! Nous vous répondrons rapidement.' 
            };
        } catch (error) {
            console.error('Contact error:', error);
            return fail(500, {
                error: true,
                message: 'Une erreur est survenue. Veuillez réessayer.',
            });
        }
    }
};
