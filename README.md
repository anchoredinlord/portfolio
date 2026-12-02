# Damoze Motuma — Portfolio with Admin CMS

A production-ready personal portfolio website with a **private admin dashboard** for managing all content without touching code.

Built with **Next.js 16**, **TypeScript**, **Tailwind CSS v4**, **Supabase**, and **Framer Motion**.

---

## What This Is

Two interfaces in one application:

| Interface | Who sees it | What it does |
|---|---|---|
| **Public portfolio** | Everyone | Shows projects, skills, experience, contact |
| **Private admin** (`/admin`) | Only you | Manage all portfolio content via a CMS |

Changes made in the admin dashboard reflect on the public site within 60 seconds — no code edits, no redeployment needed.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 16 (App Router, Turbopack) |
| Language | TypeScript |
| Styling | Tailwind CSS v4 |
| Database | Supabase (PostgreSQL) |
| Auth | Supabase Auth + encrypted cookie sessions |
| Animations | Framer Motion |
| Forms | React Hook Form + Zod |
| Email | Resend |
| Deployment | Vercel |

---

## Admin Dashboard Features

- **Profile editor** — name, bio, title, contact info, social links
- **Projects** — full CRUD: add, edit, delete, toggle visibility, reorder
- **Skills** — manage by category (Languages, Frontend, Backend, Tools) with proficiency levels
- **Experience** — timeline entries with achievements and technologies
- **Education** — qualifications and highlights
- **Messages inbox** — contact form submissions with read/unread status and reply-by-email

---

## Security

- Routes protected by Next.js 16 Proxy (middleware) + server-side session checks
- Passwords managed entirely by Supabase Auth — never stored in code
- PostgreSQL Row Level Security: public read-only, authenticated-only writes
- Contact message submissions: anyone can send, only admin can read
- Zero secrets in the codebase

---

## Project Structure

```
src/
├── app/
│   ├── admin/           # Private CMS (login, dashboard, CRUD pages)
│   ├── api/
│   │   ├── admin/       # Server-side auth proxy
│   │   └── contact/     # Contact form handler
│   └── page.tsx         # Public portfolio (fetches from DB)
├── components/
│   ├── admin/           # Dashboard UI components
│   ├── layout/          # Navbar, Footer
│   ├── sections/        # Hero, About, Skills, Projects, Experience...
│   └── ui/              # Shared UI primitives
└── lib/
    ├── admin/actions.ts  # Server actions (CRUD)
    ├── content.ts        # Public content layer (DB + static fallback)
    ├── data.ts           # Static fallback data
    └── supabase/         # Server + browser clients
supabase/
    ├── schema.sql        # Tables + RLS policies + seed
    └── seed-content.sql  # Skills, experience, education, profile
```

---

## Local Setup

### 1. Install dependencies

```bash
npm install --legacy-peer-deps
```

### 2. Create a Supabase project

Go to [supabase.com](https://supabase.com), create a free project, then:

- Run `supabase/schema.sql` in the SQL Editor
- Run `supabase/seed-content.sql` in the SQL Editor
- Create an admin user: **Authentication → Users → Add user**

### 3. Configure environment variables

```bash
cp .env.example .env
```

Fill in `.env`:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
RESEND_API_KEY=your-resend-key        # optional
CONTACT_EMAIL=your@email.com
```

### 4. Run the dev server

```bash
npm run dev
```

- Public site: [http://localhost:3000](http://localhost:3000)
- Admin login: [http://localhost:3000/admin/login](http://localhost:3000/admin/login)

---

## Deployment (Vercel)

1. Push to GitHub and import the repo in [vercel.com](https://vercel.com)
2. Add `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` as environment variables
3. Deploy — Vercel builds and serves it automatically

In Supabase: **Authentication → URL Configuration → Site URL** → set to your production domain.

---

## About Me

**Damoze Motuma** — Software Engineering student at Haramaya University (2024–2028).  
Focused on full-stack development, backend engineering, database systems, and AI integration.

- GitHub: [github.com/anchoredinlord](https://github.com/anchoredinlord)
- LinkedIn: [linkedin.com/in/damozemotuma](https://linkedin.com/in/damozemotuma)
- Email: damozemotumaguyasa@gmail.com
