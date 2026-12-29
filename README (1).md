# Addu B2B Lead Marketplace

Starter project for an IndiaMART-style lead marketplace.

## Included
- Cloudflare Pages static frontend
- Cloudflare Pages Functions API starter
- Cloudflare D1 SQL schema
- Admin-created sellers/leads, lead assignment and payment verification workflow (API starter)
- Seller dashboard UI starter

## Important
This is a starter source project, not a deployed or production-audited service. Before accepting real payments or customer data, configure secrets, test all flows, add rate limits/CSRF protections, and review security.

## Setup
1. Create a Cloudflare account.
2. Create a D1 database named `addu-b2b-db`.
3. Run `schema.sql` in the D1 console.
4. Edit `wrangler.toml` and put your D1 database ID in `database_id`.
5. Install Node.js, then run `npm install`.
6. For local preview, run `npm run dev`.
7. Deploy with `npm run deploy` after linking/configuring Cloudflare.

The first admin must be created securely through the database or a private setup process. Do not use a public default admin password.
