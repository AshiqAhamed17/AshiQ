import { loadFeed } from "@/lib/feed";
import { siteConfig } from "@/site.config";

export const revalidate = 3600;

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** RSS 2.0 for everything in /log. */
export async function GET() {
  const base = siteConfig.contact.siteUrl;
  const items = (await loadFeed())
    .filter((e) => !e.draft)
    .slice(0, 50)
    .map(
      (e) => `    <item>
      <title>${esc(e.title)}</title>
      <link>${base}${e.href}</link>
      <guid>${base}${e.href}</guid>
      <pubDate>${new Date(`${e.date}T00:00:00Z`).toUTCString()}</pubDate>
      <category>${e.kind}</category>
      <description>${esc(e.summary)}</description>
    </item>`,
    )
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${esc(siteConfig.identity.name)}</title>
    <link>${base}/log</link>
    <atom:link href="${base}/feed.xml" rel="self" type="application/rss+xml"/>
    <description>Essays, audit reports, CTF writeups and Advent of Code.</description>
    <language>en</language>
${items}
  </channel>
</rss>
`;
  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
