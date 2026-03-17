import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import { ENV_DATABASE_URL } from "@/consts";
import { birds, oauthAccounts, sessions, users } from "@/schema";

export type DbClient = ReturnType<typeof drizzle<typeof schema>>;

const schema = { users, oauthAccounts, sessions, birds };

let pool: Pool | null = null;
let db: DbClient | null = null;

export function getDbClient(): DbClient {
	if (db) return db;

	pool = new Pool({ connectionString: ENV_DATABASE_URL });
	db = drizzle(pool, { schema });

	return db;
}

export async function closeDbClient(): Promise<void> {
	if (pool) {
		await pool.end();
		pool = null;
		db = null;
	}
}
