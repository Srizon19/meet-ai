import { drizzle } from 'drizzle-orm/neon-http';

export const db = drizzle(process.env.DATABASE_URL!);
console.log('Database connection established:', process.env.DATABASE_URL);