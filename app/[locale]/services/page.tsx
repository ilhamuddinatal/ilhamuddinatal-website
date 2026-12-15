import { AppWindow, Globe, LayoutDashboard, MonitorSmartphone } from "lucide-react";
import { getDict, isLocale, type Locale } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";
import { PageShell, Reveal } from "@/components/ui";
import { getCmsServices, pick } from "@/lib/cms";

export const revalidate = 60;

const icons = [Globe, MonitorSmartphone, AppWindow, LayoutDashboard];

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return isLocale(locale) ? pageMeta(locale, "/services", getDict(locale).services.heading) : {};
}

export default async function Services({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  const locale = (isLocale(raw) ? raw : "en") as Locale;
  const t = getDict(locale);
  const cmsServices = await getCmsServices();
  const items = cmsServices.length > 0
    ? cmsServices.map((s, i) => ({
        name: pick(locale, s.name_en, s.name_ps),
        desc: pick(locale, s.description_en, s.description_ps) || t.services.items[i]?.desc || "",
      }))
    : t.services.items;
  return (
    <PageShell title={t.services.heading} intro={t.services.intro}>
      <div className="grid gap-6 sm:grid-cols-2">
        {items.map((s, i) => {
          const Icon = icons[i % icons.length];
          return (
            <Reveal key={s.name} delay={i * 0.07}>
              <article className="glass h-full rounded-3xl p-8 transition hover:ring-1 hover:ring-accent/50">
                <span className="grid size-14 place-items-center rounded-2xl bg-accent/15 text-accent ring-1 ring-accent/40">
                  <Icon size={27} aria-hidden />
                </span>
                <h2 className="mt-5 text-xl font-extrabold">{s.name}</h2>
                <p className="mt-2 leading-relaxed text-soft">{s.desc}</p>
              </article>
            </Reveal>
          );
        })}
      </div>
    </PageShell>
  );
}
