import { loadEnvConfig } from "@next/env";
import { defineConfig } from "drizzle-kit";

loadEnvConfig(process.cwd());

const databaseUrl = process.env.DATABASE_URL;

if (process.env.VERCEL && !databaseUrl) {
  throw new Error(
    "DATABASE_URL is required on Vercel. Add a hosted PostgreSQL connection string to the project environment variables.",
  );
}

export default defineConfig({
  dialect: "postgresql",
  schema: "./src/db/schema.ts",
  ...(databaseUrl
    ? { dbCredentials: { url: databaseUrl } }
    : {
        driver: "pglite",
        dbCredentials: { url: "./.data/zenvocraft" },
      }),
});