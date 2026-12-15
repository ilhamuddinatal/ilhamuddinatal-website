-- Ilhamuddin Atal — ilhamuddinatal.com
-- Run in Supabase SQL Editor. Then create the single owner auth user and
-- insert their uuid into admin_roles (see README).

create extension if not exists pgcrypto;

-- ---------- Tables ----------
create table if not exists public.admin_roles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  role text not null default 'owner' check (role in ('owner','editor')),
  created_at timestamptz not null default now()
);

create table if not exists public.profiles (
  id uuid primary key default gen_random_uuid(),
  full_name text not null, title_en text, title_ps text,
  slogan_en text, slogan_ps text, intro_en text, intro_ps text,
  about_en text, about_ps text, email text, whatsapp text, github text,
  linkedin text, portrait_url text, cv_url text,
  updated_at timestamptz not null default now()
);

create table if not exists public.skills (
  id uuid primary key default gen_random_uuid(),
  name text not null, description_en text, description_ps text,
  sort_order int not null default 0, published boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null, title text not null,
  description_en text, description_ps text,
  image_url text, technologies text[] not null default '{}',
  features_en text[] not null default '{}', features_ps text[] not null default '{}',
  status text not null default 'draft' check (status in ('draft','in_progress','completed')),
  approved boolean not null default false,
  published boolean not null default false,
  live_demo_url text, github_url text,
  sort_order int not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  -- A project can never be published before owner approval.
  constraint projects_publish_requires_approval check (not published or approved)
);

create table if not exists public.education (
  id uuid primary key default gen_random_uuid(),
  institution_en text not null, institution_ps text,
  field_en text, field_ps text, semester text,
  start_date date, end_date date, published boolean not null default true,
  sort_order int not null default 0
);

create table if not exists public.certificates (
  id uuid primary key default gen_random_uuid(),
  title_en text not null, title_ps text, issuer text, issued_on date,
  image_url text, file_url text, published boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.services (
  id uuid primary key default gen_random_uuid(),
  name_en text not null, name_ps text, description_en text, description_ps text,
  enabled boolean not null default true, sort_order int not null default 0
);

create table if not exists public.categories (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null, name_en text not null, name_ps text
);

create table if not exists public.blog_posts (
  id uuid primary key default gen_random_uuid(),
  slug text not null, locale text not null check (locale in ('en','ps')),
  title text not null, excerpt text, body text not null default '',
  category_id uuid references public.categories(id) on delete set null,
  tags text[] not null default '{}', featured_image_url text,
  status text not null default 'draft' check (status in ('draft','published')),
  seo_title text, seo_description text, published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (slug, locale)
);

create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 1 and 120),
  email text not null check (email ~ '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  subject text not null check (char_length(subject) between 1 and 200),
  message text not null check (char_length(message) between 5 and 5000),
  status text not null default 'unread' check (status in ('unread','read','archived')),
  created_at timestamptz not null default now()
);

create table if not exists public.media (
  id uuid primary key default gen_random_uuid(),
  storage_path text not null, url text, mime_type text, alt_en text, alt_ps text,
  created_at timestamptz not null default now()
);

create table if not exists public.website_settings (
  key text primary key, value jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

create table if not exists public.analytics (
  id bigint generated always as identity primary key,
  path text not null, locale text, referrer text, user_agent text,
  created_at timestamptz not null default now()
);

-- ---------- Helper ----------
create or replace function public.is_admin()
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.admin_roles where user_id = auth.uid());
$$;

-- ---------- Row Level Security ----------
alter table public.admin_roles enable row level security;
alter table public.profiles enable row level security;
alter table public.skills enable row level security;
alter table public.projects enable row level security;
alter table public.education enable row level security;
alter table public.certificates enable row level security;
alter table public.services enable row level security;
alter table public.categories enable row level security;
alter table public.blog_posts enable row level security;
alter table public.contact_messages enable row level security;
alter table public.media enable row level security;
alter table public.website_settings enable row level security;
alter table public.analytics enable row level security;

-- Public read: only published/approved/enabled content.
create policy "public read profiles" on public.profiles for select using (true);
create policy "public read published skills" on public.skills for select using (published);
create policy "public read approved published projects" on public.projects for select using (published and approved);
create policy "public read published education" on public.education for select using (published);
create policy "public read published certificates" on public.certificates for select using (published);
create policy "public read enabled services" on public.services for select using (enabled);
create policy "public read categories" on public.categories for select using (true);
create policy "public read published posts" on public.blog_posts for select using (status = 'published');
create policy "public read media" on public.media for select using (true);
create policy "public read settings" on public.website_settings for select using (true);
-- contact_messages, admin_roles, analytics: NO public access at all.

-- Owner-only writes (all tables). Service role bypasses RLS for the
-- server-side contact-form insert; anon/authenticated non-owners cannot write.
do $$
declare t text;
begin
  foreach t in array array['admin_roles','profiles','skills','projects','education',
    'certificates','services','categories','blog_posts','contact_messages',
    'media','website_settings','analytics']
  loop
    execute format('create policy "admin all %1$s" on public.%1$s for all using (public.is_admin()) with check (public.is_admin())', t);
  end loop;
end $$;

-- ---------- Seed (confirmed facts only; projects stay draft/unapproved) ----------
insert into public.profiles (full_name, title_en, title_ps, slogan_en, slogan_ps, intro_en, email, whatsapp, github)
values ('Ilhamuddin Atal','Web Developer','وېب ډیولپر','Building Ideas Into Reality.','نظرونه په حقیقت بدلول.',
  'I am Ilhamuddin Atal, a passionate Web Developer focused on building modern, innovative, and user-friendly digital solutions.',
  'ilhamuddinatal@gmail.com','+93766448069','https://github.com/ilhamuddinatal')
on conflict do nothing;

insert into public.skills (name, published, sort_order) values ('Java', true, 1), ('C++', true, 2)
on conflict do nothing;

insert into public.projects (slug, title, status, approved, published) values
  ('atal-smart-campus','ATAL SMART CAMPUS','draft',false,false),
  ('atal-properties','ATAL PROPERTIES','draft',false,false),
  ('atal-finance','ATAL FINANCE','draft',false,false)
on conflict (slug) do nothing;

insert into public.education (institution_en, institution_ps, field_en, field_ps, semester, published)
values ('Alfalah University','الفلاح پوهنتون','Computer Science','کمپیوټر ساینس','3rd Semester', true)
on conflict do nothing;

insert into public.services (name_en, name_ps, enabled, sort_order) values
  ('Website Development','د وېب‌سایټ جوړول',true,1),
  ('Responsive Web Design','ځواب ویونکی وېب ډیزاین',true,2),
  ('Frontend Development','فرنټ‌اینډ ډیولپمنټ',true,3),
  ('Web Application Development','د وېب اپلیکېشن جوړول',true,4)
on conflict do nothing;

-- Storage: create a public bucket named "media" in the dashboard, or:
insert into storage.buckets (id, name, public) values ('media','media',true)
on conflict (id) do nothing;
create policy "public read media bucket" on storage.objects for select using (bucket_id = 'media');
create policy "admin write media bucket" on storage.objects for all
  using (bucket_id = 'media' and public.is_admin())
  with check (bucket_id = 'media' and public.is_admin());

-- ---------- Fix (2026-12-15): contact insert + explicit grants ----------
-- Same content as supabase/fix-policies.sql; run that file on existing
-- projects. Idempotent.
drop policy if exists "public insert contact messages" on public.contact_messages;
create policy "public insert contact messages"
  on public.contact_messages for insert
  to anon, authenticated
  with check (
    char_length(name) between 1 and 120
    and char_length(subject) between 1 and 200
    and char_length(message) between 5 and 5000
    and status = 'unread'
  );
grant usage on schema public to anon, authenticated;
grant select on public.profiles, public.skills, public.projects, public.education,
  public.certificates, public.services, public.categories, public.blog_posts,
  public.media, public.website_settings to anon, authenticated;
grant insert on public.contact_messages to anon, authenticated;
grant select, insert, update, delete on public.admin_roles, public.profiles,
  public.skills, public.projects, public.education, public.certificates,
  public.services, public.categories, public.blog_posts, public.contact_messages,
  public.media, public.website_settings, public.analytics to authenticated;
grant usage, select on all sequences in schema public to anon, authenticated;
