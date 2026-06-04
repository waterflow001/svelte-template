/**
 * Lightweight password hashing using bcryptjs
 * Works in both Node.js (Vite dev) and Bun runtime
 */

import bcryptjs from 'bcryptjs';

export async function hashPassword(password: string): Promise<string> {
  try {
    // Generate salt and hash with cost factor 10 (secure & reasonable performance)
    const hashed = await bcryptjs.hash(password, 10);
    return hashed;
  } catch (error) {
    console.error('Password hashing error:', error);
    throw new Error('Failed to hash password');
  }
}

export async function verifyPassword(password: string, hash: string): Promise<boolean> {
  try {
    const isValid = await bcryptjs.compare(password, hash);
    return isValid;
  } catch (error) {
    console.error('Password verification error:', error);
    return false;
  }
}

export function validatePasswordStrength(password: string): {
  isValid: boolean;
  errors: string[];
} {
  const errors: string[] = [];

  if (password.length < 8) {
    errors.push('Password must be at least 8 characters long');
  }
  if (!/[A-Z]/.test(password)) {
    errors.push('Password must contain at least one uppercase letter');
  }
  if (!/[a-z]/.test(password)) {
    errors.push('Password must contain at least one lowercase letter');
  }
  if (!/[0-9]/.test(password)) {
    errors.push('Password must contain at least one number');
  }
  if (!/[!@#$%^&*(),.?":{}|<>]/.test(password)) {
    errors.push('Password must contain at least one special character');
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
}
