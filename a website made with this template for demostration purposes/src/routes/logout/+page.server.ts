import { redirect } from '@sveltejs/kit';
import { invalidateSession, deleteSessionCookie } from '$lib/server/auth';
import type { Actions } from './$types';

export const actions: Actions = {
    default: async (event) => {
        if (event.locals.session) {
            await invalidateSession(event.locals.session.id);
            deleteSessionCookie(event.cookies);
        }
        return redirect(302, '/');
    }
};
