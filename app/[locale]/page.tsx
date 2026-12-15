import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Award, BookOpen, Code2, Cpu, GraduationCap, Languages as LanguagesIcon, Mail, Sparkles } from "lucide-react";
import { getDict, isLocale, type Locale } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";
import { profile } from "@/lib/content";
import { portraitDataUri } from "@/lib/portrait-data";
import { languages, totalLessons } from "@/lib/learn";
import { Reveal, SectionTitle } from "@/components/ui";
import { CodeWindow, Counter, FloatChip, Magnetic, Marquee, ParticleField, SpotlightCard, TiltCard, TypingText, ViewsCounter } from "@/components/effects";
import { LanguageCard } from "@/components/learn-client";
import { ambition, bi, mission, philosophy, plannedProjects, profileTexts } from "@/lib/profile";
import { getCmsProfile, getCmsSkills, pick } from "@/lib/cms";

export const revalidate = 60;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return isLocale(locale) ? pageMeta(locale, "") : {};
}

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  const locale = (isLocale(raw) ? raw : "en") as Locale;
  const t = getDict(locale);
  const rtl = locale === "ps";
  // CMS (admin-editable) content with static fallback.
  const [cms, cmsSkills] = await Promise.all([getCmsProfile(), getCmsSkills()]);
  const heroName = (cms?.full_name || profile.name).toUpperCase();
  const heroSlogan = pick(locale, cms?.slogan_en, cms?.slogan_ps) || t.slogan;
  const heroIntro = pick(locale, cms?.intro_en, cms?.intro_ps) || t.intro;
  const heroTitle = pick(locale, cms?.title_en, cms?.title_ps) || t.title;
  const skillCount = cmsSkills.length > 0 ? cmsSkills.length : 2;
  const featuredLanguages = languages.slice(0, 6);

  return (
    <main>
      {/* Hero */}
      <section className="relative overflow-hidden pb-20 pt-32 sm:pt-44">
        <div className="bg-grid absolute inset-0" aria-hidden />
        <ParticleField className="pointer-events-none absolute inset-0 h-full w-full opacity-80" />
        <div className="float-orb absolute -top-40 start-1/2 size-[34rem] -translate-x-1/2 rounded-full bg-accent/15 blur-3xl rtl:translate-x-1/2" aria-hidden />
        <div className="float-orb-slow absolute -bottom-32 -start-24 size-80 rounded-full bg-sky-500/10 blur-3xl" aria-hidden />
        <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1.25fr_.75fr]">
          <Reveal>
            <p className="inline-flex items-center gap-2 rounded-full bg-accent/10 px-4 py-1.5 text-sm font-semibold text-accent ring-1 ring-accent/40">
              <Sparkles size={15} aria-hidden /> {t.home.badge}
            </p>
            <h1 className="mt-6 text-[2.6rem] font-extrabold leading-[1.08] tracking-tight sm:text-7xl">
              {heroName.split(" ").slice(0, -1).join(" ") || heroName} <span className="text-gradient">{heroName.split(" ").slice(-1)[0]}</span>
            </h1>
            <p className="mt-4 min-h-9 text-2xl font-bold text-accent sm:text-3xl" aria-label={t.title}>
              <TypingText words={t.roles} />
            </p>
            <p className="mt-2 text-xl font-semibold text-white/90">“{heroSlogan}”</p>
            <p className="mt-3 text-base font-extrabold tracking-wide text-accent">{bi(locale, mission)}</p>
            <p className="mt-1.5 max-w-xl text-sm font-semibold text-white/75">{bi(locale, philosophy)}</p>
            <p className="mt-5 max-w-xl leading-relaxed text-soft">{heroIntro}</p>
            <p className="mt-3 inline-block rounded-full bg-white/5 px-4 py-1.5 text-sm font-bold ring-1 ring-white/15">{bi(locale, ambition)}</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Magnetic>
                <Link href={`/${locale}/learn`} className="glow pulse-ring inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 font-bold text-navy-950 transition hover:brightness-110">
                  <BookOpen size={17} aria-hidden /> {t.learn.startLearning}
                </Link>
              </Magnetic>
              <Link href={`/${locale}/projects`} className="inline-flex items-center gap-2 rounded-full px-6 py-3 font-bold ring-1 ring-white/25 transition hover:text-accent hover:ring-accent/60">
                {t.buttons.explore} <ArrowRight size={17} className={rtl ? "rotate-180" : ""} aria-hidden />
              </Link>
              <Link href={`/${locale}/contact`} className="rounded-full px-6 py-3 font-bold ring-1 ring-white/25 transition hover:text-accent hover:ring-accent/60">
                {t.buttons.contact}
              </Link>
              {/* Download CV button appears only after a real CV is uploaded (profile.cvUrl). */}
            </div>

            <div className="mt-12 grid max-w-xl grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                { icon: LanguagesIcon, value: languages.length, label: t.learn.languages },
                { icon: BookOpen, value: totalLessons, label: t.learn.totalLessons },
                { icon: Code2, value: skillCount, label: t.home.skillsPreview },
              ].map((s) => (
                <div key={s.label} className="glass card-shine rounded-2xl p-4 text-center">
                  <s.icon className="mx-auto text-accent" size={20} aria-hidden />
                  <p className="mt-1.5 text-2xl font-extrabold">
                    <Counter value={s.value} />
                  </p>
                  <p className="text-xs font-semibold text-soft">{s.label}</p>
                </div>
              ))}
              <ViewsCounter locale={locale} variant="stat" />
            </div>
          </Reveal>

          <Reveal delay={0.15} className="justify-self-center">
            <div className="relative">
              <div className="absolute -inset-6 rounded-[2.5rem] bg-gradient-to-tr from-accent/30 via-transparent to-accent/10 blur-2xl" aria-hidden />
              {/* Orbiting tech badges */}
              <div className="orbit-ring pointer-events-none absolute -inset-10 hidden sm:block" aria-hidden>
                {["Java", "C++", "SQL", "React"].map((name, i) => {
                  const pos = [
                    "left-1/2 top-0 -translate-x-1/2 -translate-y-1/2",
                    "right-0 top-1/2 translate-x-1/2 -translate-y-1/2",
                    "bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2",
                    "left-0 top-1/2 -translate-x-1/2 -translate-y-1/2",
                  ][i];
                  return (
                    <span key={name} className={`absolute ${pos}`}>
                      <span className="glass block rounded-full px-3 py-1 text-xs font-extrabold text-accent" dir="ltr">{name}</span>
                    </span>
                  );
                })}
              </div>
              <TiltCard>
                <div className="glass glow relative overflow-hidden rounded-[2rem] p-3">
                  <Image src={cms?.portrait_url || portraitDataUri} alt={cms?.full_name || profile.name} width={720} height={960} priority unoptimized
                    className="size-64 rounded-[1.6rem] object-cover object-top sm:size-72" />
                  <div className="px-3 py-4 text-center">
                    <p className="font-extrabold tracking-wide">{heroName}</p>
                    <p className="text-sm text-accent">{heroTitle}</p>
                  </div>
                </div>
              </TiltCard>
              <FloatChip className="absolute -start-6 top-8 hidden sm:block" delay={0.4}>
                <span className="glass flex items-center gap-2 rounded-2xl px-3.5 py-2 text-sm font-extrabold text-accent" dir="ltr">
                  <Code2 size={16} aria-hidden /> Java
                </span>
              </FloatChip>
              <FloatChip className="absolute -end-5 bottom-24 hidden sm:block" delay={1.4}>
                <span className="glass flex items-center gap-2 rounded-2xl px-3.5 py-2 text-sm font-extrabold text-accent" dir="ltr">
                  <Cpu size={16} aria-hidden /> C++
                </span>
              </FloatChip>
              <FloatChip className="absolute -bottom-4 start-8 hidden sm:block" delay={2.2}>
                <span className="glass flex items-center gap-2 rounded-2xl px-3.5 py-2 text-sm font-bold">
                  <GraduationCap size={16} className="text-accent" aria-hidden /> {t.education.university}
                </span>
              </FloatChip>
            </div>
          </Reveal>
        </div>

        <div className="relative mt-16 flex justify-center" aria-hidden>
          <span className="flex h-10 w-6 items-start justify-center rounded-full ring-2 ring-accent/50">
            <span className="scroll-dot mt-2 size-1.5 rounded-full bg-accent" />
          </span>
        </div>
      </section>

      {/* Language marquee */}
      <section className="border-y border-white/8 bg-navy-900/50 py-6">
        <Marquee items={languages.map((l) => l.name)} />
      </section>

      {/* Learn featured */}
      <section className="relative mx-auto max-w-6xl overflow-hidden px-5 py-16 sm:px-8">
        <div className="float-orb-slow absolute -end-24 top-0 size-72 rounded-full bg-accent/10 blur-3xl" aria-hidden />
        <Reveal>
          <div className="relative flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-sm font-bold uppercase tracking-wider text-accent">{t.learn.badge}</p>
              <div className="mt-2">
                <SectionTitle>{t.home.learnTitle}</SectionTitle>
              </div>
              <p className="mt-3 max-w-2xl leading-relaxed text-soft">{t.home.learnText}</p>
            </div>
            <Link href={`/${locale}/learn`} className="font-semibold text-accent hover:underline">
              {t.learn.viewAll}
            </Link>
          </div>
        </Reveal>
        <div className="relative mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featuredLanguages.map((language, i) => (
            <Reveal key={language.slug} delay={i * 0.06}>
              <TiltCard className="h-full">
                <LanguageCard language={{ slug: language.slug, name: language.name, tagline: language.tagline, color: language.color, category: language.category, lessonCount: language.lessons.length }} locale={locale} />
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Planned projects — honest in-development visions */}
      <section className="mx-auto max-w-6xl px-5 py-10 sm:px-8">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionTitle>{t.home.featuredProjects}</SectionTitle>
            <Link href={`/${locale}/projects`} className="font-semibold text-accent hover:underline">{t.buttons.viewAll}</Link>
          </div>
          <p className="mt-3 max-w-3xl leading-relaxed text-soft">{bi(locale, profileTexts.plannedNote)}</p>
        </Reveal>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {plannedProjects.map((project, i) => (
            <Reveal key={project.slug} delay={i * 0.07}>
              <TiltCard className="h-full">
                <SpotlightCard className="glass card-shine h-full rounded-3xl p-6">
                  <span className="inline-block rounded-full px-3 py-1 text-xs font-extrabold ring-1"
                    style={{ background: `${project.accent}1f`, color: project.accent, ["--tw-ring-color" as string]: `${project.accent}66` }}>
                    {bi(locale, project.status)}
                  </span>
                  <h3 className="mt-4 text-lg font-black tracking-wide" dir="ltr">{project.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-soft">{bi(locale, project.purpose)}</p>
                  <div className="mt-4 flex flex-wrap gap-1.5" dir="ltr">
                    {project.tech.slice(0, 4).map((tech) => (
                      <span key={tech} className="rounded-full bg-white/5 px-2.5 py-0.5 text-xs font-semibold ring-1 ring-white/12">{tech}</span>
                    ))}
                  </div>
                </SpotlightCard>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Mission + typing code window */}
      <section className="relative mx-auto max-w-6xl overflow-hidden px-5 py-14 sm:px-8">
        <div className="float-orb absolute -start-24 top-10 size-72 rounded-full bg-accent/10 blur-3xl" aria-hidden />
        <div className="relative grid items-center gap-10 lg:grid-cols-2">
          <Reveal>
            <p className="text-sm font-extrabold uppercase tracking-widest text-accent">ATAL</p>
            <h2 className="mt-3 text-3xl font-black leading-tight sm:text-4xl">
              <span className="text-gradient">{bi(locale, mission)}</span>
            </h2>
            <p className="mt-4 text-lg font-semibold text-white/90">{bi(locale, philosophy)}</p>
            <p className="mt-3 leading-relaxed text-soft">{t.about.journey}</p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Magnetic>
                <Link href={`/${locale}/about`} className="glow inline-flex rounded-full bg-accent px-6 py-3 font-bold text-navy-950 transition hover:brightness-110">
                  {t.buttons.about}
                </Link>
              </Magnetic>
              <ViewsCounter locale={locale} />
            </div>
          </Reveal>
          <Reveal delay={0.12}>
            <TiltCard>
              <CodeWindow />
            </TiltCard>
          </Reveal>
        </div>
      </section>

      {/* Skills + Education preview */}
      <section className="mx-auto grid max-w-6xl gap-6 px-5 py-10 sm:px-8 lg:grid-cols-2">
        <Reveal>
          <div className="glass h-full rounded-3xl p-8">
            <SectionTitle>{t.home.skillsPreview}</SectionTitle>
            <p className="mt-3 text-soft">{t.home.skillsNote}</p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {[{ icon: Code2, name: "Java", desc: t.skills.java }, { icon: Cpu, name: "C++", desc: t.skills.cpp }].map((s) => (
                <TiltCard key={s.name}>
                  <div className="card-shine h-full rounded-2xl bg-white/5 p-5 ring-1 ring-white/10 transition hover:ring-accent/40">
                    <s.icon className="text-accent" size={26} aria-hidden />
                    <p className="mt-3 text-lg font-bold" dir="ltr">{s.name}</p>
                    <p className="mt-1 text-sm leading-relaxed text-soft">{s.desc}</p>
                  </div>
                </TiltCard>
              ))}
            </div>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="glass h-full rounded-3xl p-8">
            <SectionTitle>{t.home.educationPreview}</SectionTitle>
            <div className="mt-6 flex items-start gap-4">
              <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-accent/15 text-accent ring-1 ring-accent/40">
                <GraduationCap size={24} aria-hidden />
              </span>
              <div>
                <p className="text-lg font-bold">{t.education.university}</p>
                <p className="text-soft">{t.education.faculty}</p>
                <p className="mt-1 font-semibold text-accent">{t.education.semester}</p>
              </div>
            </div>
            <Link href={`/${locale}/certificates`} className="mt-8 inline-flex items-center gap-2 font-semibold text-accent hover:underline">
              <Award size={17} aria-hidden /> {t.nav.certificates}
            </Link>
          </div>
        </Reveal>
      </section>

      {/* Contact CTA */}
      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-navy-800 to-navy-900 p-10 ring-1 ring-accent/30 sm:p-14">
            <div className="float-orb absolute -end-20 -top-20 size-64 rounded-full bg-accent/20 blur-3xl" aria-hidden />
            <h2 className="relative text-3xl font-extrabold sm:text-4xl">{t.home.contactTitle}</h2>
            <p className="relative mt-3 max-w-xl text-soft">{t.home.contactText}</p>
            <div className="relative mt-8 flex flex-wrap gap-3">
              <Link href={`/${locale}/contact`} className="glow rounded-full bg-accent px-6 py-3 font-bold text-navy-950 transition hover:brightness-110">
                {t.buttons.contact}
              </Link>
              <a href={`mailto:${cms?.email || profile.email}`} className="inline-flex items-center gap-2 rounded-full px-6 py-3 font-bold ring-1 ring-white/25 transition hover:text-accent">
                <Mail size={16} aria-hidden /> {t.buttons.emailMe}
              </a>
            </div>
          </div>
        </Reveal>
      </section>
    </main>
  );
}
