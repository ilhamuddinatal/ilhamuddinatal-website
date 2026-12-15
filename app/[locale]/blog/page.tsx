import { getDict, isLocale, type Locale } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";
import { blogPosts, type BlogPost } from "@/lib/content";
import { getCmsBlogPosts, getCmsCategories, pick } from "@/lib/cms";
import { PageShell } from "@/components/ui";
import { BlogSearch } from "@/components/blog-search";

export const revalidate = 60;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return isLocale(locale) ? pageMeta(locale, "/blog", getDict(locale).blog.heading) : {};
}

export default async function Blog({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  const locale = (isLocale(raw) ? raw : "en") as Locale;
  const t = getDict(locale);
  const [cmsPosts, cmsCategories] = await Promise.all([
    getCmsBlogPosts(locale),
    getCmsCategories(),
  ]);
  const categoryName = new Map(cmsCategories.map((c) => [c.id, pick(locale, c.name_en, c.name_ps)]));
  const posts: BlogPost[] = cmsPosts.length > 0
    ? cmsPosts.map((p) => ({
        slug: p.slug,
        locale,
        title: p.title,
        excerpt: p.excerpt ?? "",
        body: p.body,
        category: (p.category_id && categoryName.get(p.category_id)) || "",
        tags: p.tags ?? [],
        publishedAt: (p.published_at ?? p.created_at ?? "").slice(0, 10),
        status: "published" as const,
      }))
    : blogPosts;
  const categories = [...new Set(posts.map((p) => p.category).filter(Boolean))];
  const tags = [...new Set(posts.flatMap((p) => p.tags))];
  return (
    <PageShell title={t.blog.heading} intro={t.blog.intro}>
      <BlogSearch locale={locale} posts={posts} categories={categories} tags={tags} />
    </PageShell>
  );
}
