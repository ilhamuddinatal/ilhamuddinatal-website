import { Code2, Cpu, Sprout } from "lucide-react";
import { getDict, isLocale, type Locale } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";
import { PageShell, Reveal } from "@/components/ui";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return isLocale(locale) ? pageMeta(locale, "/skills", getDict(locale).skills.heading) : {};
}

export default async function Skills({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  const locale = (isLocale(raw) ? raw : "en") as Locale;
  const t = getDict(locale);
  const items = [
    { icon: Code2, name: "Java", desc: t.skills.java },
    { icon: Cpu, name: "C++", desc: t.skills.cpp },
  ];
  return (
    <PageShell title={t.skills.heading} intro={t.skills.intro}>
      <div className="grid gap-6 sm:grid-cols-2">
        {items.map((s, i) => (
          <Reveal key={s.name} delay={i * 0.08}>
            <article className="glass group h-full rounded-3xl p-8 transition hover:ring-1 hover:ring-accent/50">
              <span className="grid size-14 place-items-center rounded-2xl bg-accent/15 text-accent ring-1 ring-accent/40">
                <s.icon size={28} aria-hidden />
              </span>
              <h2 className="mt-5 text-2xl font-extrabold" dir="ltr">{s.name}</h2>
              <p className="mt-2 leading-relaxed text-soft">{s.desc}</p>
            </article>
          </Reveal>
        ))}
      </div>
      <Reveal className="mt-6">
        <p className="glass flex items-center gap-3 rounded-3xl p-6 text-soft">
          <Sprout className="shrink-0 text-accent" size={22} aria-hidden /> {t.skills.growing}
        </p>
      </Reveal>
    </PageShell>
  );
}
