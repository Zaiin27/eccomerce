import { PGlite } from "@electric-sql/pglite";
import { drizzle } from "drizzle-orm/pglite";

const globalForDb = globalThis as typeof globalThis & {
  __zenvocraftPglite?: PGlite;
};

export const client =
  globalForDb.__zenvocraftPglite ?? new PGlite("./.data/zenvocraft");

if (process.env.NODE_ENV !== "production") {
  globalForDb.__zenvocraftPglite = client;
}

export const db = drizzle({ client });
