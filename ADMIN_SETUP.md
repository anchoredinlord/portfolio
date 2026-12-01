# Portfolio Admin — Setup Guide

This adds a private CMS to your public portfolio. Follow these steps **once** to connect it to Supabase.

## 1. Create a Supabase project

1. Go to https://supabase.com → **New project**
2. Name it (e.g. `portfolio-cms`), pick a region close to you, set a strong database password
3. Wait ~2 minutes for provisioning

## 2. Run the database schema

1. In your Supabase dashboard, open **SQL Editor** → **New query**
2. Open `supabase/schema.sql` from this repo, copy **everything**, paste it into the editor
3. Click **Run**. This creates all tables, Row Level Security policies, and seeds your 5 current projects.

## 3. Create the admin user (you)

1. In the dashboard, open **Authentication** → **Users** → **Add user**
2. Email: `damozemotumaguyasa@gmail.com`
3. Choose **Generate a password** or set your own strong password
4. Check **Auto Confirm User**
5. Click **Create user**

Your password never appears in the code or this repo — it lives only in Supabase.

## 4. Connect the app

1. In the dashboard, open **Project Settings** → **API**
2. Copy the **Project URL** and the **anon public** key
3. Create a `.env` file in the project root (already templated in `.env.example`):

   ```
   NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ...
   ```

4. Restart the dev server: `npm run dev`

## 5. Log in

- Local: http://localhost:3000/admin/login
- Production: https://your-domain.com/admin/login

Sign in with your email and the password you set in step 3.

## 6. Deploy to Vercel

In your Vercel project settings → **Environment Variables**, add the same two
`NEXT_PUBLIC_SUPABASE_*` variables, then redeploy.

> In the Supabase dashboard under **Authentication → URL Configuration**, set
> **Site URL** to your production domain so auth redirects work.

## Security model

- Anyone (public) can **read** published content, nothing else
- Only authenticated users can **write** — enforced by Postgres Row Level Security, not just the UI
- Contact messages: anyone can submit, only you can read them
- The admin session lives in an encrypted, HTTP-only cookie
- The service-role key is never used or stored in this codebase
