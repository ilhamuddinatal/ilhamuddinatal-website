import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/content";

const paths = ["", "/about", "/skills", "/projects", "/education", "/certificates",
  "/services", "/blog", "/contact", "/cv", "/privacy", "/terms", "/search"];

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.flatMap((path) =>
    (["en", "ps"] as const).map((locale) => ({
      url: `${siteUrl}/${locale}${path}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: path === "" ? 1 : 0.7,
      alternates: {
        languages: { en: `${siteUrl}/en${path}`, ps: `${siteUrl}/ps${path}` },
      },
    }))
  );
}
