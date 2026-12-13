import type { MetadataRoute } from "next";
import { aocYears } from "@/content/aoc";
import { series } from "@/content/series";
import { deepDives } from "@/content/work";
import { loadPosts } from "@/lib/content";
import { writeupEntries } from "@/lib/writeups";
import { siteConfig } from "@/site.config";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = siteConfig.contact.siteUrl;
  const now = new Date();

  return [
    { url: base, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${base}/writeups`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/writing`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: `${base}/log`, lastModified: now, changeFrequency: "weekly", priority: 0.7 },
    { url: `${base}/problems`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    ...aocYears.map((y) => ({ url: `${base}/aoc/${y.year}`, lastModified: now, changeFrequency: "daily" as const, priority: 0.7 })),
    ...series.map((s) => ({ url: `${base}/writeups/ctf/${s.slug}`, lastModified: now, changeFrequency: "weekly" as const, priority: 0.6 })),
    ...(await loadPosts()).filter((p) => !p.draft).map((p) => ({ url: `${base}${p.href}`, lastModified: new Date(p.date), changeFrequency: "monthly" as const, priority: 0.7 })),
    ...deepDives.map((d) => ({ url: `${base}/work/${d.slug}`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.9 })),
    ...writeupEntries.map((w) => ({
      url: `${base}/writeups/${w.slug}`,
      lastModified: new Date(w.date),
      changeFrequency: "yearly" as const,
      priority: 0.6,
    })),
  ];
}
