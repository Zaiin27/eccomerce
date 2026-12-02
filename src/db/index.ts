import { PGlite } from "@electric-sql/pglite";
import { drizzle as drizzlePglite } from "drizzle-orm/pglite";
import { drizzle as drizzlePostgres } from "drizzle-orm/node-postgres";
import { Pool } from "pg";

const globalForDb = globalThis as typeof globalThis & {
  __zenvocraftPglite?: PGlite;
  __zenvocraftPostgresPool?: Pool;
};

const databaseUrl = process.env.DATABASE_URL;

if (process.env.VERCEL && !databaseUrl) {
  throw new Error(
    "DATABASE_URL is required in production. Add a hosted PostgreSQL URL to the Vercel project environment variables.",
  );
}

let db: ReturnType<typeof drizzlePglite> | ReturnType<typeof drizzlePostgres>;

if (databaseUrl) {
  const pool =
    globalForDb.__zenvocraftPostgresPool ??
    new Pool({
      connectionString: databaseUrl,
      max: 1,
      idleTimeoutMillis: 10_000,
      connectionTimeoutMillis: 5_000,
    });
  globalForDb.__zenvocraftPostgresPool = pool;
  db = drizzlePostgres(pool);
} else {
  const client =
    globalForDb.__zenvocraftPglite ?? new PGlite("./.data/zenvocraft");
  globalForDb.__zenvocraftPglite = client;
  db = drizzlePglite({ client });
}

export { db };
