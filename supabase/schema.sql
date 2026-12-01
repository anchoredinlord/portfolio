-- ============================================================
-- PORTFOLIO CMS — Supabase schema
-- Run this once in: Supabase Dashboard → SQL Editor → New query
-- ============================================================

-- ── PROJECTS ────────────────────────────────────────────────
create table if not exists public.projects (
  id              uuid primary key default gen_random_uuid(),
  title           text not null,
  description     text not null,
  long_description text,
  image_url       text,
  github_url      text,
  demo_url        text,
  category        text not null default 'Full-Stack',
  tags            text[] not null default '{}',
  features        text[] not null default '{}',
  challenges      text[] not null default '{}',
  visible         boolean not null default true,
  featured        boolean not null default false,
  sort_order      int not null default 0,
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now()
);

-- ── SKILLS ──────────────────────────────────────────────────
create table if not exists public.skills (
  id          uuid primary key default gen_random_uuid(),
  name        text not null,
  category    text not null,            -- languages | frontend | backend | tools
  level       int not null default 50,   -- 0–100
  sort_order  int not null default 0,
  created_at  timestamptz not null default now()
);

-- ── EXPERIENCE ───────────────────────────────────────────────
create table if not exists public.experience (
  id           uuid primary key default gen_random_uuid(),
  role         text not null,
  company      text not null,
  period       text not null,
  type         text not null default 'Projects',   -- Education | Projects | Freelance | Internship | Achievement
  description  text not null,
  achievements text[] not null default '{}',
  technologies text[] not null default '{}',
  sort_order   int not null default 0,
  created_at   timestamptz not null default now()
);

-- ── EDUCATION ────────────────────────────────────────────────
create table if not exists public.education (
  id           uuid primary key default gen_random_uuid(),
  degree       text not null,
  school       text not null,
  period       text not null,
  description  text,
  achievements text[] not null default '{}',
  sort_order   int not null default 0,
  created_at   timestamptz not null default now()
);

-- ── PROFILE (single row) ─────────────────────────────────────
create table if not exists public.profile (
  id            int primary key default 1 check (id = 1),  -- enforces single row
  name          text not null,
  title         text not null,
  bio           text not null,
  about         text not null,
  email         text,
  phone         text,
  location      text,
  github_url    text,
  linkedin_url  text,
  twitter_url   text,
  telegram_url  text,
  whatsapp_url  text,
  avatar_url    text,
  resume_url    text,
  updated_at    timestamptz not null default now()
);

-- ── CONTACT MESSAGES ─────────────────────────────────────────
create table if not exists public.messages (
  id          uuid primary key default gen_random_uuid(),
  name        text not null,
  email       text not null,
  subject     text not null,
  message     text not null,
  is_read     boolean not null default false,
  created_at  timestamptz not null default now()
);

-- ============================================================
-- ROW LEVEL SECURITY
--   • Anyone (anon/public) may READ published content.
--   • Only authenticated users (you, the admin) may WRITE.
--   • Anyone may SUBMIT a contact message; only admin may read them.
-- ============================================================
alter table public.projects   enable row level security;
alter table public.skills     enable row level security;
alter table public.experience enable row level security;
alter table public.education  enable row level security;
alter table public.profile     enable row level security;
alter table public.messages    enable row level security;

-- Public read of visible projects
create policy "projects_public_read" on public.projects
  for select to anon using (visible = true);
create policy "projects_admin_read_all" on public.projects
  for select to authenticated using (true);
create policy "projects_admin_write" on public.projects
  for insert to authenticated with check (true);
create policy "projects_admin_update" on public.projects
  for update to authenticated using (true) with check (true);
create policy "projects_admin_delete" on public.projects
  for delete to authenticated using (true);

-- Skills
create policy "skills_public_read" on public.skills
  for select to anon using (true);
create policy "skills_admin_write" on public.skills
  for insert to authenticated with check (true);
create policy "skills_admin_update" on public.skills
  for update to authenticated using (true) with check (true);
create policy "skills_admin_delete" on public.skills
  for delete to authenticated using (true);

-- Experience
create policy "experience_public_read" on public.experience
  for select to anon using (true);
create policy "experience_admin_write" on public.experience
  for insert to authenticated with check (true);
create policy "experience_admin_update" on public.experience
  for update to authenticated using (true) with check (true);
create policy "experience_admin_delete" on public.experience
  for delete to authenticated using (true);

-- Education
create policy "education_public_read" on public.education
  for select to anon using (true);
create policy "education_admin_write" on public.education
  for insert to authenticated with check (true);
create policy "education_admin_update" on public.education
  for update to authenticated using (true) with check (true);
create policy "education_admin_delete" on public.education
  for delete to authenticated using (true);

-- Profile: public read, admin write
create policy "profile_public_read" on public.profile
  for select to anon using (true);
create policy "profile_admin_write" on public.profile
  for insert to authenticated with check (true);
create policy "profile_admin_update" on public.profile
  for update to authenticated using (true) with check (true);

-- Messages: anyone can submit, only admin can read/delete
create policy "messages_public_insert" on public.messages
  for insert to anon with check (true);
create policy "messages_admin_read" on public.messages
  for select to authenticated using (true);
create policy "messages_admin_delete" on public.messages
  for delete to authenticated using (true);
create policy "messages_admin_update" on public.messages
  for update to authenticated using (true) with check (true);

-- ============================================================
-- SEED — current live projects so the site doesn't go empty
-- ============================================================
insert into public.projects (title, description, long_description, github_url, demo_url, category, tags, features, challenges, featured, sort_order)
values
(
  'Student Academic Record Management System',
  'A full-stack system for managing student records, grades, and attendance with role-based access control for admins, teachers, and students.',
  'Built a comprehensive academic management platform with real-time grade tracking, automated report generation, attendance management, and a multi-role authentication system.',
  'https://github.com/anchoredinlord/student-record-system',
  'https://github.com/anchoredinlord/student-record-system',
  'Full-Stack',
  array['React','Node.js','PostgreSQL','Express','JWT','Tailwind CSS'],
  array['Multi-role authentication (Admin, Teacher, Student)','Grade and attendance tracking','Automated PDF report generation','Analytics dashboard with charts'],
  array['Designed a normalized database schema for complex academic relationships','Implemented role-based access control with JWT authentication','Built automated PDF report generation for academic records'],
  true, 1
),
(
  'Inventory Tracker System',
  'A full-featured inventory management system for tracking stock levels, products, and purchase orders — with low-stock alerts and an analytics dashboard.',
  'Built with Python and FastAPI on the backend and React on the frontend. Supports product management, stock tracking, and automated reorder alerts with a reporting dashboard.',
  'https://github.com/anchoredinlord/inventory-tracker',
  'https://github.com/anchoredinlord/inventory-tracker',
  'Backend',
  array['Python','FastAPI','PostgreSQL','React','Tailwind CSS'],
  array['Product and category management','Stock level tracking and history','Automated low-stock alerts','Analytics dashboard with inventory reports'],
  array['Designed a normalized database schema for multi-category stock tracking','Built automated low-stock alert triggers','Implemented fast product lookup with query optimization'],
  true, 2
),
(
  'AI Chat Application',
  'A local AI chat application that connects Python to AI models using Ollama, enabling conversational AI responses without external API dependencies.',
  'Integrates locally hosted AI models with a Python backend via Ollama. Demonstrates AI model integration, API development, and building practical AI-powered tools.',
  'https://github.com/anchoredinlord/ai-chat-app',
  'https://github.com/anchoredinlord/ai-chat-app',
  'Backend',
  array['Python','Ollama','FastAPI','AI Integration','REST API'],
  array['Local AI model integration via Ollama','Conversational context management','FastAPI REST backend','No external AI API dependency'],
  array['Integrating locally hosted AI models with a Python application','Managing model context and conversation history','Building a clean REST API layer over the AI backend'],
  true, 3
),
(
  'E-Commerce Platform',
  'A modern e-commerce platform with product management, shopping cart, payment integration, and an admin dashboard for inventory management.',
  'Full-featured e-commerce solution covering product catalog, cart and checkout flow, payment integration, and an admin panel for managing products and orders.',
  'https://github.com/anchoredinlord/ecommerce-platform',
  'https://github.com/anchoredinlord/ecommerce-platform',
  'Full-Stack',
  array['Next.js','JavaScript','PostgreSQL','Tailwind CSS'],
  array['Product catalog with filtering','Shopping cart and checkout','Admin dashboard for product and order management','Responsive design'],
  array['Optimized database queries for fast product search and filtering','Built secure checkout and payment flow','Designed responsive UI with complex state management'],
  true, 4
),
(
  'Developer Portfolio Website',
  'This portfolio — a production-ready personal portfolio built with Next.js, TypeScript, Framer Motion, and Tailwind CSS.',
  'Showcases modern web development practices including server-side rendering, smooth animations, dark/light mode, SEO optimization, and a contact form with email integration.',
  'https://github.com/anchoredinlord',
  'https://damozemotuma.vercel.app',
  'Full-Stack',
  array['Next.js','TypeScript','Framer Motion','Tailwind CSS'],
  array['Dark / Light mode toggle','Framer Motion animations','Contact form with email integration','Responsive layout for all screen sizes'],
  array['Smooth animations without performance degradation','Accessible and SEO-optimized design','Contact form with server-side email integration'],
  false, 5
)
on conflict do nothing;
