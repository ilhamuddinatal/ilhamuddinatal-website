import { Award } from "lucide-react";
import { getDict, isLocale, type Locale } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";
import { EmptyState, PageShell, Reveal } from "@/components/ui";
import { getCmsCertificates, pick } from "@/lib/cms";

export const revalidate = 60;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return isLocale(locale) ? pageMeta(locale, "/certificates", getDict(locale).certificates.heading) : {};
}

export default async function Certificates({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  const locale = (isLocale(raw) ? raw : "en") as Locale;
  const t = getDict(locale);
  const certs = await getCmsCertificates();
  return (
    <PageShell title={t.certificates.heading}>
      {certs.length === 0 ? (
        <Reveal>
          <Award className="mx-auto mb-6 text-accent" size={44} aria-hidden />
          <EmptyState title={t.certificates.emptyTitle} text={t.certificates.empty} />
        </Reveal>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2">
          {certs.map((c, i) => (
            <Reveal key={c.id} delay={i * 0.07}>
              <article className="glass h-full overflow-hidden rounded-3xl ring-1 ring-white/10">
                {c.image_url ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={c.image_url} alt={pick(locale, c.title_en, c.title_ps)} className="h-52 w-full object-cover" loading="lazy" />
                ) : null}
                <div className="p-7">
                  <Award className="mb-3 text-accent" size={28} aria-hidden />
                  <h2 className="text-xl font-extrabold">{pick(locale, c.title_en, c.title_ps)}</h2>
                  {c.issuer ? <p className="mt-1 text-soft">{c.issuer}</p> : null}
                  {c.issued_on ? <p className="mt-1 text-sm text-soft">{c.issued_on}</p> : null}
                  {c.file_url ? (
                    <a href={c.file_url} target="_blank" rel="noreferrer" className="mt-4 inline-block font-bold text-accent hover:underline">
                      {locale === "ps" ? "سرټیفکېټ وګوره" : "View certificate"} →
                    </a>
                  ) : null}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      )}
    </PageShell>
  );
}
