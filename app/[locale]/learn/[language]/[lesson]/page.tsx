import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Play } from "lucide-react";
import { getDict, isLocale, locales, type Locale } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";
import { getLesson, languages } from "@/lib/learn";
import { Reveal } from "@/components/ui";
import { BodyText, CodeBlock, Exercise, LessonNav, LessonProgress, MarkDone } from "@/components/learn-client";

export function generateStaticParams() {
  return locales.flatMap((locale) =>
    languages.flatMap((l) => l.lessons.map((lesson) => ({ locale, language: l.slug, lesson: lesson.slug })))
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; language: string; lesson: string }>;
}) {
  const { locale, language, lesson } = await params;
  if (!isLocale(locale)) return {};
  const found = getLesson(language, lesson);
  if (!found) return {};
  return pageMeta(
    locale,
    `/learn/${language}/${lesson}`,
    `${found.language.name}: ${found.lesson.title[locale]}`,
    found.language.tagline[locale]
  );
}

export default async function LessonPage({
  params,
}: {
  params: Promise<{ locale: string; language: string; lesson: string }>;
}) {
  const { locale: raw, language: languageSlug, lesson: lessonSlug } = await params;
  const locale = (isLocale(raw) ? raw : "en") as Locale;
  const found = getLesson(languageSlug, lessonSlug);
  if (!found) notFound();
  const { language, lesson, index, previous, next } = found;
  const t = getDict(locale);
  const rtl = locale === "ps";

  return (
    <main className="relative overflow-hidden pb-24 pt-28 sm:pt-32">
      <div className="bg-grid absolute inset-x-0 top-0 h-72" aria-hidden />
      <div className="relative mx-auto w-full min-w-0 max-w-6xl px-5 sm:px-8">
        <Reveal>
          <nav className="flex flex-wrap items-center gap-2 text-sm font-semibold text-soft" aria-label="Breadcrumb">
            <Link href={`/${locale}/learn`} className="hover:text-accent">{t.learn.heading}</Link>
            <span aria-hidden>/</span>
            <Link href={`/${locale}/learn/${language.slug}`} className="hover:text-accent" dir="ltr">{language.name}</Link>
            <span aria-hidden>/</span>
            <span className="text-accent">{lesson.title[locale]}</span>
          </nav>
        </Reveal>

        <div className="mt-8 grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-[300px_minmax(0,1fr)]">
          {/* Sidebar (desktop) */}
          <aside className="hidden lg:block">
            <div className="sticky top-24 space-y-5">
              <div className="glass rounded-3xl p-4">
                <p className="mb-3 px-2 text-lg font-extrabold" dir="ltr">{language.name}</p>
                <LessonNav language={{ slug: language.slug, lessons: language.lessons.map((x) => ({ slug: x.slug, title: x.title })) }} locale={locale} current={lesson.slug} />
              </div>
              <LessonProgress language={language.slug} total={language.lessons.length} locale={locale} />
            </div>
          </aside>

          <article className="min-w-0 max-w-full">
            <Reveal>
              <p className="text-sm font-bold uppercase tracking-wider text-accent">
                <span dir="ltr">{language.name}</span> • <span dir="ltr">{index + 1}/{language.lessons.length}</span>
              </p>
              <h1 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-5xl">
                <span className="text-gradient">{lesson.title[locale]}</span>
              </h1>
              <div className="mt-4">
                <MarkDone language={language.slug} lesson={lesson.slug} locale={locale} />
              </div>
            </Reveal>

            {/* Mobile lesson nav */}
            <details className="glass mt-6 max-w-full rounded-2xl p-4 lg:hidden">
              <summary className="cursor-pointer font-bold text-accent">{t.learn.lessonList}</summary>
              <div className="mt-3">
                <LessonNav language={{ slug: language.slug, lessons: language.lessons.map((x) => ({ slug: x.slug, title: x.title })) }} locale={locale} current={lesson.slug} />
              </div>
            </details>

            <Reveal delay={0.05}>
              <div className="mt-8">
                <BodyText text={lesson.body[locale]} />
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <h2 className="mb-3 mt-10 text-xl font-extrabold">{t.learn.example}</h2>
              <CodeBlock code={lesson.code} title={`${language.name} — ${t.learn.example}`} locale={locale} />
            </Reveal>

            <Reveal delay={0.1}>
              <h2 className="mb-3 mt-8 flex items-center gap-2 text-xl font-extrabold">
                <Play size={18} className="text-accent" aria-hidden /> {t.learn.output}
              </h2>
              <pre
                dir="auto"
                className="max-w-full overflow-x-auto whitespace-pre-wrap break-words rounded-2xl bg-white/5 p-4 text-start text-sm leading-relaxed text-emerald-200 ring-1 ring-white/10"
              >
                {lesson.output}
              </pre>
            </Reveal>

            <Reveal delay={0.12}>
              <div className="mt-8">
                <Exercise question={lesson.exercise[locale]} answer={lesson.answer[locale]} locale={locale} />
              </div>
            </Reveal>

            <nav className="mt-12 grid grid-cols-[minmax(0,1fr)] gap-3 sm:grid-cols-2" aria-label="Lesson navigation">
              {previous ? (
                <Link
                  href={`/${locale}/learn/${language.slug}/${previous.slug}`}
                  className="glass group rounded-2xl p-5 transition hover:ring-1 hover:ring-accent/50"
                >
                  <span className="flex items-center gap-2 text-sm font-bold text-soft">
                    <ArrowLeft size={15} className={rtl ? "rotate-180" : ""} aria-hidden /> {t.learn.previous}
                  </span>
                  <span className="mt-1.5 block font-extrabold group-hover:text-accent">{previous.title[locale]}</span>
                </Link>
              ) : (
                <span />
              )}
              {next && (
                <Link
                  href={`/${locale}/learn/${language.slug}/${next.slug}`}
                  className="glass group rounded-2xl p-5 text-end transition hover:ring-1 hover:ring-accent/50"
                >
                  <span className="flex items-center justify-end gap-2 text-sm font-bold text-soft">
                    {t.learn.next} <ArrowRight size={15} className={rtl ? "rotate-180" : ""} aria-hidden />
                  </span>
                  <span className="mt-1.5 block font-extrabold group-hover:text-accent">{next.title[locale]}</span>
                </Link>
              )}
            </nav>
          </article>
        </div>
      </div>
    </main>
  );
}
