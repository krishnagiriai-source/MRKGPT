import type { MetadataRoute } from "next";
import { getSeoPages } from "@/lib/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://www.mrkfoods.in";
  const now = new Date();
  const seoRoutes = Object.keys(getSeoPages()).map((slug) => ({
    url: `${base}/${slug}/`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  return [
    { url: `${base}/`, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${base}/updates/`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    ...seoRoutes,
  ];
}
