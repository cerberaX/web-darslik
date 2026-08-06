import type { MetadataRoute } from "next";
import { locales, publicPaths } from "@/i18n";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://cerbera.uz";
  const lastModified = new Date();
  return locales.flatMap((locale) => [
    { url: `${baseUrl}/${locale}`, lastModified, changeFrequency: "weekly", priority: 1 },
    ...publicPaths.map((path) => ({ url: `${baseUrl}/${locale}/${path}`, lastModified, changeFrequency: "monthly" as const, priority: path === "services" ? 0.9 : 0.7 }))
  ]);
}
