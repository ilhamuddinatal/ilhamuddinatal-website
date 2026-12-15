import { getDict, isLocale, type Locale } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";
import { PageShell } from "@/components/ui";
import { SiteSearch } from "@/components/site-search";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return isLocale(locale) ? pageMeta(locale, "/search", getDict(locale).search.heading) : {};
}

export default async function SearchPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  const locale = (isLocale(raw) ? raw : "en") as Locale;
  const t = getDict(locale);
  return (
    <PageShell title={t.search.heading}>
      <SiteSearch locale={locale} />
    </PageShell>
  );
}
