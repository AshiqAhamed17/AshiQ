/**
 * Codeforces profile for /problems, from the public API, cached for an hour.
 * Returns `null` if the API is down; callers must render without it.
 */
import "server-only";

const API = "https://codeforces.com/api";

export interface CodeforcesProfile {
  rating: number;
  maxRating: number;
  rank: string;
  maxRank: string;
  contests: number;
  solved: number;
}

async function call<T>(method: string, query: string): Promise<T | null> {
  try {
    const res = await fetch(`${API}/${method}?${query}`, { next: { revalidate: 3600 }, signal: AbortSignal.timeout(8000) });
    if (!res.ok) return null;
    const body = (await res.json()) as { status: string; result: T };
    return body.status === "OK" ? body.result : null;
  } catch {
    return null;
  }
}

export async function fetchCodeforces(handle: string): Promise<CodeforcesProfile | null> {
  const h = encodeURIComponent(handle);
  const [info, rated, subs] = await Promise.all([
    call<{ rating: number; maxRating: number; rank: string; maxRank: string }[]>("user.info", `handles=${h}`),
    call<unknown[]>("user.rating", `handle=${h}`),
    call<{ verdict?: string; problem: { contestId?: number; index: string } }[]>("user.status", `handle=${h}&from=1&count=10000`),
  ]);
  const user = info?.[0];
  if (!user) return null;
  const solved = new Set(
    (subs ?? []).filter((s) => s.verdict === "OK").map((s) => `${s.problem.contestId ?? "x"}${s.problem.index}`),
  ).size;
  return {
    rating: user.rating,
    maxRating: user.maxRating,
    rank: user.rank,
    maxRank: user.maxRank,
    contests: rated?.length ?? 0,
    solved,
  };
}
