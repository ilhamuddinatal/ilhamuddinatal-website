import { Download, FileClock } from "lucide-react";
import { getDict, isLocale, type Locale } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";
import { profile } from "@/lib/content";
import { EmptyState, PageShell, Reveal } from "@/components/ui";
import { getCmsProfile, getCmsSkills, pick } from "@/lib/cms";

export const revalidate = 60;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return isLocale(locale) ? pageMeta(locale, "/cv", getDict(locale).cv.heading) : {};
}

export default async function Cv({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  const locale = (isLocale(raw) ? raw : "en") as Locale;
  const t = getDict(locale);
  const [cms, cmsSkills] = await Promise.all([getCmsProfile(), getCmsSkills()]);
  const cvUrl = cms?.cv_url || profile.cvUrl;
  const intro = pick(locale, cms?.intro_en, cms?.intro_ps) || t.intro;
  const skillNames = cmsSkills.length > 0 ? cmsSkills.map((s) => s.name).join(" · ") : "Java · C++";
  return (
    <PageShell title={t.cv.heading} intro={intro}>
      <Reveal>
        <section className="glass rounded-3xl p-8">
          <h2 className="text-2xl font-extrabold">{(cms?.full_name || profile.name).toUpperCase()}</h2>
          <p className="font-semibold text-accent">{t.title} — {t.slogan}</p>
          <dl className="mt-7 grid gap-5 sm:grid-cols-3">
            <div>
              <dt className="text-sm font-bold uppercase tracking-wide text-soft">{t.cv.education}</dt>
              <dd className="mt-1.5">{t.education.university}<br />{t.education.faculty}<br />{t.education.semester}</dd>
            </div>
            <div>
              <dt className="text-sm font-bold uppercase tracking-wide text-soft">{t.cv.skills}</dt>
              <dd className="mt-1.5" dir="ltr">{skillNames}</dd>
            </div>
            <div>
              <dt className="text-sm font-bold uppercase tracking-wide text-soft">{t.cv.contact}</dt>
              <dd className="mt-1.5" dir="ltr">{cms?.email || profile.email}<br />{cms?.whatsapp || profile.whatsappDisplay}</dd>
            </div>
          </dl>
        </section>
      </Reveal>
      <Reveal className="mt-6">
        {cvUrl ? (
          <a href={cvUrl} download className="glow inline-flex items-center gap-2 rounded-full bg-accent px-7 py-3 font-bold text-navy-950">
            <Download size={17} aria-hidden /> CV (PDF)
          </a>
        ) : (
          <>
            <FileClock className="mx-auto mb-5 text-accent" size={40} aria-hidden />
            <EmptyState title={t.cv.placeholderTitle} text={t.cv.placeholder} />
          </>
        )}
      </Reveal>
    </PageShell>
  );
}
