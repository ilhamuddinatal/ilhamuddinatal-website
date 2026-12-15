import { BadgeCheck, Code2, Cpu, Sprout } from "lucide-react";
import { getDict, isLocale, type Locale } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";
import { PageShell, Reveal, SectionTitle } from "@/components/ui";
import { SpotlightCard, TiltCard } from "@/components/effects";
import { bi, currentlyLearning, profileTexts } from "@/lib/profile";
import { getCmsSkills, pick } from "@/lib/cms";

export const revalidate = 60;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return isLocale(locale) ? pageMeta(locale, "/skills", getDict(locale).skills.heading) : {};
}

export default async function Skills({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  const locale = (isLocale(raw) ? raw : "en") as Locale;
  const t = getDict(locale);
  const L = (v: { en: string; ps: string }) => bi(locale, v);
  const cmsSkills = await getCmsSkills();
  const fallbackDesc: Record<string, string> = { Java: t.skills.java, "C++": t.skills.cpp };
  const items = cmsSkills.length > 0
    ? cmsSkills.map((s, i) => ({
        icon: i % 2 === 0 ? Code2 : Cpu,
        name: s.name,
        desc: pick(locale, s.description_en, s.description_ps) || fallbackDesc[s.name] || "",
      }))
    : [
        { icon: Code2, name: "Java", desc: t.skills.java },
        { icon: Cpu, name: "C++", desc: t.skills.cpp },
      ];
  return (
    <PageShell title={t.skills.heading} intro={t.skills.intro}>
      <Reveal>
        <h2 className="flex items-center gap-2 text-xl font-extrabold">
          <BadgeCheck className="text-green-400" size={22} aria-hidden /> {L(profileTexts.confirmedTitle)}
        </h2>
      </Reveal>
      <div className="mt-6 grid gap-6 sm:grid-cols-2">
        {items.map((s, i) => (
          <Reveal key={s.name} delay={i * 0.08}>
            <TiltCard className="h-full">
              <SpotlightCard className="glass card-shine h-full rounded-3xl p-8 transition hover:ring-1 hover:ring-accent/50">
                <span className="grid size-14 place-items-center rounded-2xl bg-accent/15 text-accent ring-1 ring-accent/40">
                  <s.icon size={28} aria-hidden />
                </span>
                <h3 className="mt-5 text-2xl font-extrabold" dir="ltr">{s.name}</h3>
                <p className="mt-2 leading-relaxed text-soft">{s.desc}</p>
              </SpotlightCard>
            </TiltCard>
          </Reveal>
        ))}
      </div>

      <section className="mt-14">
        <Reveal>
          <SectionTitle>{L(profileTexts.learningTitle)}</SectionTitle>
          <p className="mt-3 max-w-3xl leading-relaxed text-soft">{L(profileTexts.learningNote)}</p>
        </Reveal>
        <Reveal className="mt-7">
          <SpotlightCard className="glass rounded-3xl p-7">
            <div className="flex flex-wrap gap-2.5" dir="ltr">
              {currentlyLearning.map((item) => (
                <span
                  key={item}
                  className="rounded-full bg-white/5 px-4 py-2 text-sm font-bold ring-1 ring-white/12 transition hover:-translate-y-0.5 hover:text-accent hover:ring-accent/60"
                >
                  {item}
                </span>
              ))}
            </div>
          </SpotlightCard>
        </Reveal>
      </section>

      <Reveal className="mt-6">
        <p className="glass flex items-center gap-3 rounded-3xl p-6 text-soft">
          <Sprout className="shrink-0 text-accent" size={22} aria-hidden /> {t.skills.growing}
        </p>
      </Reveal>
    </PageShell>
  );
}
