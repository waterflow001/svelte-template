import type { Handle } from '@sveltejs/kit';
import { validateSessionToken, setSessionCookie, deleteSessionCookie } from '$lib/server/auth';

// In-memory rate limiting store
const rateLimitStore = new Map<string, { count: number; resetTime: number }>();
const RATE_LIMIT_WINDOW_MS = 60 * 1000; // 1 minute
const RATE_LIMIT_MAX_REQUESTS = 10; // Max requests per minute

// Periodic cleanup of rate limit entries (only works on Node.js, silently fails on Cloudflare Workers)
try {
  setInterval(() => {
    const now = Date.now();
    for (const [key, value] of rateLimitStore.entries()) {
      if (value.resetTime < now) {
        rateLimitStore.delete(key);
      }
    }
  }, 5 * 60 * 1000);
} catch (e) {
  // Silently ignore - setInterval not supported in Cloudflare Workers
}

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const entry = rateLimitStore.get(ip);

  if (!entry || entry.resetTime < now) {
    rateLimitStore.set(ip, { count: 1, resetTime: now + RATE_LIMIT_WINDOW_MS });
    return true;
  }

  if (entry.count < RATE_LIMIT_MAX_REQUESTS) {
    entry.count++;
    return true;
  }

  return false;
}

// Security headers to prevent common web vulnerabilities
function addSecurityHeaders(response: Response) {
  // Prevent clickjacking attacks
  response.headers.set('X-Frame-Options', 'DENY');
  
  // Prevent MIME type sniffing
  response.headers.set('X-Content-Type-Options', 'nosniff');
  
  // Enable browser XSS protection
  response.headers.set('X-XSS-Protection', '1; mode=block');
  
  // Control referrer information
  response.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
  
  // Content Security Policy - allow inline styles and scripts from trusted sources
  const csp = [
    "default-src 'self'",
    "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://cdn.jsdelivr.net",
    "style-src 'self' 'unsafe-inline' https://cdn.jsdelivr.net",
    "img-src 'self' data: https: blob: https://images.unsplash.com",
    "font-src 'self' data: https:",
    "connect-src 'self' https:",
    "frame-src 'self' https://www.google.com https://maps.google.com https://www.gstatic.com https://www.openstreetmap.org",
    "frame-ancestors 'none'",
    "base-uri 'self'",
    "form-action 'self'"
  ].join('; ');
  response.headers.set('Content-Security-Policy', csp);
  
  // Force HTTPS in production
  if (process.env.NODE_ENV === 'production') {
    response.headers.set('Strict-Transport-Security', 'max-age=31536000; includeSubDomains; preload');
  }
  
  return response;
}

export const handle: Handle = async ({ event, resolve }) => {
  // Get client IP for rate limiting
  const clientIP = event.request.headers.get('x-forwarded-for')?.split(',')[0].trim() || 
                   event.request.headers.get('x-real-ip') || 
                   '127.0.0.1';

  // Apply rate limiting to form submissions
  if (event.request.method === 'POST') {
    if (!checkRateLimit(clientIP)) {
      return addSecurityHeaders(new Response('Too many requests', { status: 429 }));
    }
  }

  const token = event.cookies.get('auth_session') ?? null;
  
  if (token === null) {
    event.locals.user = null;
    event.locals.session = null;
    return addSecurityHeaders(await resolve(event));
  }

  const { session, user } = await validateSessionToken(token);
  
  if (session !== null) {
    setSessionCookie(event.cookies, session.id, session.expiresAt);
  } else {
    deleteSessionCookie(event.cookies);
  }

  event.locals.session = session;
  event.locals.user = user;

  // Role based access control
  if (event.url.pathname.startsWith('/admin')) {
    if (!user || (user.role !== 'admin' && user.role !== 'staff')) {
      return addSecurityHeaders(new Response('Unauthorized', { status: 403 }));
    }
  }

  return addSecurityHeaders(await resolve(event));
};
