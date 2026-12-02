import "server-only";
import { loadPosts } from "@/lib/content";
import { writeupEntries } from "@/lib/writeups";

/** One entry in /log and the RSS feed: MDX posts plus the GitHub-sourced writeups. */
export interface FeedEntry {
  kind: "writing" | "ctf" | "aoc" | "audit";
  title: string;
  /** YYYY-MM-DD, used for sorting and RSS. */
  date: string;
  /** What to show; a year-only writeup shows "2025", not a made-up day. */
  displayDate: string;
  summary: string;
  href: string;
  tags: string[];
  draft: boolean;
}

export async function loadFeed(): Promise<FeedEntry[]> {
  const posts = (await loadPosts()).map((p) => ({
    kind: p.kind,
    title: p.kind === "aoc" ? `AoC ${p.year} · day ${p.day}: ${p.title}` : p.title,
    date: p.date,
    displayDate: p.date,
    summary: p.summary,
    href: p.href,
    tags: p.tags,
    draft: p.draft,
  }));
  const writeups = writeupEntries.map((w) => ({
    kind: w.category === "CTF" ? ("ctf" as const) : ("audit" as const),
    title: w.title,
    // "2025" (year-only CTF series) sorts as the start of that year.
    date: /^\d{4}$/.test(w.date) ? `${w.date}-01-01` : w.date,
    displayDate: w.date,
    summary: w.summary,
    href: `/writeups/${w.slug}`,
    tags: ["security", ...w.techstacks.map((t) => t.toLowerCase())],
    draft: false,
  }));
  return [...posts, ...writeups].sort((a, b) => b.date.localeCompare(a.date));
}
