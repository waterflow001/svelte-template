import { drizzle } from 'drizzle-orm/neon-http';
import { neon } from '@neondatabase/serverless';
import * as dotenv from 'dotenv';
dotenv.config();

import { users } from './schema';

const sql = neon(process.env.DATABASE_URL!);
const db = drizzle(sql);

async function main() {
    const password = await Bun.password.hash("admin123");
    
    await db.insert(users).values({
        email: "admin@monplaisir.com",
        passwordHash: password,
        name: "Admin",
        role: "admin"
    }).onConflictDoNothing();

    console.log("Admin user created! (admin@monplaisir.com / admin123)");
}

main().catch(console.error);
