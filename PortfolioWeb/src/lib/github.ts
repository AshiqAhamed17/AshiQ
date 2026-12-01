/**
 * GitHub data for the live parts of the site: one GraphQL request for the
 * snapshot plus one for the all-time contribution total, cached by Next for
 * an hour. Every function degrades to `null` when the
 * token is missing or GitHub is down; callers must render without it.
 */
import "server-only";
import type { Day } from "@/lib/merkle";

const ENDPOINT = "https://api.github.com/graphql";
const REVALIDATE_SECONDS = 3600;

export interface RepoStats {
  stars: number;
  pushedAt: string; // ISO timestamp
  url: string;
}

export interface GitHubSnapshot {
  /** Exactly `days` consecutive UTC days ending today, oldest first. */
  days: Day[];
  publicRepos: number;
  followers: number;
  /** All contributions since the account was created; null if that query failed. */
  lifetimeContributions: number | null;
  /** Keyed by "owner/name" as passed in. Missing or private repos are absent. */
  repos: Record<string, RepoStats>;
}

interface CalendarDay {
  date: string;
  contributionCount: number;
}

interface RepoNode {
  stargazerCount: number;
  pushedAt: string;
  url: string;
}

interface GraphResponse {
  data?: {
    user: {
      createdAt: string;
      followers: { totalCount: number };
      repositories: { totalCount: number };
      contributionsCollection: {
        contributionCalendar: { weeks: { contributionDays: CalendarDay[] }[] };
      };
    } | null;
  } & Record<string, RepoNode | null | unknown>;
  errors?: { message: string }[];
}

const isoDay = (d: Date) => d.toISOString().slice(0, 10);

/** Consecutive UTC dates, `count` long, ending on `end`. */
export function dayRange(end: Date, count: number): string[] {
  const out: string[] = [];
  for (let i = count - 1; i >= 0; i--) {
    const d = new Date(Date.UTC(end.getUTCFullYear(), end.getUTCMonth(), end.getUTCDate() - i));
    out.push(isoDay(d));
  }
  return out;
}

async function graphql<T>(token: string, query: string, variables: Record<string, unknown>): Promise<T | null> {
  const res = await fetch(ENDPOINT, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify({ query, variables }),
    next: { revalidate: REVALIDATE_SECONDS },
  });
  if (!res.ok) return null;
  return (await res.json()) as T;
}

/**
 * GitHub caps a contributionsCollection at one year, so the all-time total
 * is one aliased collection per calendar year since the account was created.
 */
async function fetchLifetimeContributions(token: string, username: string, createdAt: string, now: Date) {
  const start = new Date(createdAt);
  const fields: string[] = [];
  for (let y = start.getUTCFullYear(), i = 0; y <= now.getUTCFullYear(); y++, i++) {
    const from = new Date(Math.max(Date.UTC(y, 0, 1), start.getTime())).toISOString();
    const to = (y === now.getUTCFullYear() ? now : new Date(Date.UTC(y + 1, 0, 1))).toISOString();
    fields.push(`y${i}: contributionsCollection(from: "${from}", to: "${to}") { contributionCalendar { totalContributions } }`);
  }
  type Years = { data?: { user: Record<string, { contributionCalendar: { totalContributions: number } }> | null } };
  const json = await graphql<Years>(token, `query($login: String!) { user(login: $login) { ${fields.join("\n")} } }`, { login: username });
  const years = json?.data?.user;
  if (!years) return null;
  return Object.values(years).reduce((sum, y) => sum + y.contributionCalendar.totalContributions, 0);
}

export async function fetchGitHubSnapshot({
  username,
  repos,
  days,
  now = new Date(),
}: {
  username: string;
  repos: string[];
  days: number;
  now?: Date;
}): Promise<GitHubSnapshot | null> {
  const token = process.env.GITHUB_TOKEN;
  if (!token) return null;

  const dates = dayRange(now, days);
  const from = `${dates[0]}T00:00:00Z`;
  const to = now.toISOString();

  // One aliased field per repo keeps this to a single round trip.
  const repoFields = repos
    .map((full, i) => {
      const [owner, name] = full.split("/");
      return `r${i}: repository(owner: ${JSON.stringify(owner)}, name: ${JSON.stringify(name)}) { stargazerCount pushedAt url }`;
    })
    .join("\n");

  const query = `query($login: String!, $from: DateTime!, $to: DateTime!) {
    user(login: $login) {
      createdAt
      followers { totalCount }
      repositories(ownerAffiliations: OWNER, privacy: PUBLIC) { totalCount }
      contributionsCollection(from: $from, to: $to) {
        contributionCalendar { weeks { contributionDays { date contributionCount } } }
      }
    }
    ${repoFields}
  }`;

  try {
    const json = await graphql<GraphResponse>(token, query, { login: username, from, to });
    const user = json?.data?.user;
    if (!user) return null;

    const counts = new Map<string, number>();
    for (const week of user.contributionsCollection.contributionCalendar.weeks) {
      for (const d of week.contributionDays) counts.set(d.date, d.contributionCount);
    }

    const repoStats: Record<string, RepoStats> = {};
    repos.forEach((full, i) => {
      // A missing/private repo comes back null with a NOT_FOUND error; skip it.
      const node = json?.data?.[`r${i}`] as RepoNode | null | undefined;
      if (node) repoStats[full] = { stars: node.stargazerCount, pushedAt: node.pushedAt, url: node.url };
    });

    return {
      days: dates.map((date) => ({ date, count: counts.get(date) ?? 0 })),
      publicRepos: user.repositories.totalCount,
      followers: user.followers.totalCount,
      lifetimeContributions: await fetchLifetimeContributions(token, username, user.createdAt, now).catch(() => null),
      repos: repoStats,
    };
  } catch {
    return null;
  }
}
