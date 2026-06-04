/**
 * API Endpoint for Cron Job - Process No-Shows
 * This endpoint should be called periodically by an external cron service
 * Requires CRON_SECRET header for security
 */

import { json } from '@sveltejs/kit';
import { processNoShows, sendReservationReminders } from '$lib/server/no-show-automation';
import { requireAdmin } from '$lib/server/guards';
import type { RequestHandler } from './$types';

export const POST: RequestHandler = async ({ request, locals }) => {
  try {
    // Security: Check for cron secret (required in production)
    const cronSecret = request.headers.get('X-Cron-Secret');
    const expectedSecret = process.env.CRON_SECRET;

    // In production, cron secret must be provided and must match
    if (process.env.NODE_ENV === 'production') {
      if (!expectedSecret) {
        console.error('CRON_SECRET not configured in production');
        return json(
          { error: 'Cron secret not configured' },
          { status: 500 }
        );
      }
      if (!cronSecret || cronSecret !== expectedSecret) {
        return json(
          { error: 'Unauthorized - Invalid cron secret' },
          { status: 401 }
        );
      }
    }

    const action = new URL(request.url).searchParams.get('action') || 'all';

    let results: any = {};

    if (action === 'no-shows' || action === 'all') {
      results.noShows = await processNoShows();
    }

    if (action === 'reminders' || action === 'all') {
      results.reminders = await sendReservationReminders();
    }

    return json({
      success: true,
      timestamp: new Date().toISOString(),
      results,
      message: 'Automation tasks completed successfully',
    });
  } catch (error) {
    console.error('Cron job error:', error);
    return json(
      {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error',
      },
      { status: 500 }
    );
  }
};

/**
 * GET endpoint for monitoring/debugging (admin only)
 */
export const GET: RequestHandler = async ({ url, locals, request }) => {
  // Check cron secret for debugging access (alternative to admin user)
  const cronSecret = request.headers.get('X-Cron-Secret');
  const expectedSecret = process.env.CRON_SECRET;
  const isAuthorized = locals.user?.role === 'admin' || 
    (process.env.NODE_ENV === 'production' && cronSecret === expectedSecret);

  if (!isAuthorized) {
    return json({ error: 'Unauthorized' }, { status: 403 });
  }

  return json({
    message: 'No-show automation cron endpoint',
    usage: 'POST to /api/cron/no-shows with X-Cron-Secret header',
    queryParams: {
      action: 'all | no-shows | reminders',
    },
  });
};
