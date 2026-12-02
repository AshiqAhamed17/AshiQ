import "server-only";

/**
 * A file from a public GitHub repo, cached for an hour. Used for AoC
 * solutions so the code lives in one place (the solutions repo) and the
 * post always shows what's actually committed. null if it can't be fetched.
 */
export async function fetchRepoFile(repo: string, branch: string, path: string): Promise<string | null> {
  if (!repo || !path) return null;
  try {
    const res = await fetch(`https://raw.githubusercontent.com/${repo}/${branch}/${path}`, { next: { revalidate: 3600 } });
    return res.ok ? await res.text() : null;
  } catch {
    return null;
  }
}

export const repoBlobUrl = (repo: string, branch: string, path: string) => `https://github.com/${repo}/blob/${branch}/${path}`;
