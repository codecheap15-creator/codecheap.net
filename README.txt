CodeCheap | Node.js | Port 80

Upload the extracted contents to the root of a new GitHub repository.
Dockerfile, server.cjs and public/ must be at the root.
Coolify: Dockerfile, base /, file /Dockerfile, exposed port 80, health path /health.
No install, build or start override needed. Do not enable static hosting.
The bundled server and frontend are ready to run. No npm install is needed to deploy.
Optional local preview: node server.cjs then open http://localhost/
To change the source, install dev dependencies with npm install and run npm run build before uploading.
The bundled catalog works without credentials. Persistent admin writes and order records require Supabase with schema.sql, SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, SITE_URL and ADMIN_PASSWORD (20+ characters). Keep secrets in Coolify only. Back up any existing data before migration.
