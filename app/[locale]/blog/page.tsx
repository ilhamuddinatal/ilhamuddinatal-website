import { getDict, isLocale, type Locale } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";
import { blogCategories, blogPosts, blogTags } from "@/lib/content";
import { PageShell } from "@/components/ui";
import { BlogSearch } from "@/components/blog-search";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return isLocale(locale) ? pageMeta(locale, "/blog", getDict(locale).blog.heading) : {};
}

export default async function Blog({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  const locale = (isLocale(raw) ? raw : "en") as Locale;
  const t = getDict(locale);
  return (
    <PageShell title={t.blog.heading} intro={t.blog.intro}>
      <BlogSearch locale={locale} posts={blogPosts} categories={blogCategories} tags={blogTags} />
    </PageShell>
  );
}
