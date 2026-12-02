# Zenvocraft

## Local Development

Run `npm install`, then `npm run dev`. Local development uses a persistent PGlite database under `.data/zenvocraft`; the app applies the schema and seeds the catalog when the tables are empty.

Run `npm test`, `npm run typecheck`, and `npm run lint` before submitting changes.

## Vercel Deployment

Configure `DATABASE_URL` in the Vercel project settings with a hosted PostgreSQL connection string. Keep it server-only; do not use a `NEXT_PUBLIC_` prefix. The build applies the schema, and the first catalog request seeds the demo products and reviews.

The checkout is a demo and does not process payments or request card details. Order URLs contain high-entropy bearer IDs; treat them as private. Public mutation routes have same-origin checks and per-instance throttling. Configure Vercel Firewall rate limits for `/api/checkout` and `/api/reviews` for protection across serverless instances.
"# eccomerce" 
