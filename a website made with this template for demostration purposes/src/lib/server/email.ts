/**
 * Email Service for Monplaisir
 * Lightweight SMTP email service for reservations, reviews, and notifications
 */

import nodemailer from 'nodemailer';

// Initialize transporter (lazy loaded)
let transporter: ReturnType<typeof nodemailer.createTransport> | null = null;

function getTransporter() {
  if (transporter) return transporter;

  const host = process.env.SMTP_HOST;
  const port = parseInt(process.env.SMTP_PORT || '587');
  const user = process.env.SMTP_USER;
  const password = process.env.SMTP_PASSWORD;

  if (!host || !user || !password) {
    console.warn('⚠️  SMTP not configured. Email features will not work.');
    console.warn('Add SMTP_HOST, SMTP_USER, SMTP_PASSWORD to .env');
    return null;
  }

  transporter = nodemailer.createTransport({
    host,
    port,
    secure: port === 465, // Use TLS for 587, SSL for 465
    auth: {
      user,
      pass: password,
    },
  });

  return transporter;
}

interface EmailOptions {
  to: string;
  subject: string;
  html: string;
  text?: string;
}

/**
 * Send email with error handling
 */
export async function sendEmail(options: EmailOptions): Promise<boolean> {
  try {
    const transport = getTransporter();
    if (!transport) {
      console.error('Email transporter not configured');
      return false;
    }

    const fromName = process.env.SMTP_FROM_NAME || 'Monplaisir Côté Cour';
    const fromEmail = process.env.SMTP_FROM_EMAIL || process.env.SMTP_USER || '';

    await transport.sendMail({
      from: `${fromName} <${fromEmail}>`,
      to: options.to,
      subject: options.subject,
      html: options.html,
      text: options.text,
    });

    console.log(`✅ Email sent to ${options.to}`);
    return true;
  } catch (error) {
    console.error('Failed to send email:', error);
    return false;
  }
}

/**
 * Email template: Reservation confirmation
 */
export function reservationConfirmationEmail(data: {
  name: string;
  date: string;
  time: string;
  guests: number;
  email: string;
  phone: string;
}): EmailOptions {
  return {
    to: data.email,
    subject: `Réservation Confirmée - Monplaisir Côté Cour`,
    html: `
      <h2>Votre réservation est confirmée!</h2>
      <p>Bonjour <strong>${data.name}</strong>,</p>
      <p>Nous confirmons votre réservation pour:</p>
      <ul>
        <li><strong>Date:</strong> ${data.date}</li>
        <li><strong>Heure:</strong> ${data.time}</li>
        <li><strong>Nombre de personnes:</strong> ${data.guests}</li>
      </ul>
      <p>
        <strong>Monplaisir Côté Cour</strong><br>
        64 Avenue des Frères Lumière, 69008 Lyon<br>
        Tél: ${process.env.RESTAURANT_PHONE}
      </p>
      <p>Nous vous remercions de votre confiance!</p>
      <p><em>À bientôt!</em></p>
    `,
    text: `Votre réservation est confirmée pour ${data.date} à ${data.time} pour ${data.guests} personne(s).`,
  };
}

/**
 * Email template: Reservation reminder (24h before)
 */
export function reservationReminderEmail(data: {
  name: string;
  date: string;
  time: string;
  email: string;
}): EmailOptions {
  return {
    to: data.email,
    subject: `Rappel: Votre réservation chez Monplaisir demain`,
    html: `
      <h2>Rappel de votre réservation</h2>
      <p>Bonjour <strong>${data.name}</strong>,</p>
      <p>Ceci est un rappel de votre réservation chez Monplaisir Côté Cour <strong>demain</strong>:</p>
      <ul>
        <li><strong>Date:</strong> ${data.date}</li>
        <li><strong>Heure:</strong> ${data.time}</li>
      </ul>
      <p>Si vous ne pouvez pas venir, veuillez nous prévenir au plus tôt.</p>
      <p>
        Tél: ${process.env.RESTAURANT_PHONE}<br>
        Email: ${process.env.RESTAURANT_EMAIL}
      </p>
      <p>À demain!</p>
    `,
    text: `Rappel: vous avez une réservation demain à ${data.time}.`,
  };
}

/**
 * Email template: No-show auto-cancellation
 */
export function noShowCancellationEmail(data: {
  name: string;
  date: string;
  time: string;
  email: string;
}): EmailOptions {
  return {
    to: data.email,
    subject: `Votre réservation a été annulée - Monplaisir Côté Cour`,
    html: `
      <h2>Annulation de réservation</h2>
      <p>Bonjour <strong>${data.name}</strong>,</p>
      <p>
        Nous constatons que vous n'avez pas honorer votre réservation du 
        <strong>${data.date} à ${data.time}</strong>.
      </p>
      <p>Votre réservation a été annulée automatiquement.</p>
      <p>Si cela est une erreur ou si vous souhaitez faire une nouvelle réservation, veuillez nous contacter:</p>
      <p>
        Tél: ${process.env.RESTAURANT_PHONE}<br>
        Email: ${process.env.RESTAURANT_EMAIL}
      </p>
      <p>Merci de votre compréhension.</p>
    `,
    text: `Votre réservation du ${data.date} a été annulée.`,
  };
}

/**
 * Email template: New review notification for admin
 */
export function newReviewNotificationEmail(data: {
  name: string;
  rating: number;
  comment: string;
  createdAt: string;
}): EmailOptions {
  return {
    to: process.env.RESTAURANT_EMAIL || '',
    subject: `Nouvel avis reçu - ${data.rating}⭐ - Monplaisir Côté Cour`,
    html: `
      <h2>Nouvel avis client</h2>
      <p><strong>${data.name}</strong> a laissé un avis de <strong>${data.rating}/5 ⭐</strong></p>
      <blockquote style="background: #f5f5f5; padding: 15px; border-left: 3px solid #FFA500;">
        ${data.comment}
      </blockquote>
      <p><small>Posté le: ${data.createdAt}</small></p>
      <p><a href="${process.env.VITE_API_BASE || 'http://localhost:5173'}/admin/reviews">Modérer l'avis</a></p>
    `,
    text: `Nouvel avis de ${data.name}: ${data.rating}/5 - ${data.comment}`,
  };
}

/**
 * Email template: Review approved notification
 */
export function reviewApprovedEmail(data: {
  name: string;
  email: string;
}): EmailOptions {
  return {
    to: data.email,
    subject: `Votre avis a été publié - Monplaisir Côté Cour`,
    html: `
      <h2>Merci pour votre avis!</h2>
      <p>Bonjour <strong>${data.name}</strong>,</p>
      <p>Votre avis a été approuvé et est maintenant visible sur notre site.</p>
      <p>Nous apprécions vos commentaires!</p>
      <p>
        <strong>Monplaisir Côté Cour</strong><br>
        "Petite Maison, Grande Famille ❤️"
      </p>
    `,
    text: `Votre avis a été publié sur notre site.`,
  };
}

/**
 * Email template: Contact form response
 */
export function contactFormResponseEmail(data: {
  name: string;
  email: string;
  subject: string;
  message: string;
}): EmailOptions {
  const adminEmail = process.env.RESTAURANT_EMAIL || '';
  
  return {
    to: adminEmail,
    subject: `Nouveau message de contact - ${data.subject}`,
    html: `
      <h2>Nouveau message de contact</h2>
      <p><strong>De:</strong> ${data.name}</p>
      <p><strong>Email:</strong> ${data.email}</p>
      <p><strong>Sujet:</strong> ${data.subject}</p>
      <hr>
      <p><strong>Message:</strong></p>
      <p>${data.message.replace(/\n/g, '<br>')}</p>
      <hr>
      <p><a href="mailto:${data.email}">Répondre</a></p>
    `,
    text: `Nouveau message de ${data.name} (${data.email}): ${data.message}`,
  };
}

/**
 * Send test email to verify SMTP configuration
 */
export async function sendTestEmail(to: string): Promise<boolean> {
  return sendEmail({
    to,
    subject: 'Test Email - Monplaisir Configuration',
    html: `
      <h2>✅ SMTP Configuration Successful!</h2>
      <p>This is a test email to verify your SMTP settings are working correctly.</p>
      <p><strong>Monplaisir Côté Cour</strong></p>
    `,
  });
}
