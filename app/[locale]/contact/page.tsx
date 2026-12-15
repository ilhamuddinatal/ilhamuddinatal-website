import { Github, Mail, MessageCircle } from "lucide-react";
import { getDict, isLocale, type Locale } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";
import { profile } from "@/lib/content";
import { PageShell, Reveal } from "@/components/ui";
import { ContactForm } from "@/components/contact-form";
import { getCmsProfile } from "@/lib/cms";

export const revalidate = 60;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return isLocale(locale) ? pageMeta(locale, "/contact", getDict(locale).contact.heading) : {};
}

export default async function Contact({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  const locale = (isLocale(raw) ? raw : "en") as Locale;
  const t = getDict(locale);
  const cms = await getCmsProfile();
  const email = cms?.email || profile.email;
  const whatsappDigits = (cms?.whatsapp || "").replace(/[^\d]/g, "");
  const cards = [
    { icon: Mail, label: t.contact.email, value: email, href: `mailto:${email}` },
    {
      icon: MessageCircle, label: t.contact.whatsapp,
      value: cms?.whatsapp || profile.whatsappDisplay,
      href: whatsappDigits ? `https://wa.me/${whatsappDigits}` : profile.whatsappUrl,
    },
    {
      icon: Github, label: t.contact.github,
      value: (cms?.github || profile.github).replace("https://", ""),
      href: cms?.github || profile.github,
    },
    ...(cms?.linkedin
      ? [{ icon: Github, label: "LinkedIn", value: cms.linkedin.replace("https://", ""), href: cms.linkedin }]
      : []),
  ];
  return (
    <PageShell title={t.contact.heading} intro={t.contact.intro}>
      <div className="grid gap-6 lg:grid-cols-[.85fr_1.15fr]">
        <Reveal>
          <div className="grid gap-4">
            {cards.map((c) => (
              <a key={c.label} href={c.href} target={c.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer"
                className="glass flex items-center gap-4 rounded-3xl p-6 transition hover:ring-1 hover:ring-accent/50">
                <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-accent/15 text-accent ring-1 ring-accent/40">
                  <c.icon size={22} aria-hidden />
                </span>
                <span>
                  <span className="block text-sm font-semibold text-soft">{c.label}</span>
                  <span className="block font-bold" dir="ltr">{c.value}</span>
                </span>
              </a>
            ))}
          </div>
        </Reveal>
        <Reveal delay={0.1}><ContactForm locale={locale} /></Reveal>
      </div>
    </PageShell>
  );
}
