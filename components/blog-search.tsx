"use client";
import Link from "next/link";
import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { getDict, type Locale } from "@/lib/i18n";
import type { BlogPost } from "@/lib/content";
import { EmptyState } from "@/components/ui";

export function BlogSearch({ locale, posts, categories, tags }: {
  locale: Locale; posts: BlogPost[]; categories: string[]; tags: string[];
}) {
  const t = getDict(locale);
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("");
  const visible = useMemo(
    () => posts.filter((p) =>
      p.status === "published" && p.locale === locale &&
      (!cat || p.category === cat) &&
      (!q || `${p.title} ${p.excerpt} ${p.tags.join(" ")}`.toLowerCase().includes(q.toLowerCase()))
    ),
    [posts, q, cat, locale]
  );
  return (
    <div>
      <label className="glass flex items-center gap-3 rounded-full px-5 py-3.5">
        <Search size={18} className="shrink-0 text-accent" aria-hidden />
        <span className="sr-only">{t.blog.searchPlaceholder}</span>
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={t.blog.searchPlaceholder}
          className="w-full bg-transparent outline-none placeholder:text-soft" />
      </label>
      {categories.length > 0 && (
        <div className="mt-5 flex flex-wrap items-center gap-2">
          <span className="font-semibold text-soft">{t.blog.categories}:</span>
          {categories.map((c) => (
            <button key={c} type="button" onClick={() => setCat(cat === c ? "" : c)}
              className={`rounded-full px-4 py-1.5 text-sm font-semibold ring-1 transition ${cat === c ? "bg-accent text-navy-950" : "text-soft ring-white/20 hover:text-accent"}`}>
              {c}
            </button>
          ))}
        </div>
      )}
      {tags.length > 0 && (
        <p className="mt-3 text-sm text-soft">{t.blog.tags}: {tags.map((x) => `#${x}`).join("  ")}</p>
      )}
      <div className="mt-10">
        {visible.length === 0 ? (
          posts.filter((p) => p.status === "published" && p.locale === locale).length === 0
            ? <EmptyState title={t.blog.emptyTitle} text={t.blog.empty} />
            : <EmptyState title={t.blog.noResults} text="" />
        ) : (
          <div className="grid gap-6 sm:grid-cols-2">
            {visible.map((p) => (
              <article key={p.slug} className="glass rounded-3xl p-7">
                <p className="text-sm font-semibold text-accent">{p.category} · {p.publishedAt}</p>
                <h2 className="mt-2 text-xl font-extrabold">{p.title}</h2>
                <p className="mt-2 leading-relaxed text-soft">{p.excerpt}</p>
                <Link href={`/${locale}/blog/${p.slug}`} className="mt-4 inline-block font-bold text-accent hover:underline">
                  {t.buttons.readMore}
                </Link>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
