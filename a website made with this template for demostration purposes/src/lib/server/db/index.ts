import { drizzle } from 'drizzle-orm/neon-http';
import { neon } from '@neondatabase/serverless';
import { env } from '$env/dynamic/private';
import * as schema from './schema';

// Lazy-load database connection to avoid global scope async operations in Cloudflare Workers
let dbInstance: ReturnType<typeof drizzle> | null = null;

function initializeDb() {
  if (dbInstance) return dbInstance;

  if (!env.DATABASE_URL) {
    throw new Error('DATABASE_URL environment variable is not set');
  }

  try {
    const sql = neon(env.DATABASE_URL, {
      fetch: globalThis.fetch,
    });
    dbInstance = drizzle(sql, { schema, logger: false });
  } catch (error) {
    console.error('Failed to initialize database:', error);
    throw error;
  }

  return dbInstance;
}

// Lazy-loaded database instance
export const db = {
  query: (...args: any[]) => initializeDb().query(...args),
  insert: (...args: any[]) => initializeDb().insert(...args),
  update: (...args: any[]) => initializeDb().update(...args),
  delete: (...args: any[]) => initializeDb().delete(...args),
  select: (...args: any[]) => initializeDb().select(...args),
  execute: (...args: any[]) => (initializeDb() as any).execute(...args),
} as any as ReturnType<typeof drizzle>;
