import { Award } from "lucide-react";
import { getDict, isLocale, type Locale } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";
import { EmptyState, PageShell, Reveal } from "@/components/ui";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return isLocale(locale) ? pageMeta(locale, "/certificates", getDict(locale).certificates.heading) : {};
}

export default async function Certificates({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  const locale = (isLocale(raw) ? raw : "en") as Locale;
  const t = getDict(locale);
  return (
    <PageShell title={t.certificates.heading}>
      <Reveal>
        <Award className="mx-auto mb-6 text-accent" size={44} aria-hidden />
        <EmptyState title={t.certificates.emptyTitle} text={t.certificates.empty} />
      </Reveal>
    </PageShell>
  );
}
