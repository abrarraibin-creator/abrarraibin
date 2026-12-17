# Md Abrar Raibin — Creator Hub (Cloudflare Workers + D1 + Cloudinary)

Full-fledged bilingual (**English / বাংলা**) personal website for **Md Abrar Raibin** with iOS Liquid Glass sky-blue startup UI, hidden **Double-Click Logo Admin Panel**, **Cloudflare Workers + D1 Database**, and **Cloudinary** auto-compressed media uploads.

## Deploy via GitHub + Cloudflare Workers Builds

1. **Create D1 Database in Cloudflare Dashboard**
   - Go to **Cloudflare Dashboard → Storage & Databases → D1 SQL Database → Create**.
   - Name it `abrar-site-db` and copy its **Database ID**.
   - Paste that ID into `wrangler.jsonc` (`d1_databases[0].database_id`).
   - *(Tables auto-create on the first API request, or run `npm run cf:db:remote`.)*

2. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Md Abrar Raibin website"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
   git push -u origin main
   ```

3. **Connect GitHub in Cloudflare Dashboard**
   - Go to **Compute (Workers) → Workers & Pages → Create → Import a repository**.
   - Select your GitHub repository:
     - **Build command:** `npm run build`
     - **Deploy command:** `npx wrangler deploy`
   - Deploy once, then open the Worker's **Settings → Variables and Secrets** and add:
     - `ADMIN_EMAIL` (your Gmail)
     - `ADMIN_PASSWORD` (your chosen admin password)
     - `JWT_SECRET` (any random 32+ character string)
     - `CLOUDINARY_CLOUD_NAME` (`hmojhfbu`)
     - `CLOUDINARY_API_KEY` & `CLOUDINARY_API_SECRET` (from Cloudinary Dashboard)

## Local Development

```bash
npm run dev      # Frontend on http://localhost:5173
npm run cf:dev   # Cloudflare Worker + D1 + static assets
npm run test     # Run Vitest frontend + Worker tests
npm run lint     # Run oxlint
npm run build    # Production Vite build
```
