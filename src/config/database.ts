import { Pool } from 'pg';
import 'dotenv/config';

const databaseUrl = process.env.DATABASE_URL;

if (!databaseUrl) {
  throw new Error('Database URL not defined in .env file');
}

export const pool = new Pool({ connectionString: databaseUrl });
