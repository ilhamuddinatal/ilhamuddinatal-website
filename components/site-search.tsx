"use client";
import Link from "next/link";
import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { getDict, type Locale } from "@/lib/i18n";
import { languages } from "@/lib/learn";
import { EmptyState } from "@/components/ui";

export function SiteSearch({ locale }: { locale: Locale }) {
  const t = getDict(locale);
  const [q, setQ] = useState("");
  const index = useMemo(() => [
    { href: "", title: t.nav.home, text: `${t.intro} ${t.slogan}` },
    { href: "about", title: t.about.heading, text: `${t.about.p1} ${t.about.journey}` },
    { href: "skills", title: t.skills.heading, text: `Java C++ ${t.skills.java} ${t.skills.cpp}` },
    { href: "projects", title: t.projects.heading, text: t.projects.soon },
    { href: "education", title: t.education.heading, text: `${t.education.university} ${t.education.faculty} ${t.education.semester}` },
    { href: "certificates", title: t.certificates.heading, text: t.certificates.empty },
    { href: "services", title: t.services.heading, text: t.services.items.map((s) => `${s.name} ${s.desc}`).join(" ") },
    { href: "blog", title: t.blog.heading, text: t.blog.intro },
    { href: "cv", title: t.cv.heading, text: t.cv.placeholder },
    { href: "contact", title: t.contact.heading, text: "ilhamuddinatal@gmail.com WhatsApp GitHub" },
    { href: "learn", title: t.learn.heading, text: t.learn.intro },
    ...languages.map((l) => ({
      href: `learn/${l.slug}`,
      title: `${t.learn.heading}: ${l.name}`,
      text: `${l.tagline[locale]} ${l.lessons.map((x) => x.title[locale]).join(" ")}`,
    })),
  ], [t, locale]);
  const results = q.trim()
    ? index.filter((x) => `${x.title} ${x.text}`.toLowerCase().includes(q.trim().toLowerCase()))
    : index;
  return (
    <div>
      <label className="glass flex items-center gap-3 rounded-full px-5 py-3.5">
        <Search size={18} className="shrink-0 text-accent" aria-hidden />
        <span className="sr-only">{t.search.heading}</span>
        <input autoFocus value={q} onChange={(e) => setQ(e.target.value)} placeholder={t.search.placeholder}
          className="w-full bg-transparent outline-none placeholder:text-soft" />
      </label>
      <p className="mt-3 text-sm text-soft">{t.search.hint}</p>
      <div className="mt-8 grid gap-4">
        {results.length === 0
          ? <EmptyState title={t.search.noResults} text="" />
          : results.map((r) => (
            <Link key={r.href || "home"} href={`/${locale}${r.href ? `/${r.href}` : ""}`}
              className="glass block rounded-3xl p-6 transition hover:ring-1 hover:ring-accent/50">
              <span className="text-lg font-extrabold">{r.title}</span>
              <span className="mt-1 line-clamp-2 block text-soft">{r.text}</span>
            </Link>
          ))}
      </div>
    </div>
  );
}
