# First Admin — controlled setup
Never expose a public admin-registration endpoint. Create the first admin only after D1 is bound and the site is deployed privately.

Generate a SHA-256 hash of a long unique password, then run in D1 Console:
`INSERT INTO users(username,password_hash,role,status) VALUES('your-admin-login','PASTE_HASH_HERE','admin','active');`

This starter's login uses SHA-256 for compatibility and should be upgraded to a dedicated password-hashing scheme (Argon2id/PBKDF2 with per-user salt) before production. This bootstrap is a temporary setup step; do not share the SQL/password.
