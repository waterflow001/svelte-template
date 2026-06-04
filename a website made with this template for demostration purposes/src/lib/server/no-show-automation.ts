/**
 * No-Show Automation Service
 * Handles automatic email notifications and cancellations for no-shows
 */

import { db } from './db';
import { reservations, settings } from './db/schema';
import { eq, lt, and, isNull, ne } from 'drizzle-orm';
import { sendEmail } from './email';
import type { Reservation } from './db/schema';

interface NoShowConfig {
  enabled: boolean;
  cancelAfterHours: number;
  reminderBeforeHours: number;
}

/**
 * Load automation settings from database
 */
export async function loadNoShowSettings(): Promise<NoShowConfig> {
  try {
    const settingsList = await db.select().from(settings);
    const settingsMap = new Map(settingsList.map(s => [s.key, s.value]));

    return {
      enabled: settingsMap.get('ENABLE_AUTOMATION') === 'true',
      cancelAfterHours: parseInt(settingsMap.get('AUTO_CANCEL_NO_SHOW_HOURS') || '24'),
      reminderBeforeHours: parseInt(settingsMap.get('REMINDER_EMAIL_HOURS') || '24'),
    };
  } catch (error) {
    console.error('Error loading no-show settings:', error);
    return {
      enabled: true,
      cancelAfterHours: 24,
      reminderBeforeHours: 24,
    };
  }
}

/**
 * Send reminder email before reservation
 */
async function sendReminderEmail(reservation: any): Promise<boolean> {
  try {
    const reservationTime = new Date(reservation.date);
    const dateStr = reservationTime.toLocaleDateString('fr-FR');
    const timeStr = reservation.time;

    const html = `
      <html>
        <body style="font-family: Arial, sans-serif; color: #333;">
          <div style="max-width: 600px; margin: 0 auto;">
            <h2>Rappel de votre réservation</h2>
            <p>Bonjour ${reservation.name},</p>
            <p>Nous vous rappelons que vous avez une réservation chez <strong>Monplaisir Côté Cour</strong>.</p>
            
            <div style="background: #f5f5f5; padding: 20px; border-radius: 8px; margin: 20px 0;">
              <p><strong>📅 Date:</strong> ${dateStr}</p>
              <p><strong>⏰ Heure:</strong> ${timeStr}</p>
              <p><strong>👥 Personnes:</strong> ${reservation.guests}</p>
            </div>

            <p>Si vous ne pouvez pas venir, veuillez nous le faire savoir au plus tôt en nous appelant au <strong>+33 4 78 75 00 00</strong>.</p>
            
            <p>À bientôt chez Monplaisir Côté Cour!<br/>
            <strong>Petite Maison, Grande Famille ❤️</strong></p>
          </div>
        </body>
      </html>
    `;

    return await sendEmail({
      to: reservation.email,
      subject: `Rappel: Votre réservation chez Monplaisir Côté Cour le ${dateStr}`,
      html,
    });
  } catch (error) {
    console.error('Error sending reminder email:', error);
    return false;
  }
}

/**
 * Send no-show cancellation email
 */
async function sendNoShowCancellationEmail(reservation: any): Promise<boolean> {
  try {
    const html = `
      <html>
        <body style="font-family: Arial, sans-serif; color: #333;">
          <div style="max-width: 600px; margin: 0 auto;">
            <h2>Réservation annulée - Absence détectée</h2>
            <p>Bonjour ${reservation.name},</p>
            <p>Nous n'avons pas eu la visite à votre réservation.</p>
            
            <div style="background: #ffe6e6; padding: 20px; border-radius: 8px; margin: 20px 0;">
              <p><strong>Votre réservation du ${new Date(reservation.date).toLocaleDateString('fr-FR')} à ${reservation.time} a été automatiquement annulée.</strong></p>
            </div>

            <p>Si vous pensez qu'il y a une erreur, veuillez nous contacter au <strong>+33 4 78 75 00 00</strong>.</p>
            
            <p>Nous espérons vous accueillir à une prochaine occasion!<br/>
            <strong>Monplaisir Côté Cour</strong></p>
          </div>
        </body>
      </html>
    `;

    return await sendEmail({
      to: reservation.email,
      subject: `Notification: Votre réservation du ${new Date(reservation.date).toLocaleDateString('fr-FR')} a été annulée`,
      html,
    });
  } catch (error) {
    console.error('Error sending no-show cancellation email:', error);
    return false;
  }
}

/**
 * Process no-shows: cancel reservations past their time and send emails
 * This should be called periodically by a cron job
 */
export async function processNoShows(): Promise<{ processed: number; errors: number }> {
  try {
    const config = await loadNoShowSettings();
    
    if (!config.enabled) {
      console.log('No-show automation is disabled');
      return { processed: 0, errors: 0 };
    }

    const now = new Date();
    const cancelThreshold = new Date(now.getTime() - config.cancelAfterHours * 60 * 60 * 1000);

    // Find pending reservations that have passed
    const pastReservations = await db
      .select()
      .from(reservations)
      .where(
        and(
          eq(reservations.status, 'pending' as any),
          lt(reservations.date as any, cancelThreshold),
          isNull(reservations.noShowDate)
        )
      );

    let processed = 0;
    let errors = 0;

    for (const reservation of pastReservations) {
      try {
        // Send cancellation email
        await sendNoShowCancellationEmail(reservation);

        // Update reservation
        await db
          .update(reservations)
          .set({
            status: 'cancelled',
            noShowDate: new Date(),
            canceledAt: new Date(),
          })
          .where(eq(reservations.id, reservation.id));

        processed++;
      } catch (error) {
        console.error(`Error processing no-show for reservation ${reservation.id}:`, error);
        errors++;
      }
    }

    console.log(`✅ No-show processing complete: ${processed} processed, ${errors} errors`);
    return { processed, errors };
  } catch (error) {
    console.error('Error in processNoShows:', error);
    return { processed: 0, errors: 1 };
  }
}

/**
 * Send reminders for upcoming reservations
 * This should be called periodically by a cron job
 */
export async function sendReservationReminders(): Promise<{ sent: number; errors: number }> {
  try {
    const config = await loadNoShowSettings();
    
    if (!config.enabled) {
      console.log('Reminder email automation is disabled');
      return { sent: 0, errors: 0 };
    }

    const now = new Date();
    const reminderWindow = {
      start: new Date(now.getTime() + config.reminderBeforeHours * 60 * 60 * 1000 - 30 * 60 * 1000), // 30 min before window
      end: new Date(now.getTime() + config.reminderBeforeHours * 60 * 60 * 1000 + 30 * 60 * 1000), // 30 min after window
    };

    // Find reservations that need reminders
    const upcomingReservations = await db
      .select()
      .from(reservations)
      .where(
        and(
          eq(reservations.status, 'confirmed' as any),
          // Date between reminderWindow
          (reservations.date as any).between(reminderWindow.start, reminderWindow.end),
          isNull(reservations.remindedAt)
        )
      );

    let sent = 0;
    let errors = 0;

    for (const reservation of upcomingReservations) {
      try {
        // Send reminder email
        await sendReminderEmail(reservation);

        // Mark as reminded
        await db
          .update(reservations)
          .set({ remindedAt: new Date() })
          .where(eq(reservations.id, reservation.id));

        sent++;
      } catch (error) {
        console.error(`Error sending reminder for reservation ${reservation.id}:`, error);
        errors++;
      }
    }

    console.log(`✅ Reminder email sending complete: ${sent} sent, ${errors} errors`);
    return { sent, errors };
  } catch (error) {
    console.error('Error in sendReservationReminders:', error);
    return { sent: 0, errors: 1 };
  }
}

/**
 * Manual trigger for admin - process no-shows now
 */
export async function triggerNoShowProcessing(): Promise<string> {
  const result = await processNoShows();
  return `Processed ${result.processed} no-shows (${result.errors} errors)`;
}
