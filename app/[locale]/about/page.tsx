import { Compass, GraduationCap, Heart, Target } from "lucide-react";
import { getDict, isLocale, type Locale } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";
import { PageShell, Reveal } from "@/components/ui";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return isLocale(locale) ? pageMeta(locale, "/about", getDict(locale).about.heading) : {};
}

export default async function About({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  const locale = (isLocale(raw) ? raw : "en") as Locale;
  const t = getDict(locale);
  const cards = [
    { icon: GraduationCap, title: t.education.university, body: `${t.education.faculty} — ${t.education.semester}. ${t.about.p2}` },
    { icon: Compass, title: t.about.journeyTitle, body: t.about.journey },
    { icon: Target, title: t.about.goalsTitle, body: t.about.goals },
  ];
  return (
    <PageShell title={t.about.heading} intro={t.about.p1}>
      <div className="grid gap-6 lg:grid-cols-3">
        {cards.map((c, i) => (
          <Reveal key={c.title} delay={i * 0.08}>
            <article className="glass h-full rounded-3xl p-7">
              <c.icon className="text-accent" size={28} aria-hidden />
              <h2 className="mt-4 text-xl font-bold">{c.title}</h2>
              <p className="mt-2 leading-relaxed text-soft">{c.body}</p>
            </article>
          </Reveal>
        ))}
      </div>
      <Reveal className="mt-6">
        <section className="glass rounded-3xl p-7">
          <h2 className="flex items-center gap-2 text-xl font-bold"><Heart className="text-accent" size={22} aria-hidden />{t.about.interestsTitle}</h2>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2">
            {t.about.interests.map((x) => (
              <li key={x} className="rounded-2xl bg-white/5 px-5 py-3.5 ring-1 ring-white/10">{x}</li>
            ))}
          </ul>
          <p className="mt-5 text-sm text-soft">{t.about.editableNote}</p>
        </section>
      </Reveal>
    </PageShell>
  );
}
