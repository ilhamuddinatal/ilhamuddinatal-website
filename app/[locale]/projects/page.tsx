import { FolderClock } from "lucide-react";
import { getDict, isLocale, type Locale } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";
import { EmptyState, PageShell, Reveal } from "@/components/ui";

// NOTE: ATAL SMART CAMPUS / ATAL PROPERTIES / ATAL FINANCE exist only as
// draft, approval-pending records (lib/content.ts + admin). They are
// intentionally NOT listed here until the owner approves publication.
export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return isLocale(locale) ? pageMeta(locale, "/projects", getDict(locale).projects.heading) : {};
}

export default async function Projects({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  const locale = (isLocale(raw) ? raw : "en") as Locale;
  const t = getDict(locale);
  return (
    <PageShell title={t.projects.heading}>
      <Reveal>
        <div className="glass rounded-3xl p-10 text-center">
          <FolderClock className="mx-auto text-accent" size={44} aria-hidden />
          <div className="mt-5"><EmptyState title={t.projects.soonTitle} text={t.projects.soon} /></div>
        </div>
      </Reveal>
    </PageShell>
  );
}
