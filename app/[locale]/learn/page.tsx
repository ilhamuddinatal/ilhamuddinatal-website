import { BookOpen, GraduationCap, Languages as LanguagesIcon, Sparkles } from "lucide-react";
import { getDict, isLocale, type Locale } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";
import { languages, totalLessons } from "@/lib/learn";
import { Reveal } from "@/components/ui";
import { Counter, Marquee, ParticleField } from "@/components/effects";
import { LearnGrid } from "@/components/learn-client";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = getDict(locale);
  return pageMeta(locale, "/learn", t.learn.heading, t.learn.intro);
}

export default async function LearnPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  const locale = (isLocale(raw) ? raw : "en") as Locale;
  const t = getDict(locale);

  const stats = [
    { icon: LanguagesIcon, value: languages.length, label: t.learn.languages },
    { icon: BookOpen, value: totalLessons, label: t.learn.totalLessons },
    { icon: GraduationCap, value: 2, label: locale === "ps" ? "ژبې (پښتو + انګلیسي)" : "Languages (Pashto + English)" },
  ];

  return (
    <main className="relative overflow-hidden pb-24 pt-32 sm:pt-36">
      <div className="bg-grid absolute inset-x-0 top-0 h-[30rem]" aria-hidden />
      <ParticleField className="pointer-events-none absolute inset-x-0 top-0 h-[30rem] w-full opacity-70" />
      <div className="absolute -top-32 start-1/2 size-[28rem] -translate-x-1/2 rounded-full bg-accent/12 blur-3xl rtl:translate-x-1/2" aria-hidden />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <p className="inline-flex items-center gap-2 rounded-full bg-accent/10 px-4 py-1.5 text-sm font-semibold text-accent ring-1 ring-accent/40">
            <Sparkles size={15} aria-hidden /> {t.learn.badge}
          </p>
          <h1 className="mt-6 text-4xl font-extrabold tracking-tight sm:text-6xl">
            <span className="text-gradient">{t.learn.heading}</span>
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-soft">{t.learn.intro}</p>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-soft/80">{t.learn.note}</p>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-10 grid grid-cols-3 gap-3 sm:gap-5">
            {stats.map((s) => (
              <div key={s.label} className="glass rounded-3xl p-4 text-center sm:p-6">
                <s.icon className="mx-auto text-accent" size={24} aria-hidden />
                <p className="mt-2 text-3xl font-extrabold sm:text-4xl">
                  <Counter value={s.value} />
                </p>
                <p className="mt-1 text-xs font-semibold text-soft sm:text-sm">{s.label}</p>
              </div>
            ))}
          </div>
        </Reveal>

        <div className="mt-12">
          <Marquee items={languages.map((l) => l.name)} />
        </div>

        <div className="mt-12">
          <LearnGrid languages={languages.map((l) => ({ slug: l.slug, name: l.name, tagline: l.tagline, color: l.color, category: l.category, lessonCount: l.lessons.length }))} locale={locale} />
        </div>
      </div>
    </main>
  );
}
