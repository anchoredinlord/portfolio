# Damoze Motuma — Portfolio with Admin CMS

A production-ready personal portfolio website with a **private admin dashboard (CMS)** for managing all content dynamically — no code edits, no redeployment needed for content updates.

**Live site:** https://demozmoti.vercel.app  
**Admin dashboard:** https://demozmoti.vercel.app/admin/login

Built with **Next.js 16**, **TypeScript**, **Tailwind CSS v4**, **Supabase (PostgreSQL + Auth)**, and **Framer Motion**.

---

## Two Interfaces, One Application

| Interface | URL | Access |
|---|---|---|
| Public portfolio | `demozmoti.vercel.app` | Everyone |
| Private admin CMS | `demozmoti.vercel.app/admin` | Admin only (password protected) |

Changes saved in the admin dashboard reflect on the public site within 60 seconds automatically.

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
| Email | Resend (optional) |
| Deployment | Vercel |

---

## Public Portfolio Sections

- **Hero** — name, title, animated roles, bio, social links, resume download
- **About** — biography, education, stats, passion highlights
- **Skills** — categorized skill bars (Languages, Frontend, Backend, Tools)
- **Projects** — filterable project cards with GitHub and live demo links
- **Experience** — timeline with achievements and technologies
- **Contact** — validated contact form, messages saved to admin inbox

---

## Admin Dashboard (CMS)

All sections of the public portfolio are managed from the private dashboard at `/admin`:

### Profile Editor
- Update name, professional title, bio, about text
- Manage email, phone, location
- Update all social media links (GitHub, LinkedIn, Twitter, Telegram, WhatsApp)
- Set avatar image URL and resume download URL

### Projects Manager
- Add, edit, delete projects
- Toggle visibility (show/hide on public site)
- Set featured status and display order
- Manage GitHub repo links and live demo URLs
- Add technologies, features, and challenges per project

### Skills Manager
- Add, edit, delete skills
- Organize into categories: Programming Languages, Frontend, Backend, Dev Tools
- Set proficiency level (0–100) and display order

### Experience Manager
- Add, edit, delete experience entries
- Types: Education, Projects, Freelance, Internship, Achievement
- Manage achievements list and technologies per entry

### Education Manager
- Add, edit, delete qualifications
- Manage degree, school, period, description, highlights

### Messages Inbox
- All contact form submissions saved here automatically
- Read / unread status
- Message detail view with reply-by-email button
- Delete messages

---

## Security Model

| Layer | Protection |
|---|---|
| Next.js 16 Proxy | Redirects unauthenticated users away from `/admin` |
| Server-side layout guard | Every admin page independently verifies the session |
| Supabase Row Level Security | Database enforces read-only for public, write requires auth |
| Supabase Auth | Passwords managed entirely in Supabase — never in code |

The admin URL is not hidden, but without the correct password nothing is accessible. Even if the UI were bypassed, the database refuses all writes from unauthenticated requests.

---

## Project Structure

```
src/
├── app/
│   ├── admin/                  # Private CMS
│   │   ├── (dash)/             # Protected route group
│   │   │   ├── page.tsx        # Dashboard overview
│   │   │   ├── profile/        # Profile editor
│   │   │   ├── projects/       # Projects CRUD
│   │   │   ├── skills/         # Skills manager
│   │   │   ├── experience/     # Experience CRUD
│   │   │   ├── education/      # Education CRUD
│   │   │   └── messages/       # Messages inbox
│   │   └── login/              # Admin login page
│   ├── api/
│   │   ├── admin/login/        # Server-side auth proxy
│   │   └── contact/            # Contact form handler
│   └── page.tsx                # Public portfolio
├── components/
│   ├── admin/                  # Dashboard UI components
│   │   ├── AdminShell.tsx      # Sidebar + mobile drawer
│   │   ├── ProfileForm.tsx     # Profile editor form
│   │   ├── ProjectForm.tsx     # Project add/edit form
│   │   ├── ProjectsTable.tsx   # Projects list with actions
│   │   ├── SkillsManager.tsx   # Skills CRUD UI
│   │   ├── ExperienceForm.tsx  # Experience form
│   │   ├── ExperienceList.tsx  # Experience list
│   │   ├── EducationForm.tsx   # Education form
│   │   ├── EducationList.tsx   # Education list
│   │   └── MessagesInbox.tsx   # Messages inbox UI
│   ├── layout/
│   │   ├── Navbar.tsx          # Sticky navbar (profile-driven)
│   │   └── Footer.tsx          # Footer (profile-driven)
│   ├── sections/               # All public portfolio sections
│   └── ui/                     # Shared UI primitives
└── lib/
    ├── admin/actions.ts        # Server actions (all CRUD)
    ├── content.ts              # Public content layer (DB + fallback)
    ├── data.ts                 # Static fallback data
    └── supabase/               # Server + browser Supabase clients
supabase/
├── schema.sql                  # Tables, RLS policies, seed projects
├── seed-content.sql            # Skills, experience, education, profile
├── add-edumate.sql             # EduMate AI project + E-Commerce URL
└── dedupe.sql                  # Deduplication utility
```

---

## Local Setup

### 1. Clone and install

```bash
git clone https://github.com/anchoredinlord/portfolio.git
cd portfolio
npm install --legacy-peer-deps
```

### 2. Create a Supabase project

Go to [supabase.com](https://supabase.com) → New project, then:

- **SQL Editor** → run `supabase/schema.sql`
- **SQL Editor** → run `supabase/seed-content.sql`
- **Authentication → Users → Add user** → your email + password → check "Auto Confirm User"

### 3. Environment variables

```bash
cp .env.example .env
```

Fill in `.env`:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
RESEND_API_KEY=your-resend-key        # optional — for email notifications
CONTACT_EMAIL=your@email.com          # optional
```

### 4. Run dev server

```bash
npm run dev
```

- Public portfolio: http://localhost:3000
- Admin login: http://localhost:3000/admin/login

---

## Deployment (Vercel)

1. Push to GitHub and import repo at [vercel.com](https://vercel.com)
2. Add environment variables in Vercel project settings:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
3. Redeploy to apply env vars
4. Supabase → **Authentication → URL Configuration** → set Site URL to your live domain

---

## Projects

| Project | Category | Live |
|---|---|---|
| EduMate AI | AI / Telegram Bot | [t.me/EduMateAI_bot](https://t.me/EduMateAI_bot) |
| E-Commerce Platform | Full-Stack | [gabaa.vercel.app](https://gabaa.vercel.app) |
| Student Academic Record System | Full-Stack | GitHub |
| Inventory Tracker System | Backend | GitHub |
| AI Chat Application | Backend / AI | GitHub |
| Developer Portfolio | Full-Stack | [demozmoti.vercel.app](https://demozmoti.vercel.app) |

---

## About

**Damoze Motuma** — Software Engineering student at Haramaya University (2024–2028).  
Focused on full-stack development, backend engineering, database systems, and AI integration.

- Portfolio: [demozmoti.vercel.app](https://demozmoti.vercel.app)
- GitHub: [github.com/anchoredinlord](https://github.com/anchoredinlord)
- LinkedIn: [linkedin.com/in/damozemotuma](https://linkedin.com/in/damozemotuma)
- Email: damozemotumaguyasa@gmail.com
