import { getDict, isLocale, type Locale } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";
import { PageShell } from "@/components/ui";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return isLocale(locale) ? pageMeta(locale, "/privacy", getDict(locale).privacy.heading) : {};
}

export default async function Privacy({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  const locale = (isLocale(raw) ? raw : "en") as Locale;
  const t = getDict(locale);
  return (
    <PageShell title={t.privacy.heading}>
      <div className="glass max-w-3xl space-y-5 rounded-3xl p-8 leading-relaxed text-soft">
        {t.privacy.body.map((p) => <p key={p.slice(0, 24)}>{p}</p>)}
      </div>
    </PageShell>
  );
}
