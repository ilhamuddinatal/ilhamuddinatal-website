import { BookOpen, GraduationCap, Presentation, ScrollText } from "lucide-react";
import { getDict, isLocale, type Locale } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";
import { PageShell, Reveal } from "@/components/ui";
import { SpotlightCard } from "@/components/effects";
import { bi, historicalMarks, presentations, profileTexts, subjects } from "@/lib/profile";
import { getCmsEducation, pick } from "@/lib/cms";

export const revalidate = 60;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return isLocale(locale) ? pageMeta(locale, "/education", getDict(locale).education.heading) : {};
}

export default async function Education({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  const locale = (isLocale(raw) ? raw : "en") as Locale;
  const t = getDict(locale);
  const L = (v: { en: string; ps: string }) => bi(locale, v);
  const cmsEducation = await getCmsEducation();
  const mainEdu = cmsEducation[0];
  const extraEdu = cmsEducation.slice(1);

  return (
    <PageShell title={t.education.heading}>
      <Reveal>
        <ol className="relative ms-4 space-y-8 border-s-2 border-accent/25 ps-10">
          <li className="relative">
            <span className="pulse-ring absolute -start-[3.35rem] grid size-11 place-items-center rounded-full bg-navy-900 text-accent ring-1 ring-accent/50">
              <GraduationCap size={21} aria-hidden />
            </span>
            <SpotlightCard className="glass rounded-3xl p-7">
              <h2 className="text-2xl font-extrabold">{mainEdu ? pick(locale, mainEdu.institution_en, mainEdu.institution_ps) : t.education.university}</h2>
              <p className="mt-1.5 flex items-center gap-2 text-soft"><BookOpen size={16} aria-hidden />{mainEdu ? pick(locale, mainEdu.field_en, mainEdu.field_ps) || t.education.faculty : t.education.faculty}</p>
              <p className="mt-3 inline-block rounded-full bg-accent/15 px-4 py-1.5 font-bold text-accent ring-1 ring-accent/40">
                {mainEdu?.semester || t.education.semester}
              </p>
              <p className="mt-4 leading-relaxed text-soft">{t.about.p2}</p>
            </SpotlightCard>
          </li>
        </ol>
      </Reveal>

      {extraEdu.length > 0 && (
        <div className="mt-8 grid gap-6 sm:grid-cols-2">
          {extraEdu.map((e, i) => (
            <Reveal key={e.id} delay={i * 0.07}>
              <SpotlightCard className="glass h-full rounded-3xl p-7">
                <h2 className="flex items-center gap-2 text-xl font-bold">
                  <GraduationCap className="text-accent" size={22} aria-hidden />
                  {pick(locale, e.institution_en, e.institution_ps)}
                </h2>
                {pick(locale, e.field_en, e.field_ps) ? (
                  <p className="mt-2 flex items-center gap-2 text-soft">
                    <BookOpen size={16} aria-hidden />{pick(locale, e.field_en, e.field_ps)}
                  </p>
                ) : null}
                {e.semester ? (
                  <p className="mt-3 inline-block rounded-full bg-accent/15 px-4 py-1.5 font-bold text-accent ring-1 ring-accent/40">{e.semester}</p>
                ) : null}
                {(e.start_date || e.end_date) ? (
                  <p className="mt-3 text-sm text-soft" dir="ltr">{e.start_date ?? ""}{e.end_date ? ` — ${e.end_date}` : ""}</p>
                ) : null}
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      )}

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <Reveal>
          <SpotlightCard className="glass h-full rounded-3xl p-7">
            <h2 className="flex items-center gap-2 text-xl font-bold"><BookOpen className="text-accent" size={22} aria-hidden />{L(profileTexts.subjectsTitle)}</h2>
            <div className="mt-5 flex flex-wrap gap-2" dir="ltr">
              {subjects.map((s) => (
                <span key={s.en} className="rounded-full bg-white/5 px-3.5 py-1.5 text-sm font-semibold ring-1 ring-white/12 transition hover:ring-accent/50">{s.en}</span>
              ))}
            </div>
          </SpotlightCard>
        </Reveal>
        <Reveal delay={0.08}>
          <SpotlightCard className="glass h-full rounded-3xl p-7">
            <h2 className="flex items-center gap-2 text-xl font-bold"><Presentation className="text-accent" size={22} aria-hidden />{L(profileTexts.presentationsTitle)}</h2>
            <ul className="mt-5 space-y-3">
              {presentations.map((p, i) => (
                <li key={p.en} className="flex items-center gap-3 rounded-2xl bg-white/5 px-5 py-3.5 ring-1 ring-white/10">
                  <span className="grid size-8 shrink-0 place-items-center rounded-full bg-accent/15 font-extrabold text-accent ring-1 ring-accent/40" dir="ltr">{i + 1}</span>
                  <span className="font-semibold">{L(p)}</span>
                </li>
              ))}
            </ul>
          </SpotlightCard>
        </Reveal>
      </div>

      <Reveal className="mt-6">
        <SpotlightCard className="glass rounded-3xl p-7">
          <h2 className="flex items-center gap-2 text-xl font-bold"><ScrollText className="text-accent" size={22} aria-hidden />{L(profileTexts.marksTitle)}</h2>
          <p className="mt-2 text-sm leading-relaxed text-soft">{L(profileTexts.marksNote)}</p>
          <div className="mt-5 overflow-x-auto">
            <table className="w-full min-w-[420px] text-start">
              <thead>
                <tr className="border-b border-white/12 text-sm text-soft">
                  <th className="py-3 pe-4 text-start font-bold">{L(profileTexts.subjectCol)}</th>
                  <th className="py-3 text-start font-bold">{L(profileTexts.marksCol)}</th>
                  <th className="py-3" aria-hidden />
                </tr>
              </thead>
              <tbody>
                {historicalMarks.map((row) => {
                  const value = parseInt(row.marks, 10);
                  return (
                    <tr key={row.subject.en} className="border-b border-white/8 last:border-0">
                      <td className="py-3.5 pe-4 font-semibold">{L(row.subject)}</td>
                      <td className="py-3.5 font-extrabold text-accent" dir="ltr">{row.marks}</td>
                      <td className="w-36 py-3.5 ps-4">
                        <span className="block h-2 overflow-hidden rounded-full bg-white/10" aria-hidden>
                          <span className="block h-full rounded-full bg-gradient-to-r from-accent to-sky-300" style={{ width: `${(value / 20) * 100}%` }} />
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <p className="mt-5 text-sm text-soft">{t.education.note}</p>
        </SpotlightCard>
      </Reveal>
    </PageShell>
  );
}
