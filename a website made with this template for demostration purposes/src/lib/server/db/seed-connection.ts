/**
 * Standalone database connection for seed scripts
 * Uses dotenv to load environment variables directly
 * This bypasses SvelteKit's $env aliases which aren't available in standalone scripts
 */

import { config } from 'dotenv';
import { drizzle } from 'drizzle-orm/neon-http';
import { neon } from '@neondatabase/serverless';
import * as schema from './schema';

// Load environment variables from .env.local
config({ path: '.env.local' });

// Get DATABASE_URL from environment
const DATABASE_URL = process.env.DATABASE_URL;

if (!DATABASE_URL) {
  console.error('❌ ERROR: DATABASE_URL not found in .env.local');
  console.error('Please create .env.local with: DATABASE_URL="your_connection_string"');
  process.exit(1);
}

// Create database connection
const sql = neon(DATABASE_URL);
export const db = drizzle(sql, { schema });
