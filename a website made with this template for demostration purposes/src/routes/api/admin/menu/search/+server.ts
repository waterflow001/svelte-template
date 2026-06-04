/**
 * Admin API for Menu Items
 * Provides search, filter, sort capabilities
 */

import { db } from '$lib/server/db';
import { menuItems } from '$lib/server/db/schema';
import { ilike, and, eq } from 'drizzle-orm';
import { json } from '@sveltejs/kit';
import { requireAdmin } from '$lib/server/guards';
import type { RequestHandler } from './$types';

interface QueryParams {
  search?: string;
  category?: string;
  sortBy?: 'name' | 'price' | 'category' | 'created';
  sortOrder?: 'asc' | 'desc';
  available?: 'true' | 'false' | 'all';
}

export const GET: RequestHandler = async (event) => {
  try {
    // Check admin access
    requireAdmin(event.locals);

    // Parse query parameters
    const searchParams = event.url.searchParams;
    const params: QueryParams = {
      search: searchParams.get('search') || undefined,
      category: searchParams.get('category') || undefined,
      sortBy: (searchParams.get('sortBy') as any) || 'name',
      sortOrder: (searchParams.get('sortOrder') as any) || 'asc',
      available: searchParams.get('available') || 'all',
    };

    // Build filters
    const filters: any[] = [];

    if (params.search) {
      filters.push(
        ilike(menuItems.name, `%${params.search}%`)
      );
    }

    if (params.category && params.category !== 'all') {
      filters.push(eq(menuItems.category, params.category));
    }

    if (params.available === 'true') {
      filters.push(eq(menuItems.isAvailable, true));
    } else if (params.available === 'false') {
      filters.push(eq(menuItems.isAvailable, false));
    }

    // Build query
    let query = db.select().from(menuItems);

    if (filters.length > 0) {
      query = query.where(and(...filters)) as any;
    }

    // Apply sorting
    const sortField: any = {
      name: menuItems.name,
      price: menuItems.price,
      category: menuItems.category,
      created: menuItems.createdAt,
    }[params.sortBy] || menuItems.name;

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
    console.error('Menu search error:', error);
    return json(
      { success: false, message: 'Failed to search menu items' },
      { status: 500 }
    );
  }
};
