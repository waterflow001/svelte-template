import { drizzle } from 'drizzle-orm/neon-http';
import { neon } from '@neondatabase/serverless';
import * as dotenv from 'dotenv';
dotenv.config();

import { menuItems } from './schema';
import { menuItems as data } from '../../data';

const sql = neon(process.env.DATABASE_URL!);
const db = drizzle(sql);



async function main() {
    console.log("Seeding menu items...");
    for (const item of data) {
        await db.insert(menuItems).values({
            name: item.name,
            price: item.price,
            description: item.description ?? null,
            category: item.category,
            image: item.image ?? null,
            isAvailable: true,
        }).onConflictDoNothing(); // assuming no unique constraint right now, but just simple insert
    }
    console.log("Seeding complete!");
}

main().catch(console.error);
