import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, BookOpen } from "lucide-react";
import { getDict, isLocale, locales, type Locale } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";
import { getLanguage, languages } from "@/lib/learn";
import { Reveal } from "@/components/ui";
import { LessonNav, LessonProgress } from "@/components/learn-client";

export function generateStaticParams() {
  return locales.flatMap((locale) => languages.map((l) => ({ locale, language: l.slug })));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string; language: string }> }) {
  const { locale, language } = await params;
  if (!isLocale(locale)) return {};
  const lang = getLanguage(language);
  if (!lang) return {};
  const t = getDict(locale);
  return pageMeta(locale, `/learn/${lang.slug}`, `${t.learn.heading}: ${lang.name}`, lang.tagline[locale]);
}

export default async function LanguagePage({ params }: { params: Promise<{ locale: string; language: string }> }) {
  const { locale: raw, language: slug } = await params;
  const locale = (isLocale(raw) ? raw : "en") as Locale;
  const lang = getLanguage(slug);
  if (!lang) notFound();
  const t = getDict(locale);
  const rtl = locale === "ps";
  const first = lang.lessons[0];

  return (
    <main className="relative overflow-hidden pb-24 pt-32 sm:pt-36">
      <div className="bg-grid absolute inset-x-0 top-0 h-96" aria-hidden />
      <div
        className="absolute -top-24 end-0 size-80 rounded-full opacity-20 blur-3xl"
        style={{ background: lang.color }}
        aria-hidden
      />
      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <Link href={`/${locale}/learn`} className="inline-flex items-center gap-2 font-semibold text-accent hover:underline">
            <ArrowLeft size={16} className={rtl ? "rotate-180" : ""} aria-hidden /> {t.learn.backToLanguages}
          </Link>
          <div className="mt-8 flex flex-wrap items-center gap-5">
            <span
              className="grid size-20 place-items-center rounded-3xl text-2xl font-extrabold text-navy-950 shadow-2xl"
              style={{ background: `linear-gradient(140deg, ${lang.color}, ${lang.color}99)` }}
              dir="ltr"
              aria-hidden
            >
              {lang.name.replace(/[^A-Za-z#+]/g, "").slice(0, 2)}
            </span>
            <div>
              <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl" dir="ltr">
                {lang.name}
              </h1>
              <p className="mt-2 max-w-xl text-lg text-soft">{lang.tagline[locale]}</p>
              <p className="mt-2 flex items-center gap-2 text-sm font-bold text-accent">
                <BookOpen size={15} aria-hidden />
                <span dir="ltr">{lang.lessons.length}</span> {t.learn.lessons} • {t.learn.categories[lang.category]}
              </p>
            </div>
          </div>
          {first && (
            <Link
              href={`/${locale}/learn/${lang.slug}/${first.slug}`}
              className="glow mt-8 inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 font-bold text-navy-950 transition hover:brightness-110"
            >
              {t.learn.startLearning}
              <ArrowRight size={17} className={rtl ? "rotate-180" : ""} aria-hidden />
            </Link>
          )}
        </Reveal>

        <div className="mt-12 grid grid-cols-[minmax(0,1fr)] gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
          <Reveal>
            <div className="glass rounded-3xl p-5 sm:p-7">
              <h2 className="mb-4 text-xl font-extrabold">{t.learn.lessonList}</h2>
              <LessonNav language={{ slug: lang.slug, lessons: lang.lessons.map((x) => ({ slug: x.slug, title: x.title })) }} locale={locale} />
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <LessonProgress language={lang.slug} total={lang.lessons.length} locale={locale} />
          </Reveal>
        </div>
      </div>
    </main>
  );
}
