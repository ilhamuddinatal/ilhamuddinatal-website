import type { Metadata } from "next";
import { getDict, type Locale } from "@/lib/i18n";
import { profile, siteUrl } from "@/lib/content";

export function pageMeta(locale: Locale, path: string, title?: string, description?: string): Metadata {
  const t = getDict(locale);
  const fullTitle = title ? `${title} — Ilhamuddin Atal` : `Ilhamuddin Atal — ${t.title} | ${t.slogan}`;
  const desc = description ?? t.intro;
  const url = `${siteUrl}/${locale}${path}`;
  return {
    metadataBase: new URL(siteUrl),
    title: fullTitle,
    description: desc,
    alternates: {
      canonical: url,
      languages: { en: `${siteUrl}/en${path}`, ps: `${siteUrl}/ps${path}` },
    },
    openGraph: {
      type: "website", url, title: fullTitle, description: desc,
      siteName: "Ilhamuddin Atal", locale: locale === "ps" ? "ps_AF" : "en_US",
      images: [{ url: "/portrait.jpg", width: 809, height: 1080, alt: profile.name }],
    },
    twitter: { card: "summary", title: fullTitle, description: desc },
    robots: { index: true, follow: true },
    manifest: "/manifest.webmanifest",
    applicationName: "ATAL",
    appleWebApp: {
      capable: true,
      title: "ATAL",
      statusBarStyle: "black-translucent",
    },
    icons: {
      icon: [
        { url: "/app-icon/192", sizes: "192x192", type: "image/png" },
        { url: "/app-icon/512", sizes: "512x512", type: "image/png" },
      ],
      apple: [{ url: "/app-icon/180", sizes: "180x180", type: "image/png" }],
    },
    other: { "mobile-web-app-capable": "yes", "apple-mobile-web-app-capable": "yes" },
  };
}

export const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.title,
  slogan: profile.slogan,
  url: siteUrl,
  email: profile.email,
  sameAs: [profile.github],
  alumniOf: { "@type": "CollegeOrUniversity", name: profile.university },
  knowsAbout: ["Java", "C++", "Web Development"],
};
