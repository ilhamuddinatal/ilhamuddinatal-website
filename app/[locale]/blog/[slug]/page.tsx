import { notFound } from "next/navigation";
import { isLocale, type Locale } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";
import { blogPosts } from "@/lib/content";
import { getCmsBlogPost } from "@/lib/cms";
import { PageShell } from "@/components/ui";

export const revalidate = 60;
export const dynamicParams = true;

export async function generateMetadata({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) return {};
  const cms = await getCmsBlogPost(locale as Locale, slug);
  if (cms) return pageMeta(locale, `/blog/${slug}`, cms.seo_title || cms.title, cms.seo_description || cms.excerpt || undefined);
  const post = blogPosts.find((p) => p.slug === slug && p.status === "published" && p.locale === locale);
  return post ? pageMeta(locale, `/blog/${slug}`, post.title, post.excerpt) : {};
}

export default async function BlogDetail({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale: raw, slug } = await params;
  const locale = (isLocale(raw) ? raw : "en") as Locale;
  // Drafts are never public (RLS + status filter).
  const cms = await getCmsBlogPost(locale, slug);
  const fallback = blogPosts.find((p) => p.slug === slug && p.status === "published" && p.locale === locale);
  const post = cms
    ? {
        title: cms.title,
        body: cms.body,
        tags: cms.tags ?? [],
        image: cms.featured_image_url,
        meta: (cms.published_at ?? cms.created_at ?? "").slice(0, 10),
      }
    : fallback
      ? { title: fallback.title, body: fallback.body, tags: fallback.tags, image: null, meta: `${fallback.category} · ${fallback.publishedAt}` }
      : null;
  if (!post) notFound();
  return (
    <PageShell title={post.title} intro={post.meta}>
      <article className="glass max-w-3xl rounded-3xl p-8 leading-relaxed text-soft">
        {post.image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={post.image} alt={post.title} className="mb-6 h-64 w-full rounded-2xl object-cover ring-1 ring-white/12" />
        ) : null}
        {post.body.split("\n\n").map((para, i) => <p key={i} className="mb-4 whitespace-pre-wrap">{para}</p>)}
        {post.tags.length > 0 && <p className="mt-6 text-sm">{post.tags.map((x) => `#${x}`).join("  ")}</p>}
      </article>
    </PageShell>
  );
}
