import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/content";
import { languages } from "@/lib/learn";

const paths = ["", "/learn", "/about", "/skills", "/projects", "/education", "/certificates",
  "/services", "/blog", "/contact", "/cv", "/privacy", "/terms", "/search"];

const learnPaths = languages.flatMap((l) => [
  `/learn/${l.slug}`,
  ...l.lessons.map((lesson) => `/learn/${l.slug}/${lesson.slug}`),
]);

export default function sitemap(): MetadataRoute.Sitemap {
  return [...paths, ...learnPaths].flatMap((path) =>
    (["en", "ps"] as const).map((locale) => ({
      url: `${siteUrl}/${locale}${path}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: path === "" ? 1 : path.startsWith("/learn") ? 0.8 : 0.7,
      alternates: {
        languages: { en: `${siteUrl}/en${path}`, ps: `${siteUrl}/ps${path}` },
      },
    }))
  );
}
