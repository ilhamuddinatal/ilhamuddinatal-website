"use client";
import Link from "next/link";
import { useEffect, useMemo, useState, type ReactNode } from "react";
import { BookOpen, Check, ChevronDown, Copy, Search } from "lucide-react";
import { getDict, type Locale } from "@/lib/i18n";
import type { Bilingual, LearnCategory } from "@/lib/learn";

/** Lightweight summaries so lesson bodies never ship to the client. */
export interface LanguageSummary {
  slug: string; name: string; tagline: Bilingual; color: string;
  category: LearnCategory; lessonCount: number;
}
export interface LessonNavData {
  slug: string;
  lessons: { slug: string; title: Bilingual }[];
}
import { Reveal } from "@/components/ui";
import { ConfettiBurst } from "@/components/effects";

const CATEGORIES: LearnCategory[] = ["web", "programming", "data", "mobile", "systems"];

export function LanguageCard({ language, locale }: { language: LanguageSummary; locale: Locale }) {
  const t = getDict(locale);
  return (
    <Link
      href={`/${locale}/learn/${language.slug}`}
      className="group glass relative block h-full overflow-hidden rounded-3xl p-6 transition duration-300 hover:-translate-y-1.5 hover:ring-1 hover:ring-accent/50"
    >
      <span
        className="absolute -end-10 -top-10 size-28 rounded-full opacity-25 blur-2xl transition group-hover:opacity-45"
        style={{ background: language.color }}
        aria-hidden
      />
      <span
        className="relative grid size-14 place-items-center rounded-2xl text-lg font-extrabold text-navy-950"
        style={{ background: `linear-gradient(140deg, ${language.color}, ${language.color}99)` }}
        dir="ltr"
        aria-hidden
      >
        {language.name.replace(/[^A-Za-z#+]/g, "").slice(0, 2)}
      </span>
      <p className="relative mt-4 text-xl font-extrabold" dir="ltr">{language.name}</p>
      <p className="relative mt-1.5 min-h-10 text-sm leading-relaxed text-soft">{language.tagline[locale]}</p>
      <p className="relative mt-4 flex items-center gap-2 text-sm font-bold text-accent">
        <BookOpen size={15} aria-hidden />
        <span dir="ltr">{language.lessonCount}</span> {t.learn.lessons}
      </p>
    </Link>
  );
}

export function LearnGrid({ languages, locale }: { languages: LanguageSummary[]; locale: Locale }) {
  const t = getDict(locale);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<LearnCategory | "all">("all");

  const filtered = useMemo(
    () =>
      languages.filter(
        (l) =>
          (category === "all" || l.category === category) &&
          l.name.toLowerCase().includes(query.trim().toLowerCase())
      ),
    [languages, query, category]
  );

  return (
    <div>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <label className="glass flex flex-1 items-center gap-3 rounded-full px-5 py-3">
          <Search size={17} className="shrink-0 text-accent" aria-hidden />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.learn.searchPlaceholder}
            className="w-full bg-transparent outline-none placeholder:text-soft/70"
            type="search"
          />
        </label>
        <div className="flex flex-wrap gap-2">
          {(["all", ...CATEGORIES] as const).map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCategory(c)}
              aria-pressed={category === c}
              className={`rounded-full px-4 py-2 text-sm font-bold transition ${
                category === c ? "bg-accent text-navy-950" : "bg-white/5 text-soft ring-1 ring-white/15 hover:text-accent"
              }`}
            >
              {c === "all" ? t.learn.all : t.learn.categories[c]}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <p className="glass mt-10 rounded-3xl p-10 text-center text-soft">{t.learn.noResults}</p>
      ) : (
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((language, i) => (
            <Reveal key={language.slug} delay={Math.min(i * 0.04, 0.3)}>
              <LanguageCard language={language} locale={locale} />
            </Reveal>
          ))}
        </div>
      )}
    </div>
  );
}

export function CodeBlock({ code, title, locale }: { code: string; title: string; locale: Locale }) {
  const t = getDict(locale);
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard unavailable */
    }
  };
  return (
    <div className="w-full min-w-0 max-w-full overflow-hidden rounded-2xl ring-1 ring-white/12">
      <div className="flex items-center justify-between bg-navy-800 px-4 py-2.5">
        <span className="flex items-center gap-2 text-sm font-bold text-soft">
          <span className="flex gap-1.5" aria-hidden>
            <span className="size-2.5 rounded-full bg-red-400/80" />
            <span className="size-2.5 rounded-full bg-yellow-400/80" />
            <span className="size-2.5 rounded-full bg-green-400/80" />
          </span>
          {title}
        </span>
        <button
          type="button"
          onClick={copy}
          className="inline-flex items-center gap-1.5 rounded-full bg-white/5 px-3 py-1 text-xs font-bold text-soft transition hover:text-accent"
        >
          {copied ? <Check size={13} aria-hidden /> : <Copy size={13} aria-hidden />}
          {copied ? t.learn.copied : t.learn.copy}
        </button>
      </div>
      <pre dir="ltr" className="max-w-full overflow-x-auto bg-[#050d18] p-4 text-start text-[13px] leading-relaxed text-cyan-100 sm:text-sm">
        <code>{code}</code>
      </pre>
    </div>
  );
}

export function Exercise({ question, answer, locale }: { question: string; answer: string; locale: Locale }) {
  const t = getDict(locale);
  const [open, setOpen] = useState(false);
  return (
    <div className="min-w-0 max-w-full break-words rounded-2xl bg-accent/8 p-5 ring-1 ring-accent/30">
      <p className="font-bold text-accent">{t.learn.exercise}</p>
      <p className="mt-2 leading-relaxed">{question}</p>
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-accent px-4 py-1.5 text-sm font-bold text-navy-950 transition hover:brightness-110"
      >
        {open ? t.learn.hideAnswer : t.learn.showAnswer}
        <ChevronDown size={15} className={`transition ${open ? "rotate-180" : ""}`} aria-hidden />
      </button>
      {open && (
        <div className="mt-4 whitespace-pre-wrap rounded-xl bg-navy-950/70 p-4 leading-relaxed text-soft" dir="auto">
          {answer}
        </div>
      )}
    </div>
  );
}

const progressKey = (language: string) => `atal-learn-progress-${language}`;

export function useProgress(language: string): [string[], (lesson: string, done: boolean) => void] {
  const [done, setDone] = useState<string[]>([]);
  useEffect(() => {
    try {
      const raw = localStorage.getItem(progressKey(language));
      setDone(raw ? (JSON.parse(raw) as string[]) : []);
    } catch {
      setDone([]);
    }
  }, [language]);
  const toggle = (lesson: string, value: boolean) => {
    setDone((prev) => {
      const next = value ? [...new Set([...prev, lesson])] : prev.filter((s) => s !== lesson);
      try {
        localStorage.setItem(progressKey(language), JSON.stringify(next));
      } catch {
        /* storage unavailable */
      }
      return next;
    });
  };
  return [done, toggle];
}

export function LessonProgress({ language, total, locale }: { language: string; total: number; locale: Locale }) {
  const t = getDict(locale);
  const [done] = useProgress(language);
  const pct = total ? Math.round((done.length / total) * 100) : 0;
  return (
    <div className="glass rounded-2xl p-5">
      <div className="flex items-center justify-between text-sm font-bold">
        <span>{t.learn.progress}</span>
        <span dir="ltr" className="text-accent">{done.length}/{total} • {pct}%</span>
      </div>
      <div className="mt-3 h-2.5 overflow-hidden rounded-full bg-white/10" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}>
        <div className="h-full rounded-full bg-gradient-to-r from-accent to-sky-300 transition-all duration-500" style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}

export function MarkDone({ language, lesson, locale }: { language: string; lesson: string; locale: Locale }) {
  const t = getDict(locale);
  const [done, toggle] = useProgress(language);
  const [burst, setBurst] = useState(0);
  const isDone = done.includes(lesson);
  return (
    <>
      <ConfettiBurst fireKey={burst} />
      <label className={`inline-flex cursor-pointer items-center gap-2.5 rounded-full px-4 py-2 text-sm font-bold ring-1 transition ${isDone ? "bg-green-400/15 text-green-300 ring-green-400/40" : "bg-white/5 text-soft ring-white/15 hover:text-accent"}`}>
        <input
          type="checkbox"
          checked={isDone}
          onChange={(e) => {
            toggle(lesson, e.target.checked);
            if (e.target.checked) setBurst(Date.now());
          }}
          className="size-4 accent-emerald-400"
        />
        {isDone ? t.learn.completed : t.learn.markDone}
      </label>
    </>
  );
}

export function LessonNav({
  language, locale, current,
}: {
  language: LessonNavData;
  locale: Locale;
  current?: string;
}) {
  const [done] = useProgress(language.slug);
  return (
    <ol className="space-y-1.5">
      {language.lessons.map((lesson, i) => {
        const active = lesson.slug === current;
        const isDone = done.includes(lesson.slug);
        return (
          <li key={lesson.slug}>
            <Link
              href={`/${locale}/learn/${language.slug}/${lesson.slug}`}
              aria-current={active ? "page" : undefined}
              className={`flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-semibold transition ${
                active ? "bg-accent/15 text-accent ring-1 ring-accent/40" : "text-soft hover:bg-white/5 hover:text-white"
              }`}
            >
              <span className={`grid size-6 shrink-0 place-items-center rounded-full text-xs font-extrabold ${isDone ? "bg-green-400 text-navy-950" : "bg-white/10"}`} dir="ltr">
                {isDone ? <Check size={13} aria-hidden /> : i + 1}
              </span>
              {lesson.title[locale]}
            </Link>
          </li>
        );
      })}
    </ol>
  );
}

export function BodyText({ text }: { text: string }): ReactNode {
  const blocks = text.split(/\n\n+/);
  return (
    <div className="min-w-0 max-w-full space-y-4 break-words leading-[1.9] text-white/90">
      {blocks.map((block, i) => {
        const lines = block.split("\n").filter(Boolean);
        if (lines.every((l) => l.startsWith("- "))) {
          return (
            <ul key={i} className="list-disc space-y-1.5 ps-6 marker:text-accent">
              {lines.map((l, j) => (
                <li key={j}>{l.slice(2)}</li>
              ))}
            </ul>
          );
        }
        return <p key={i}>{block}</p>;
      })}
    </div>
  );
}
