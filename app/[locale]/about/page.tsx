import Link from "next/link";
import { Compass, GraduationCap, Heart, Languages, ShieldCheck, Sparkles, Target, Trophy } from "lucide-react";
import { getDict, isLocale, type Locale } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";
import { PageShell, Reveal, SectionTitle } from "@/components/ui";
import { SpotlightCard } from "@/components/effects";
import {
  ambition, bi, brands, identity, javaRoadmap, mindset, mission, philosophy, philosophy2,
  profileTexts, roadmapAreas, ambitions,
} from "@/lib/profile";
import { getCmsProfile, pick } from "@/lib/cms";

export const revalidate = 60;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return isLocale(locale) ? pageMeta(locale, "/about", getDict(locale).about.heading) : {};
}

export default async function About({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  const locale = (isLocale(raw) ? raw : "en") as Locale;
  const t = getDict(locale);
  const L = (v: { en: string; ps: string }) => bi(locale, v);
  const cms = await getCmsProfile();
  const aboutIntro = pick(locale, cms?.about_en, cms?.about_ps)
    || pick(locale, cms?.intro_en, cms?.intro_ps) || t.about.p1;

  return (
    <PageShell title={t.about.heading} intro={aboutIntro}>
      {/* Mission / philosophy banner */}
      <Reveal>
        <section className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-navy-800 to-navy-900 p-8 ring-1 ring-accent/35 sm:p-12">
          <div className="float-orb absolute -end-16 -top-16 size-56 rounded-full bg-accent/20 blur-3xl" aria-hidden />
          <p className="relative flex items-center gap-2 text-sm font-extrabold uppercase tracking-widest text-accent">
            <Sparkles size={16} aria-hidden /> ATAL
          </p>
          <h2 className="relative mt-3 text-3xl font-black sm:text-4xl"><span className="text-gradient">{L(mission)}</span></h2>
          <p className="relative mt-4 max-w-2xl text-lg font-semibold text-white/90">{L(philosophy)}</p>
          <p className="relative mt-2 max-w-2xl leading-relaxed text-soft">{L(philosophy2)}</p>
          <p className="relative mt-5 inline-block rounded-full bg-accent/15 px-4 py-1.5 font-bold text-accent ring-1 ring-accent/40">{L(ambition)}</p>
        </section>
      </Reveal>

      {/* Identity + mindset */}
      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <Reveal>
          <SpotlightCard className="glass h-full rounded-3xl p-7">
            <h2 className="flex items-center gap-2 text-xl font-bold"><Compass className="text-accent" size={22} aria-hidden />{L(profileTexts.identityTitle)}</h2>
            <dl className="mt-5 space-y-3.5">
              {identity.map((row) => (
                <div key={row.label.en} className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b border-white/8 pb-3 last:border-0 last:pb-0">
                  <dt className="text-sm font-bold text-soft">{L(row.label)}</dt>
                  <dd className="font-semibold">{L(row.value)}</dd>
                </div>
              ))}
            </dl>
          </SpotlightCard>
        </Reveal>
        <Reveal delay={0.08}>
          <SpotlightCard className="glass h-full rounded-3xl p-7">
            <h2 className="flex items-center gap-2 text-xl font-bold"><Heart className="text-accent" size={22} aria-hidden />{L(profileTexts.mindsetTitle)}</h2>
            <ul className="mt-5 space-y-3">
              {mindset.map((m) => (
                <li key={m.en} className="rounded-2xl bg-white/5 px-5 py-3.5 ring-1 ring-white/10">{L(m)}</li>
              ))}
            </ul>
          </SpotlightCard>
        </Reveal>
      </div>

      {/* Education summary */}
      <Reveal className="mt-6">
        <SpotlightCard className="glass rounded-3xl p-7">
          <h2 className="flex items-center gap-2 text-xl font-bold"><GraduationCap className="text-accent" size={22} aria-hidden />{t.education.university}</h2>
          <p className="mt-3 leading-relaxed text-soft">{t.about.p2}</p>
          <Link href={`/${locale}/education`} className="mt-4 inline-block font-bold text-accent hover:underline">
            {t.nav.education} →
          </Link>
        </SpotlightCard>
      </Reveal>

      {/* Career roadmap */}
      <section className="mt-14">
        <Reveal>
          <SectionTitle>{L(profileTexts.careerTitle)}</SectionTitle>
          <p className="mt-3 max-w-3xl leading-relaxed text-soft">{L(profileTexts.careerNote)}</p>
        </Reveal>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {roadmapAreas.map((area, i) => (
            <Reveal key={area.title.en} delay={i * 0.06}>
              <SpotlightCard className="glass card-shine h-full rounded-3xl p-6">
                <h3 className="font-extrabold text-accent">{L(area.title)}</h3>
                <div className="mt-4 flex flex-wrap gap-2" dir="ltr">
                  {area.items.map((item) => (
                    <span key={item} className="rounded-full bg-white/5 px-3 py-1 text-sm font-semibold ring-1 ring-white/12">{item}</span>
                  ))}
                </div>
              </SpotlightCard>
            </Reveal>
          ))}
          <Reveal delay={0.3}>
            <SpotlightCard className="glass card-shine h-full rounded-3xl p-6">
              <h3 className="flex items-center gap-2 font-extrabold text-accent"><ShieldCheck size={18} aria-hidden />{L(profileTexts.cyberTitle)}</h3>
              <p className="mt-3 text-sm leading-relaxed text-soft">{L(profileTexts.cyber)}</p>
            </SpotlightCard>
          </Reveal>
        </div>
      </section>

      {/* Java roadmap timeline */}
      <section className="mt-14">
        <Reveal>
          <SectionTitle>{L(profileTexts.javaTitle)}</SectionTitle>
          <p className="mt-3 max-w-3xl leading-relaxed text-soft">{L(profileTexts.javaNote)}</p>
        </Reveal>
        <ol className="relative ms-4 mt-10 space-y-8 border-s-2 border-accent/25 ps-10">
          {javaRoadmap.map((phase, i) => (
            <li key={phase.phase.en} className="relative">
              <Reveal delay={i * 0.05}>
                <span className="pulse-ring absolute -start-[3.3rem] grid size-10 place-items-center rounded-full bg-navy-900 font-extrabold text-accent ring-1 ring-accent/50" dir="ltr">
                  {i + 1}
                </span>
                <SpotlightCard className="glass rounded-3xl p-6">
                  <h3 className="text-lg font-extrabold">{L(phase.phase)}</h3>
                  <div className="mt-4 flex flex-wrap gap-2" dir="ltr">
                    {phase.topics.map((topic) => (
                      <span
                        key={topic}
                        className={`rounded-full px-3 py-1 text-sm font-semibold ring-1 ${
                          topic.includes("current position")
                            ? "bg-accent font-extrabold text-navy-950 ring-accent"
                            : "bg-white/5 ring-white/12"
                        }`}
                      >
                        {topic}
                      </span>
                    ))}
                  </div>
                </SpotlightCard>
              </Reveal>
            </li>
          ))}
        </ol>
      </section>

      {/* English + brands + ambitions */}
      <div className="mt-14 grid gap-6 lg:grid-cols-2">
        <Reveal>
          <SpotlightCard className="glass h-full rounded-3xl p-7">
            <h2 className="flex items-center gap-2 text-xl font-bold"><Languages className="text-accent" size={22} aria-hidden />{L(profileTexts.englishTitle)}</h2>
            <p className="mt-3 leading-relaxed text-soft">{L(profileTexts.english)}</p>
            <div className="mt-5 flex flex-wrap items-center gap-2" dir="ltr">
              {["A0", "A1", "A2", "B1", "B2", "C1", "C2"].map((lvl, i, arr) => (
                <span key={lvl} className="flex items-center gap-2">
                  <span className="grid size-11 place-items-center rounded-full bg-accent/15 font-extrabold text-accent ring-1 ring-accent/40">{lvl}</span>
                  {i < arr.length - 1 && <span className="text-accent">→</span>}
                </span>
              ))}
            </div>
          </SpotlightCard>
        </Reveal>
        <Reveal delay={0.08}>
          <SpotlightCard className="glass h-full rounded-3xl p-7">
            <h2 className="flex items-center gap-2 text-xl font-bold"><Target className="text-accent" size={22} aria-hidden />{L(profileTexts.brandsTitle)}</h2>
            <ul className="mt-5 space-y-4">
              {brands.map((b) => (
                <li key={b.name} className="rounded-2xl bg-white/5 p-5 ring-1 ring-white/10">
                  <p className="font-extrabold tracking-wide" dir="ltr">
                    {b.href ? (
                      <a href={b.href} target="_blank" rel="noreferrer" className="text-accent hover:underline">{b.name}</a>
                    ) : b.name}
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-soft">{L(b.desc)}</p>
                </li>
              ))}
            </ul>
          </SpotlightCard>
        </Reveal>
      </div>

      <Reveal className="mt-6">
        <SpotlightCard className="glass rounded-3xl p-7">
          <h2 className="flex items-center gap-2 text-xl font-bold"><Trophy className="text-accent" size={22} aria-hidden />{L(profileTexts.ambitionsTitle)}</h2>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2">
            {ambitions.map((a) => (
              <li key={a.en} className="rounded-2xl bg-white/5 px-5 py-3.5 ring-1 ring-white/10">{L(a)}</li>
            ))}
          </ul>
          <p className="mt-6 text-center text-lg font-black tracking-wide"><span className="text-gradient">{L(mission)}</span></p>
        </SpotlightCard>
      </Reveal>
    </PageShell>
  );
}
