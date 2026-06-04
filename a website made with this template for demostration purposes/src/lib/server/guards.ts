/**
 * Role-based access control guards
 * Ensures proper authorization for sensitive actions
 */

import { error } from '@sveltejs/kit';

export interface AuthUser {
  id: number;
  email: string;
  role: 'admin' | 'staff' | 'user';
  name: string;
}

export interface AuthLocals {
  user: AuthUser | null;
  session: any | null;
}

/**
 * Only admin role can access this resource
 * Staff members are NOT admins and cannot authorize users
 */
export function requireAdmin(locals: AuthLocals) {
  if (!locals.user || locals.user.role !== 'admin') {
    throw error(403, 'Admin access required');
  }
}

/**
 * Only staff or admin can access this resource
 */
export function requireStaffOrAdmin(locals: AuthLocals) {
  if (!locals.user || (locals.user.role !== 'admin' && locals.user.role !== 'staff')) {
    throw error(403, 'Staff access required');
  }
}

/**
 * User must be authenticated (any role)
 */
export function requireAuth(locals: AuthLocals) {
  if (!locals.user) {
    throw error(401, 'Authentication required');
  }
}

/**
 * Verify user owns the resource or is admin
 */
export function requireOwnerOrAdmin(locals: AuthLocals, resourceUserId: number) {
  if (!locals.user) {
    throw error(401, 'Authentication required');
  }
  if (locals.user.role !== 'admin' && locals.user.id !== resourceUserId) {
    throw error(403, 'Forbidden: You do not own this resource');
  }
}

/**
 * Check if user has permission to promote/demote other users
 * Only admins can do this
 */
export function requireAdminForUserManagement(locals: AuthLocals) {
  if (!locals.user || locals.user.role !== 'admin') {
    throw error(403, 'Only admins can manage user roles');
  }
}
