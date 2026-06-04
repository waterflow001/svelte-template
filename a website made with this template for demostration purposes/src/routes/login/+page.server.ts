import { fail, redirect } from '@sveltejs/kit';
import { db } from '$lib/server/db';
import { users } from '$lib/server/db/schema';
import { eq } from 'drizzle-orm';
import { createSession, generateSessionToken, setSessionCookie } from '$lib/server/auth';
import { verifyPassword } from '$lib/server/password';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async (event) => {
    if (event.locals.user) {
        return redirect(302, '/admin');
    }
    return {};
};

export const actions: Actions = {
    login: async (event) => {
        const formData = await event.request.formData();
        const email = formData.get('email')?.toString().trim();
        const password = formData.get('password')?.toString();

        if (!email || !password) {
            return fail(400, { message: 'Email and password are required' });
        }

        const existingUsers = await db.select().from(users).where(eq(users.email, email));
        const user = existingUsers[0];

        if (!user) {
            return fail(400, { message: 'Incorrect email or password' });
        }

        // Verify password using lightweight password utility
        const validPassword = await verifyPassword(password, user.passwordHash);
        if (!validPassword) {
            return fail(400, { message: 'Incorrect email or password' });
        }

        const token = generateSessionToken();
        const session = await createSession(token, user.id);
        setSessionCookie(event.cookies, token, session.expiresAt);

        return redirect(302, '/admin');
    }
};
