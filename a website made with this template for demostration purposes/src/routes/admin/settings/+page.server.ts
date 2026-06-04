import { db } from '$lib/server/db';
import { settings, users } from '$lib/server/db/schema';
import { eq } from 'drizzle-orm';
import { fail, redirect } from '@sveltejs/kit';
import { requireAdmin } from '$lib/server/guards';
import { hashPassword, verifyPassword } from '$lib/server/password';
import type { Actions, PageServerLoad } from './$types';

// Disable SSR for admin settings page (no SEO needed, client-side rendering preferred)
export const ssr = false;

export const load: PageServerLoad = async (event) => {
  // Only admins can manage settings
  requireAdmin(event.locals);

  // Load all settings
  const allSettings = await db.select().from(settings);
  
  // Convert to object for easier access
  const settingsMap: Record<string, string> = {};
  allSettings.forEach((s) => {
    settingsMap[s.key] = s.value;
  });

  // Default settings if not configured
  const defaults = {
    AUTO_CANCEL_NO_SHOW_HOURS: '24',
    REMINDER_EMAIL_HOURS: '24',
    ENABLE_AUTOMATION: 'true',
  };

  const config = { ...defaults, ...settingsMap };

  return {
    settings: config,
    currentUser: event.locals.user,
  };
};

export const actions: Actions = {
  updateSettings: async (event) => {
    requireAdmin(event.locals);

    const formData = await event.request.formData();
    
    const autoCancelHours = formData.get('autoCancelHours')?.toString() || '24';
    const reminderHours = formData.get('reminderHours')?.toString() || '24';
    const enableAutomation = formData.get('enableAutomation')?.toString() === 'on' ? 'true' : 'false';
    const sendReminderEmails = formData.get('sendReminderEmails')?.toString() === 'on' ? 'true' : 'false';
    const autoApproveReviews = formData.get('autoApproveReviews')?.toString() === 'on' ? 'true' : 'false';

    // Validate inputs
    const autoCancelNum = parseInt(autoCancelHours);
    const reminderNum = parseInt(reminderHours);

    if (isNaN(autoCancelNum) || autoCancelNum < 1 || autoCancelNum > 720) {
      return fail(400, { message: 'Auto-cancel hours must be between 1 and 720' });
    }

    if (isNaN(reminderNum) || reminderNum < 1 || reminderNum > 168) {
      return fail(400, { message: 'Reminder hours must be between 1 and 168' });
    }

    try {
      // Update or insert settings
      const settingsToUpdate = [
        { key: 'AUTO_CANCEL_NO_SHOW_HOURS', value: autoCancelHours },
        { key: 'REMINDER_EMAIL_HOURS', value: reminderHours },
        { key: 'ENABLE_AUTOMATION', value: enableAutomation },
        { key: 'SEND_REMINDER_EMAILS', value: sendReminderEmails },
        { key: 'AUTO_APPROVE_REVIEWS', value: autoApproveReviews },
      ];

      for (const setting of settingsToUpdate) {
        const existing = await db
          .select()
          .from(settings)
          .where(eq(settings.key, setting.key));

        if (existing.length > 0) {
          await db
            .update(settings)
            .set({ value: setting.value, updatedAt: new Date() })
            .where(eq(settings.key, setting.key));
        } else {
          await db.insert(settings).values(setting);
        }
      }

      return { success: true, message: 'Settings updated successfully' };
    } catch (error) {
      console.error('Settings update error:', error);
      return fail(500, { message: 'Failed to update settings' });
    }
  },

  changePassword: async (event) => {
    requireAdmin(event.locals);

    const formData = await event.request.formData();
    const currentPassword = formData.get('currentPassword')?.toString();
    const newPassword = formData.get('newPassword')?.toString();
    const confirmPassword = formData.get('confirmPassword')?.toString();

    if (!currentPassword || !newPassword || !confirmPassword) {
      return fail(400, { message: 'All password fields are required' });
    }

    if (newPassword !== confirmPassword) {
      return fail(400, { message: 'New passwords do not match' });
    }

    if (newPassword.length < 8) {
      return fail(400, { message: 'New password must be at least 8 characters' });
    }

    try {
      // Get current user
      const user = event.locals.user;
      if (!user) {
        return fail(401, { message: 'Not authenticated' });
      }

      // Fetch user from DB
      const dbUser = await db
        .select()
        .from(users)
        .where(eq(users.id, user.id));

      if (!dbUser.length) {
        return fail(400, { message: 'User not found' });
      }

      // Verify current password
      const isValid = await verifyPassword(currentPassword, dbUser[0].passwordHash);
      if (!isValid) {
        return fail(400, { message: 'Current password is incorrect' });
      }

      // Hash new password
      const newHash = await hashPassword(newPassword);

      // Update password
      await db
        .update(users)
        .set({ passwordHash: newHash })
        .where(eq(users.id, user.id));

      return { success: true, message: 'Password changed successfully' };
    } catch (error) {
      console.error('Password change error:', error);
      return fail(500, { message: 'Failed to change password' });
    }
  },
};
