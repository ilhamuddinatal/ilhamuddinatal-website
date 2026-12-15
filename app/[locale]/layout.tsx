import type { Metadata } from "next";
import { notFound } from "next/navigation";
import "../globals.css";
import { manrope, notoArabic } from "@/lib/fonts";
import { dir, getDict, isLocale, locales, type Locale } from "@/lib/i18n";
import { pageMeta, personJsonLd } from "@/lib/seo";
import { Footer, Header } from "@/components/chrome";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return isLocale(locale) ? pageMeta(locale, "") : {};
}

export default async function LocaleLayout({
  children, params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale: Locale = raw;
  const t = getDict(locale);
  return (
    <html lang={locale === "ps" ? "ps" : "en"} dir={dir(locale)} className={`${manrope.variable} ${notoArabic.variable}`}>
      <body className="min-h-screen bg-navy-950 antialiased">
        <a href="#content" className="sr-only focus:not-sr-only focus:absolute focus:start-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-accent focus:px-4 focus:py-2 focus:font-bold focus:text-navy-950">
          {t.a11y.skip}
        </a>
        <Header locale={locale} />
        <div id="content">{children}</div>
        <Footer locale={locale} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }} />
      </body>
    </html>
  );
}
