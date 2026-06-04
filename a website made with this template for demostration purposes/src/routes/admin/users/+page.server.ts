import { db } from '$lib/server/db';
import { users } from '$lib/server/db/schema';
import { eq } from 'drizzle-orm';
import { fail, redirect } from '@sveltejs/kit';
import { requireAdmin } from '$lib/server/guards';
import { hashPassword, validatePasswordStrength } from '$lib/server/password';
import type { PageServerLoad, Actions } from './$types';

export const load: PageServerLoad = async (event) => {
  // Only admins can access user management
  requireAdmin(event.locals);

  const userList = await db
    .select({
      id: users.id,
      email: users.email,
      name: users.name,
      role: users.role,
      createdAt: users.createdAt,
    })
    .from(users)
    .orderBy(users.createdAt);

  return {
    users: userList,
    currentUser: event.locals.user,
  };
};

export const actions: Actions = {
  // Promote user to staff role (admin only)
  promoteToStaff: async (event) => {
    requireAdmin(event.locals);

    const formData = await event.request.formData();
    const userId = parseInt(formData.get('userId') as string);

    if (!userId || isNaN(userId)) {
      return fail(400, { message: 'Invalid user ID' });
    }

    // Prevent self-demotion
    if (userId === event.locals.user!.id) {
      return fail(400, { message: 'You cannot change your own role' });
    }

    try {
      await db
        .update(users)
        .set({ role: 'staff' })
        .where(eq(users.id, userId));

      return { success: true, message: 'User promoted to staff' };
    } catch (error) {
      return fail(500, { message: 'Failed to promote user' });
    }
  },

  // Demote user from staff to user (admin only)
  demoteFromStaff: async (event) => {
    requireAdmin(event.locals);

    const formData = await event.request.formData();
    const userId = parseInt(formData.get('userId') as string);

    if (!userId || isNaN(userId)) {
      return fail(400, { message: 'Invalid user ID' });
    }

    // Prevent self-demotion
    if (userId === event.locals.user!.id) {
      return fail(400, { message: 'You cannot change your own role' });
    }

    try {
      await db
        .update(users)
        .set({ role: 'user' })
        .where(eq(users.id, userId));

      return { success: true, message: 'User demoted from staff' };
    } catch (error) {
      return fail(500, { message: 'Failed to demote user' });
    }
  },

  // Delete user (admin only)
  deleteUser: async (event) => {
    requireAdmin(event.locals);

    const formData = await event.request.formData();
    const userId = parseInt(formData.get('userId') as string);

    if (!userId || isNaN(userId)) {
      return fail(400, { message: 'Invalid user ID' });
    }

    // Prevent self-deletion
    if (userId === event.locals.user!.id) {
      return fail(400, { message: 'You cannot delete your own account' });
    }

    try {
      await db.delete(users).where(eq(users.id, userId));

      return { success: true, message: 'User deleted successfully' };
    } catch (error) {
      return fail(500, { message: 'Failed to delete user' });
    }
  },

  // Create new user (admin only)
  createUser: async (event) => {
    requireAdmin(event.locals);

    const formData = await event.request.formData();
    const email = formData.get('email')?.toString().trim();
    const name = formData.get('name')?.toString().trim();
    const password = formData.get('password')?.toString();
    const role = formData.get('role')?.toString().trim();

    if (!email || !name || !password || !role) {
      return fail(400, { message: 'All fields are required' });
    }

    // Validate password strength
    const passwordValidation = validatePasswordStrength(password);
    if (!passwordValidation.isValid) {
      return fail(400, { message: passwordValidation.errors.join('. ') });
    }

    // Check if email already exists
    const existingUsers = await db
      .select()
      .from(users)
      .where(eq(users.email, email));

    if (existingUsers.length > 0) {
      return fail(400, { message: 'Email already in use' });
    }

    try {
      const passwordHash = await hashPassword(password);
      await db.insert(users).values({
        email,
        name,
        passwordHash,
        role: role as 'admin' | 'staff' | 'user',
      });

      return { success: true, message: 'User created successfully' };
    } catch (error) {
      console.error('Failed to create user:', error);
      return fail(500, { message: 'Failed to create user' });
    }
  },
};
