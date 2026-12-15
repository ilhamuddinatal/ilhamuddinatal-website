import { getDict, isLocale, type Locale } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";
import { PageShell } from "@/components/ui";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return isLocale(locale) ? pageMeta(locale, "/terms", getDict(locale).terms.heading) : {};
}

export default async function Terms({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  const locale = (isLocale(raw) ? raw : "en") as Locale;
  const t = getDict(locale);
  return (
    <PageShell title={t.terms.heading}>
      <div className="glass max-w-3xl space-y-5 rounded-3xl p-8 leading-relaxed text-soft">
        {t.terms.body.map((p) => <p key={p.slice(0, 24)}>{p}</p>)}
      </div>
    </PageShell>
  );
}
