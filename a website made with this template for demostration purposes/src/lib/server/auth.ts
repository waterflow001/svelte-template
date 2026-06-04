import { db } from './db';
import { sessions, users } from './db/schema';
import { eq } from 'drizzle-orm';

const SESSION_COOKIE_NAME = 'auth_session';
const SESSION_DURATION_MS = 1000 * 60 * 60 * 24 * 7; // 7 days for admin sessions (security best practice)

export function generateSessionToken(): string {
  return crypto.randomUUID();
}

export async function createSession(token: string, userId: number) {
  const expiresAt = new Date(Date.now() + SESSION_DURATION_MS);
  await db.insert(sessions).values({
    id: token,
    userId,
    expiresAt,
  });
  return { id: token, userId, expiresAt };
}

export async function validateSessionToken(token: string) {
  const result = await db
    .select({ user: users, session: sessions })
    .from(sessions)
    .innerJoin(users, eq(sessions.userId, users.id))
    .where(eq(sessions.id, token));

  if (result.length < 1) {
    return { session: null, user: null };
  }
  const { user, session } = result[0];
  if (Date.now() >= session.expiresAt.getTime()) {
    await db.delete(sessions).where(eq(sessions.id, session.id));
    return { session: null, user: null };
  }
  // Refresh session if less than 3 days left
  if (Date.now() >= session.expiresAt.getTime() - 1000 * 60 * 60 * 24 * 3) {
    session.expiresAt = new Date(Date.now() + SESSION_DURATION_MS);
    await db
      .update(sessions)
      .set({ expiresAt: session.expiresAt })
      .where(eq(sessions.id, session.id));
  }
  return { session, user };
}

export async function invalidateSession(sessionId: string) {
  await db.delete(sessions).where(eq(sessions.id, sessionId));
}

export function setSessionCookie(cookies: any, token: string, expiresAt: Date) {
  cookies.set(SESSION_COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: 'lax',
    expires: expiresAt,
    path: '/'
  });
}

export function deleteSessionCookie(cookies: any) {
  cookies.set(SESSION_COOKIE_NAME, '', {
    httpOnly: true,
    sameSite: 'lax',
    maxAge: 0,
    path: '/'
  });
}
