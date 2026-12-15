import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import type { Locale } from "@/lib/i18n";

// Server-side CMS reads from Supabase (anon/publishable key + RLS: only
// published/approved rows are visible). Every helper fails soft: when
// Supabase is unconfigured, unreachable, or a table is empty, callers fall
// back to the static seed content in lib/content.ts / lib/profile.ts.

export type CmsProfile = {
  id: string; full_name: string; title_en: string | null; title_ps: string | null;
  slogan_en: string | null; slogan_ps: string | null; intro_en: string | null;
  intro_ps: string | null; about_en: string | null; about_ps: string | null;
  email: string | null; whatsapp: string | null; github: string | null;
  linkedin: string | null; portrait_url: string | null; cv_url: string | null;
};
export type CmsSkill = { id: string; name: string; description_en: string | null; description_ps: string | null; sort_order: number };
export type CmsProject = {
  id: string; slug: string; title: string; description_en: string | null; description_ps: string | null;
  image_url: string | null; technologies: string[]; features_en: string[]; features_ps: string[];
  status: string; live_demo_url: string | null; github_url: string | null; sort_order: number;
};
export type CmsEducation = {
  id: string; institution_en: string; institution_ps: string | null; field_en: string | null;
  field_ps: string | null; semester: string | null; start_date: string | null; end_date: string | null; sort_order: number;
};
export type CmsCertificate = {
  id: string; title_en: string; title_ps: string | null; issuer: string | null;
  issued_on: string | null; image_url: string | null; file_url: string | null;
};
export type CmsService = { id: string; name_en: string; name_ps: string | null; description_en: string | null; description_ps: string | null; sort_order: number };
export type CmsCategory = { id: string; slug: string; name_en: string; name_ps: string | null };
export type CmsBlogPost = {
  id: string; slug: string; locale: string; title: string; excerpt: string | null; body: string;
  category_id: string | null; tags: string[]; featured_image_url: string | null;
  seo_title: string | null; seo_description: string | null; published_at: string | null; created_at: string;
};

function client(): SupabaseClient | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return null;
  return createClient(url, key, { auth: { persistSession: false } });
}

async function safe<T>(run: (sb: SupabaseClient) => PromiseLike<{ data: T | null; error: unknown }>): Promise<T | null> {
  const sb = client();
  if (!sb) return null;
  try {
    const result = await Promise.race([
      run(sb),
      new Promise<never>((_, reject) => setTimeout(() => reject(new Error("cms timeout")), 3500)),
    ]);
    if (result.error) return null;
    return result.data;
  } catch {
    return null;
  }
}

export const pick = (locale: Locale, en: string | null | undefined, ps: string | null | undefined) =>
  (locale === "ps" ? ps || en : en || ps) || "";

export async function getCmsProfile(): Promise<CmsProfile | null> {
  const rows = await safe<CmsProfile[]>((sb) =>
    sb.from("profiles").select("*").order("updated_at", { ascending: false }).limit(1));
  return rows?.[0] ?? null;
}
export async function getCmsSkills(): Promise<CmsSkill[]> {
  return (await safe<CmsSkill[]>((sb) =>
    sb.from("skills").select("id,name,description_en,description_ps,sort_order")
      .eq("published", true).order("sort_order"))) ?? [];
}
export async function getCmsProjects(): Promise<CmsProject[]> {
  // RLS already restricts to published+approved; filters repeated for safety.
  return (await safe<CmsProject[]>((sb) =>
    sb.from("projects").select("*").eq("published", true).eq("approved", true).order("sort_order"))) ?? [];
}
export async function getCmsEducation(): Promise<CmsEducation[]> {
  return (await safe<CmsEducation[]>((sb) =>
    sb.from("education").select("*").eq("published", true).order("sort_order"))) ?? [];
}
export async function getCmsCertificates(): Promise<CmsCertificate[]> {
  return (await safe<CmsCertificate[]>((sb) =>
    sb.from("certificates").select("*").eq("published", true).order("created_at", { ascending: false }))) ?? [];
}
export async function getCmsServices(): Promise<CmsService[]> {
  return (await safe<CmsService[]>((sb) =>
    sb.from("services").select("*").eq("enabled", true).order("sort_order"))) ?? [];
}
export async function getCmsCategories(): Promise<CmsCategory[]> {
  return (await safe<CmsCategory[]>((sb) => sb.from("categories").select("*").order("name_en"))) ?? [];
}
export async function getCmsBlogPosts(locale: Locale): Promise<CmsBlogPost[]> {
  return (await safe<CmsBlogPost[]>((sb) =>
    sb.from("blog_posts").select("*").eq("status", "published").eq("locale", locale)
      .order("published_at", { ascending: false, nullsFirst: false }))) ?? [];
}
export async function getCmsBlogPost(locale: Locale, slug: string): Promise<CmsBlogPost | null> {
  const rows = await safe<CmsBlogPost[]>((sb) =>
    sb.from("blog_posts").select("*").eq("status", "published").eq("locale", locale).eq("slug", slug).limit(1));
  return rows?.[0] ?? null;
}
export async function getCmsSettings(): Promise<Record<string, unknown>> {
  const rows = await safe<{ key: string; value: unknown }[]>((sb) =>
    sb.from("website_settings").select("key,value"));
  const out: Record<string, unknown> = {};
  for (const r of rows ?? []) out[r.key] = r.value;
  return out;
}
