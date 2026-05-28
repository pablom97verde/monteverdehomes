# Monteverde Homes

Next.js 15 luxury real estate app with Supabase-backed listings, protected admin dashboard, storage uploads, SEO routes and Vercel-ready configuration.

## Stack

- Next.js 15 App Router + TypeScript
- TailwindCSS + shadcn/ui-style components
- Supabase Auth, Database and Storage
- React Hook Form + Zod
- Framer Motion, Sonner and Lucide icons

## Setup

1. Install dependencies:

```bash
npm install
```

2. Copy env vars:

```bash
cp .env.example .env.local
```

3. Create a Supabase project and paste:

```bash
NEXT_PUBLIC_SITE_URL=http://localhost:3000
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
SUPABASE_STORAGE_BUCKET=property-images
ADMIN_EMAIL=pablomonteverde97@gmail.com
```

4. Run `supabase/schema.sql` in the Supabase SQL editor.

5. In Supabase Auth, create the admin user:

- Email: `pablomonteverde97@gmail.com`
- Password: use the password provided by the project owner

6. Start local development:

```bash
npm run dev
```

## Routes

- `/` public listings, search and filters
- `/property/[id]` dynamic detail page with gallery and SEO metadata
- `/admin/login` Supabase Auth login
- `/admin/dashboard` protected CRUD dashboard

## Vercel

Set the same environment variables in Vercel. Keep `SUPABASE_SERVICE_ROLE_KEY` server-only and never expose it as a `NEXT_PUBLIC_` variable.

The public site can read properties through RLS. Admin writes are guarded by middleware/session checks and performed through server actions using the service role key.
