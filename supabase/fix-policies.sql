-- ATAL website — policy/grant fix. Run once in Supabase SQL Editor.
-- Safe to re-run (idempotent). Fixes:
--  1) Contact form: visitors may INSERT a message (but never read any).
--  2) Explicit Data API grants so anon/authenticated roles can use the
--     tables through RLS (in case auto-grant was off when schema ran).

-- 1) Public contact-form insert (column checks validate the content).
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

-- 2) Grants (RLS still decides which rows each role can see/change).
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
