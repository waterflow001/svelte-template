/**
 * Admin API for Reviews
 * Provides search, filter, sort capabilities
 */

import { db } from '$lib/server/db';
import { reviews } from '$lib/server/db/schema';
import { ilike, and, eq, gt, lt } from 'drizzle-orm';
import { json } from '@sveltejs/kit';
import { requireStaffOrAdmin } from '$lib/server/guards';
import type { RequestHandler } from './$types';

interface QueryParams {
  search?: string;
  approved?: 'true' | 'false' | 'all';
  ratingMin?: string;
  ratingMax?: string;
  sortBy?: 'rating' | 'name' | 'created';
  sortOrder?: 'asc' | 'desc';
}

export const GET: RequestHandler = async (event) => {
  try {
    // Check staff/admin access
    requireStaffOrAdmin(event.locals);

    // Parse query parameters
    const searchParams = event.url.searchParams;
    const params: QueryParams = {
      search: searchParams.get('search') || undefined,
      approved: searchParams.get('approved') || 'all',
      ratingMin: searchParams.get('ratingMin') || undefined,
      ratingMax: searchParams.get('ratingMax') || undefined,
      sortBy: (searchParams.get('sortBy') as any) || 'created',
      sortOrder: (searchParams.get('sortOrder') as any) || 'desc',
    };

    // Build filters
    const filters: any[] = [];

    if (params.search) {
      filters.push(
        ilike(reviews.comment, `%${params.search}%`)
      );
    }

    if (params.approved === 'true') {
      filters.push(eq(reviews.isApproved, true));
    } else if (params.approved === 'false') {
      filters.push(eq(reviews.isApproved, false));
    }

    if (params.ratingMin) {
      filters.push(gt(reviews.rating, parseInt(params.ratingMin) - 1));
    }

    if (params.ratingMax) {
      filters.push(lt(reviews.rating, parseInt(params.ratingMax) + 1));
    }

    // Build query
    let query = db.select().from(reviews);

    if (filters.length > 0) {
      query = query.where(and(...filters)) as any;
    }

    // Apply sorting
    const sortField: any = {
      rating: reviews.rating,
      name: reviews.name,
      created: reviews.createdAt,
    }[params.sortBy] || reviews.createdAt;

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
    console.error('Reviews search error:', error);
    return json(
      { success: false, message: 'Failed to search reviews' },
      { status: 500 }
    );
  }
};
