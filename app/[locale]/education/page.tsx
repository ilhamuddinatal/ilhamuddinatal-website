import { BookOpen, GraduationCap } from "lucide-react";
import { getDict, isLocale, type Locale } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";
import { PageShell, Reveal } from "@/components/ui";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return isLocale(locale) ? pageMeta(locale, "/education", getDict(locale).education.heading) : {};
}

export default async function Education({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  const locale = (isLocale(raw) ? raw : "en") as Locale;
  const t = getDict(locale);
  return (
    <PageShell title={t.education.heading}>
      <Reveal>
        <ol className="relative ms-4 space-y-8 border-s border-accent/30 ps-10">
          <li className="relative">
            <span className="absolute -start-[3.35rem] grid size-11 place-items-center rounded-full bg-navy-900 text-accent ring-1 ring-accent/50">
              <GraduationCap size={21} aria-hidden />
            </span>
            <article className="glass rounded-3xl p-7">
              <h2 className="text-2xl font-extrabold">{t.education.university}</h2>
              <p className="mt-1.5 flex items-center gap-2 text-soft"><BookOpen size={16} aria-hidden />{t.education.faculty}</p>
              <p className="mt-3 inline-block rounded-full bg-accent/15 px-4 py-1.5 font-bold text-accent ring-1 ring-accent/40">
                {t.education.semester}
              </p>
            </article>
          </li>
        </ol>
        <p className="mt-8 text-sm text-soft">{t.education.note}</p>
      </Reveal>
    </PageShell>
  );
}
