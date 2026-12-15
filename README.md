# Ilhamuddin Atal — Personal Brand Website

**ILHAMUDDIN ATAL · Web Developer · “Building Ideas Into Reality.”**
Premium bilingual (English LTR / Pashto RTL) portfolio for **ilhamuddinatal.com**.

> Status: codebase built and production-build tested locally.
> **Not deployed. Domain not connected. GitHub not pushed.** Those steps need the owner's accounts/approval (below).

## Stack

- Next.js 15 (App Router) + React 19 + TypeScript
- Tailwind CSS 4, Framer Motion, Lucide icons
- Fonts: Manrope (English), Noto Sans Arabic (Pashto)
- i18n: typed dictionary in `lib/i18n.ts` with `/en` + `/ps` routing, RTL, language cookie
  (used instead of `next-intl` for a smaller, fully typed, dependency-light setup)
- Supabase (PostgreSQL + Auth + Storage + RLS) — code + SQL included, activates via env vars
- Resend email notifications — behind env vars

## Run locally

```bash
cd ~/workspace/ilhamuddinatal-website
npm install
cp .env.example .env.local   # fill in real values when available (optional for UI preview)
npm run dev                  # http://localhost:3000  -> redirects to /en (or /ps)
```

Checks:

```bash
npm run typecheck
npm run lint
npm run build
npm run start
```

Without Supabase env vars the public site works with confirmed seed content
and `/admin` shows a locked owner-setup state. No public registration exists.

## Admin (fully editable)

`/admin` is a full CMS for the owner account (verified against `admin_roles`;
non-owners get access-denied, RLS enforces writes server-side): Profile/About
(EN+PS), Skills, Projects (approval gate), Education, Certificates, Services,
Blog, Categories, Messages (read/archive/delete), Media by URL, SEO/Language/
Website settings (key-value), live Overview counts, views Analytics, Security.
Public pages read published rows from Supabase via `lib/cms.ts` (ISR 60s) with
graceful fallback to seed content. Contact form inserts into
`contact_messages` via service role if set, else anon + public-insert policy.

**Existing projects must run `supabase/fix-policies.sql` once** (contact-form
insert policy + explicit Data API grants; idempotent).

## Content rules baked in

- Skills: **Java** and **C++** only, no percentages.
- Projects **ATAL SMART CAMPUS / ATAL PROPERTIES / ATAL FINANCE** exist only as
  draft, approval-pending records (`lib/content.ts`, SQL seed, admin). Public
  projects page shows “coming soon”. SQL constraint prevents publishing before approval.
- Certificates and blog start empty — no fakes. Draft blog posts are never public.
- No LinkedIn link and no CV download until the owner provides the real URL / PDF.
- Contact: ilhamuddinatal@gmail.com · WhatsApp +93 766 448 069 · github.com/ilhamuddinatal

## Setup steps that need the OWNER's credentials / approval

### 1. Supabase (owner account required)
1. Create a project at https://supabase.com (choose region + strong DB password; store it safely).
2. SQL Editor → paste and run `supabase/schema.sql` (tables, RLS, seed, `media` storage bucket).
3. Authentication → Providers → Email: enable. **Disable public sign-ups**
   (Authentication → Settings → “Allow new users to sign up” = OFF).
4. Authentication → Users → **Add user**: create the single owner account
   (owner email + strong password). Copy the user's UUID.
5. SQL Editor → grant owner role:
   ```sql
   insert into public.admin_roles (user_id, role) values ('PASTE-OWNER-UUID', 'owner');
   ```
6. Project Settings → API: copy Project URL, anon key, service_role key into env vars (below).

### 2. Environment variables
Copy `.env.example` → `.env.local` locally, and set the same keys in Vercel.
`SUPABASE_SERVICE_ROLE_KEY` is server-only — never commit it, never prefix with `NEXT_PUBLIC_`.

### 3. Resend (owner account required, optional but recommended)
1. Create account at https://resend.com, add domain `ilhamuddinatal.com`, add the DNS records Resend shows.
2. Create an API key → `RESEND_API_KEY`; set `RESEND_FROM_EMAIL` to a verified sender.

### 4. GitHub (owner approval required — not pushed yet)
```bash
git init && git add . && git commit -m "Ilhamuddin Atal personal website"
git branch -M main
git remote add origin https://github.com/ilhamuddinatal/<REPO-NAME>.git
git push -u origin main
```
Owner must choose/confirm the repository name first.

### 5. Vercel deploy (owner account required — not deployed yet)
1. Import the GitHub repo at https://vercel.com/new (framework preset: Next.js, defaults fine).
2. Add all env vars from `.env.example` in Project Settings → Environment Variables.
3. Deploy, then verify `/en`, `/ps`, `/admin`, contact form, and sitemap on the preview URL.

### 6. Domain ilhamuddinatal.com (registrar access required — not connected yet)
1. Vercel Project → Settings → Domains → add `ilhamuddinatal.com` and `www.ilhamuddinatal.com`.
2. At the registrar, add exactly the DNS records Vercel displays (typically an `A` record
   for `@` and a `CNAME` for `www`). Do not guess values — copy Vercel's.
3. Wait for DNS propagation + automatic HTTPS, then re-verify the site on the domain.

## Backups & security notes

- Supabase: enable scheduled backups / PITR on a paid plan, or periodically export
  (`supabase db dump`) and store the dump privately.
- RLS: public can read only published/approved/enabled rows; writes require the owner
  role; contact messages, admin roles, and analytics have no public access.
- Contact API: server validation, honeypot, basic rate limiting, service-role insert.
- Rotate any key immediately if it is ever exposed; update Vercel env vars after rotation.

## Project structure

```
app/[locale]/     public pages (en/ps): home, about, skills, projects(+detail),
                  education, certificates, services, blog(+detail), contact,
                  cv, privacy, terms, search, 404
app/admin/        owner dashboard (locked until Supabase is configured)
app/api/contact/  validated contact endpoint (Supabase + Resend)
app/sitemap.ts · app/robots.ts
components/       header/footer, UI, contact form, blog/site search, admin
lib/              i18n dictionary, seed content, Supabase clients, SEO, fonts
supabase/schema.sql   tables + RLS + seed + storage policies
public/portrait.jpg   owner portrait (150×150 source — replace with a larger photo when available)
```

## Website views counter

The public views counter (hero stats + footer) increments once per browser
session via `POST /api/views`, which calls the free third-party counter
service abacus.jasoncameron.dev (`hit/ilhamuddinatal-website/visits`);
`GET /api/views` reads the total. If the service is unreachable the UI shows
"—" rather than a fabricated number. Migrate this to Supabase analytics
once Supabase is configured.

<!-- Supabase connected 2026-12-15: admin panel active. -->
