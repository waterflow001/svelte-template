/**
 * Admin API for Reservations
 * Provides search, filter, sort capabilities
 */

import { db } from '$lib/server/db';
import { reservations } from '$lib/server/db/schema';
import { ilike, and, eq } from 'drizzle-orm';
import { json } from '@sveltejs/kit';
import { requireStaffOrAdmin } from '$lib/server/guards';
import type { RequestHandler } from './$types';

interface QueryParams {
  search?: string;
  status?: string;
  sortBy?: 'date' | 'name' | 'guests' | 'created';
  sortOrder?: 'asc' | 'desc';
  dateFrom?: string;
  dateTo?: string;
}

export const GET: RequestHandler = async (event) => {
  try {
    // Check staff/admin access
    requireStaffOrAdmin(event.locals);

    // Parse query parameters
    const searchParams = event.url.searchParams;
    const params: QueryParams = {
      search: searchParams.get('search') || undefined,
      status: searchParams.get('status') || undefined,
      sortBy: (searchParams.get('sortBy') as any) || 'date',
      sortOrder: (searchParams.get('sortOrder') as any) || 'asc',
      dateFrom: searchParams.get('dateFrom') || undefined,
      dateTo: searchParams.get('dateTo') || undefined,
    };

    // Build filters
    const filters: any[] = [];

    if (params.search) {
      filters.push(
        ilike(reservations.name, `%${params.search}%`)
      );
    }

    if (params.status && params.status !== 'all') {
      filters.push(eq(reservations.status, params.status as any));
    }

    // Parse dates for range filtering
    if (params.dateFrom) {
      filters.push(ilike(reservations.date, `%${params.dateFrom}%`));
    }

    // Build query
    let query = db.select().from(reservations);

    if (filters.length > 0) {
      query = query.where(and(...filters)) as any;
    }

    // Apply sorting
    const sortField: any = {
      date: reservations.date,
      name: reservations.name,
      guests: reservations.guests,
      created: reservations.createdAt,
    }[params.sortBy] || reservations.date;

    const order = params.sortOrder === 'desc' ? 'desc' : 'asc';
    query = query.orderBy(sortField) as any;

    const items = await query;

    return json({
      success: true,
      data: items,
      total: items.length,
      params,
    });
  } catch (error) {
    console.error('Reservations search error:', error);
    return json(
      { success: false, message: 'Failed to search reservations' },
      { status: 500 }
    );
  }
};
