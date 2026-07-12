# Future Portfolio

A future-proof portfolio with a cinematic 3D hero, modern motion design, and a password-protected admin panel to manage vlogs, skills, testimonials, and blog posts.

## Features

- **Public site**: 3D WebGL hero, skills grid, vlogs, testimonials, blog
- **Admin CMS** at `/admin` — CRUD for all content types
- **Rich text editor** (Tiptap) with YouTube/Vimeo embeds and file attachments
- **Auth** via NextAuth credentials (single admin account)
- **Uploads**: local filesystem in dev, Uploadthing in production (when configured)

## Quick start

```bash
# Install dependencies
npm install

# Copy environment variables
cp .env.example .env
# Edit .env — set ADMIN_EMAIL, ADMIN_PASSWORD, NEXTAUTH_SECRET

# Create database and seed sample content
npm run db:push
npm run db:seed

# Start dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) for the public site.

Admin login: [http://localhost:3000/admin/login](http://localhost:3000/admin/login) — use the credentials from `.env`.

## Environment variables

| Variable | Required | Description |
|----------|----------|-------------|
| `DATABASE_URL` | Yes | SQLite locally (`file:./dev.db`), PostgreSQL in production |
| `NEXTAUTH_URL` | Yes | App URL (e.g. `http://localhost:3000`) |
| `NEXTAUTH_SECRET` | Yes | Random secret for session encryption |
| `ADMIN_EMAIL` | Yes | Admin login email |
| `ADMIN_PASSWORD` | Yes | Admin login password (plain text or bcrypt hash) |
| `NEXT_PUBLIC_CONTACT_EMAIL` | No | Contact button email on home page |
| `UPLOADTHING_TOKEN` | No | Enables cloud file uploads (required for production) |

## Admin panel

| Route | Purpose |
|-------|---------|
| `/admin` | Dashboard with content counts |
| `/admin/vlogs` | Manage video logs (YouTube/Vimeo embeds) |
| `/admin/skills` | Manage skills with proficiency levels |
| `/admin/testimonials` | Manage client testimonials |
| `/admin/blog` | Manage blog posts with rich text editor |

## File uploads

- **Local dev** (no `UPLOADTHING_TOKEN`): files save to `public/uploads/`
- **Production** (with `UPLOADTHING_TOKEN`): files upload to Uploadthing cloud storage

Get a token at [uploadthing.com](https://uploadthing.com) and add it to your environment.

## Deploy to Vercel

1. Push the repo to GitHub
2. Import the project in Vercel
3. Add a PostgreSQL database (Neon, Supabase, or Vercel Postgres)
4. Set environment variables:

```
DATABASE_URL=postgresql://...
NEXTAUTH_URL=https://your-domain.vercel.app
NEXTAUTH_SECRET=<random-32-char-string>
ADMIN_EMAIL=your@email.com
ADMIN_PASSWORD=<secure-password>
UPLOADTHING_TOKEN=<from-uploadthing-dashboard>
NEXT_PUBLIC_CONTACT_EMAIL=your@email.com
```

5. Update `prisma/schema.prisma` datasource to `postgresql` (or use a separate prod schema)
6. Run migrations on deploy:

```bash
npx prisma db push
npm run db:seed   # optional, for initial content
```

> **Note**: SQLite works for local development only. Vercel's serverless environment requires PostgreSQL for the database and Uploadthing (or similar) for file storage.

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Production build |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |
| `npm run db:push` | Push Prisma schema to database |
| `npm run db:seed` | Seed sample content |
| `npm run db:studio` | Open Prisma Studio |

## Tech stack

- Next.js 15 (App Router)
- React Three Fiber + drei (3D hero)
- Framer Motion + GSAP (animations)
- Tailwind CSS + shadcn/ui
- Prisma + SQLite/PostgreSQL
- NextAuth.js
- Tiptap (rich text)
- Uploadthing (file storage)
