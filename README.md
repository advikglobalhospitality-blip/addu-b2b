# Addu B2B Marketplace (Cloudflare Pages)

## Structure
- `public/` static frontend
- `functions/api/` Cloudflare Pages Functions (API routes)
- `schema.sql` D1 database schema

## GitHub → Cloudflare Pages
1. Upload the contents of this project to GitHub repo `addu-b2b` (extract ZIP first; upload folders/files, not ZIP).
2. Cloudflare Pages → Create project → Connect to Git → choose `addu-b2b`.
3. Framework preset: None. Build command: `npm run build`. Build output: `public`.
4. Create D1 database. Run `schema.sql` in D1 Console.
5. Pages → Settings → Functions → D1 database bindings: variable name `DB`, select your D1 database.
6. Pages → Settings → Variables and Secrets: add `SESSION_SECRET` as a secret (use a long random string).
7. Deploy.

## Important setup/security
This is a starter, not production-audited. Do not add real customer data or accept payments until testing and security review are complete. UTR is submitted for manual review; it is not auto-confirmed by the app.
First admin must be created through a controlled one-time bootstrap in D1. See `admin-bootstrap.md`.
