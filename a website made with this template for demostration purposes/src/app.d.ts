declare global {
	namespace App {
		interface Locals {
			user: {
				id: number;
				email: string;
				role: 'admin' | 'staff' | 'user';
				name: string;
			} | null;
			session: {
				id: string;
				userId: number;
				expiresAt: Date;
			} | null;
		}
	}
}

export {};
