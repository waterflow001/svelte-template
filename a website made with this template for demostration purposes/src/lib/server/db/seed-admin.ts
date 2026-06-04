/**
 * IMPORTANT: Run this ONCE to create the initial admin account
 * After running, DELETE this file to prevent accidental re-runs
 * 
 * Command: bun run src/lib/server/db/seed-admin.ts
 */

import { db } from './seed-connection';
import { users } from './schema';
import { hashPassword } from '../password';

async function createInitialAdmin() {
  try {
    // Check if admin already exists
    const existingAdmin = await db.query.users.findFirst({
      where: (users, { eq }) => eq(users.email, 'admin@monplaisir-cote-cour.fr'),
    });

    if (existingAdmin) {
      console.log('✅ Admin account already exists (admin@monplaisir-cote-cour.fr)');
      return;
    }

    // Hash the password - CHANGE THIS BEFORE RUNNING!
    // This is a default password - MUST be changed immediately after first login
    const defaultPassword = 'ChangeMe123!@Admin';
    const passwordHash = await hashPassword(defaultPassword);

    // Create admin account
    await db.insert(users).values({
      email: 'admin@monplaisir-cote-cour.fr',
      passwordHash,
      name: 'Administrator',
      role: 'admin',
    });

    console.log('✅ Initial admin created successfully!');
    console.log('📧 Email: admin@monplaisir-cote-cour.fr');
    console.log('🔐 Temporary Password: ' + defaultPassword);
    console.log('⚠️  IMPORTANT: Change the password immediately after first login');
    console.log('⚠️  IMPORTANT: Delete this seed file to prevent accidental re-runs');
  } catch (error) {
    console.error('❌ Error creating admin:', error);
    process.exit(1);
  }
}

createInitialAdmin().then(() => {
  process.exit(0);
});
