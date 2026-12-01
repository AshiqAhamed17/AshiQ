import type { MetadataRoute } from "next";
import { writeupEntries } from "@/lib/writeups";
import { siteConfig } from "@/site.config";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.contact.siteUrl;
  const now = new Date();

  return [
    { url: base, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${base}/writeups`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    ...writeupEntries.map((w) => ({
      url: `${base}/writeups/${w.slug}`,
      lastModified: new Date(w.date),
      changeFrequency: "yearly" as const,
      priority: 0.6,
    })),
  ];
}
