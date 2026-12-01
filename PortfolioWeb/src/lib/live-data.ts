/**
 * Everything on the site that is computed rather than written: one snapshot,
 * built on the server, passed down to every data-driven piece (Merkle tree,
 * status bar, theme marquees, timing tower) so they always agree.
 */
import "server-only";
import { cache } from "react";
import { fetchGitHubSnapshot, dayRange } from "@/lib/github";
import { merkleRoot, type Day } from "@/lib/merkle";
import { writeupEntries } from "@/lib/writeups";
import { MERKLE_DAYS, siteConfig } from "@/site.config";

export interface LiveRepo {
  stars: number;
  pushedAt: string;
}

export interface LiveData {
  /** "github" when the numbers are real; "unavailable" when the API/token failed. */
  source: "github" | "unavailable";
  generatedAt: string;
  /** MERKLE_DAYS consecutive days, oldest first. All zero when unavailable. */
  days: Day[];
  /** Hex SHA-256 Merkle root over `days`. */
  root: string;
  /** Sum of `days` (the same window the root commits to). */
  total: number;
  /** All-time contributions since the account was created; null when unavailable. */
  lifetime: number | null;
  /** Last 60 daily counts, for the status-bar sparkline. */
  sparkline: number[];
  /** Days in the window with at least one contribution. */
  activeDays: number;
  /** Longest run of consecutive active days ending today (0 if today is empty). */
  streak: number;
  publicRepos: number | null;
  followers: number | null;
  /** Keyed by project slug. */
  repos: Record<string, LiveRepo>;
  findings: { reports: number; high: number; medium: number; total: number };
  ethglobal: number;
}

function streakEndingToday(days: Day[]): number {
  let n = 0;
  for (let i = days.length - 1; i >= 0 && days[i].count > 0; i--) n++;
  return n;
}

function findingCounts() {
  let high = 0;
  let medium = 0;
  let total = 0;
  for (const w of writeupEntries) {
    const s = w.severities ?? {};
    high += s.high ?? 0;
    medium += s.medium ?? 0;
    total += Object.values(s).reduce((a, b) => a + (b ?? 0), 0);
  }
  return { reports: writeupEntries.length, high, medium, total };
}

/** Deduplicated per request; the GitHub fetch itself is cached for an hour. */
export const getLiveData = cache(async (): Promise<LiveData> => {
  const { github, projects, hackathons } = siteConfig;

  const snapshot = await fetchGitHubSnapshot({
    username: github.username,
    repos: projects.map((p) => p.repo),
    days: MERKLE_DAYS,
  });

  const days: Day[] = snapshot?.days ?? dayRange(new Date(), MERKLE_DAYS).map((date) => ({ date, count: 0 }));

  const repos: Record<string, LiveRepo> = {};
  for (const p of projects) {
    const r = snapshot?.repos[p.repo];
    if (r) repos[p.slug] = { stars: r.stars, pushedAt: r.pushedAt };
  }

  return {
    source: snapshot ? "github" : "unavailable",
    generatedAt: new Date().toISOString(),
    days,
    root: await merkleRoot(days),
    total: days.reduce((a, d) => a + d.count, 0),
    lifetime: snapshot?.lifetimeContributions ?? null,
    sparkline: days.slice(-60).map((d) => d.count),
    activeDays: days.filter((d) => d.count > 0).length,
    streak: streakEndingToday(days),
    publicRepos: snapshot?.publicRepos ?? null,
    followers: snapshot?.followers ?? null,
    repos,
    findings: findingCounts(),
    ethglobal: hackathons.filter((h) => "ethglobal" in h && h.ethglobal).length,
  };
});
