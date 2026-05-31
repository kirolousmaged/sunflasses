# BOUTIQ Setup Guide

## Local Development

1. Install dependencies:
   ```bash
   npm install
   ```

2. Set up environment variables — copy `.env.example` to `.env.local` and fill in:
   ```
   DATABASE_URL=postgresql://...
   BLOB_READ_WRITE_TOKEN=vercel_blob_rw_...
   JWT_SECRET=your-random-secret-min-32-chars
   ```

3. Push the database schema:
   ```bash
   npm run db:push
   ```

4. Seed initial data (admin user + 8 products):
   ```bash
   npm run db:seed
   ```

5. Start development server:
   ```bash
   npm run dev
   ```

## Admin Panel

- URL: `/admin`
- Login: `admin@boutiq.com` / `admin123` (change after first login!)
- Features: Products CRUD, Orders, Customers, Analytics, Settings

## Vercel Deployment

1. Push code to GitHub
2. Connect repo to Vercel
3. Add environment variables in Vercel dashboard:
   - `DATABASE_URL` — your Neon PostgreSQL connection string
   - `BLOB_READ_WRITE_TOKEN` — your Vercel Blob token
   - `JWT_SECRET` — random string (min 32 chars)
   - `NEXT_PUBLIC_APP_URL` — your deployed URL

4. The build command is already set to `prisma generate && next build` in `vercel.json`

5. After first deployment, run the seed once via Vercel CLI:
   ```bash
   vercel env pull .env.local
   npm run db:seed
   ```

## Payment Setup

### Instapay
Update the Instapay phone number in the admin settings:
- Admin → Settings → Payments → Instapay phone number

### COD (Cash on Delivery)
Enabled by default. Orders with COD payment status start as PENDING.

## Image Upload
Product images are uploaded to Vercel Blob via the admin panel (Products → Add/Edit Product).
Images are stored at `products/` prefix in your blob store.
