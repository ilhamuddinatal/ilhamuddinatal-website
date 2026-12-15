import { notFound } from "next/navigation";
import { isLocale } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";
import { blogPosts } from "@/lib/content";
import { PageShell } from "@/components/ui";

export async function generateMetadata({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug && p.status === "published" && p.locale === locale);
  return post && isLocale(locale) ? pageMeta(locale, `/blog/${slug}`, post.title, post.excerpt) : {};
}

export default async function BlogDetail({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  // Drafts are never public.
  const post = blogPosts.find((p) => p.slug === slug && p.status === "published" && p.locale === locale);
  if (!post) notFound();
  return (
    <PageShell title={post.title} intro={`${post.category} · ${post.publishedAt}`}>
      <article className="glass max-w-3xl rounded-3xl p-8 leading-relaxed text-soft">
        {post.body.split("\n\n").map((para, i) => <p key={i} className="mb-4">{para}</p>)}
        <p className="mt-6 text-sm">{post.tags.map((x) => `#${x}`).join("  ")}</p>
      </article>
    </PageShell>
  );
}
