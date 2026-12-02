/**
 * Posts written in this repo as MDX, under content/:
 *
 *   content/writing/<slug>.mdx            → /writing/<slug>
 *   content/ctf/<series>/<slug>.mdx       → /writeups/ctf/<series>/<slug>
 *   content/aoc/<year>/day-NN.mdx         → /aoc/<year>/<N>
 *
 * Files starting with "_" are templates and never published. Posts with
 * `draft: true` show in `next dev` only. Frontmatter is validated when the
 * site builds, so a typo fails the build instead of shipping a broken page.
 */
import { readdir, readFile } from "node:fs/promises";
import { join, relative } from "node:path";
import matter from "gray-matter";

export const CONTENT_ROOT = join(process.cwd(), "content");

export type Kind = "writing" | "ctf" | "aoc";
export type ProofStatus = "proven" | "partial" | "none";

interface Base {
  kind: Kind;
  slug: string;
  title: string;
  /** YYYY-MM-DD */
  date: string;
  summary: string;
  tags: string[];
  draft: boolean;
  /** Site path of the post. */
  href: string;
  /** Path relative to content/, for error messages and "edit on GitHub". */
  file: string;
  body: string;
  readingMinutes: number;
}

export interface WritingPost extends Base {
  kind: "writing";
}

export interface CtfPost extends Base {
  kind: "ctf";
  series: string;
  /** Challenge number within the series, for ordering. */
  challenge: number;
}

export interface AocPost extends Base {
  kind: "aoc";
  year: number;
  day: number;
  /** 0, 1 or 2 */
  stars: number;
  rust?: { file?: string; runtime?: string };
  lean?: { file?: string; status: ProofStatus };
}

export type Post = WritingPost | CtfPost | AocPost;

class FrontmatterError extends Error {
  constructor(file: string, msg: string) {
    super(`content/${file}: ${msg}`);
  }
}

const isDate = (v: unknown) => typeof v === "string" && /^\d{4}-\d{2}-\d{2}$/.test(v);

/** gray-matter turns unquoted YAML dates into Date objects; normalise back to YYYY-MM-DD. */
function str(v: unknown) {
  return v instanceof Date ? v.toISOString().slice(0, 10) : v;
}

function base(kind: Kind, file: string, slug: string, href: string, data: Record<string, unknown>, body: string): Base {
  const title = data.title;
  const date = str(data.date);
  const summary = data.summary;
  if (typeof title !== "string" || !title.trim()) throw new FrontmatterError(file, "`title` is required");
  if (!isDate(date)) throw new FrontmatterError(file, "`date` must be YYYY-MM-DD");
  if (typeof summary !== "string" || !summary.trim()) throw new FrontmatterError(file, "`summary` is required");
  const tags = data.tags ?? [];
  if (!Array.isArray(tags) || !tags.every((t) => typeof t === "string")) throw new FrontmatterError(file, "`tags` must be a list of strings");
  const words = body.split(/\s+/).filter(Boolean).length;
  return {
    kind,
    slug,
    title,
    date: date as string,
    summary,
    tags: tags.map((t) => t.toLowerCase()),
    draft: data.draft === true,
    href,
    file,
    body,
    readingMinutes: Math.max(1, Math.round(words / 220)),
  };
}

export function parsePost(file: string, raw: string): Post {
  const { data, content } = matter(raw);
  const parts = file.replace(/\.mdx$/, "").split("/");

  if (parts[0] === "writing" && parts.length === 2) {
    const slug = parts[1];
    return { ...base("writing", file, slug, `/writing/${slug}`, data, content), kind: "writing" };
  }

  if (parts[0] === "ctf" && parts.length === 3) {
    const [, series, slug] = parts;
    const challenge = data.challenge;
    if (typeof challenge !== "number" || !Number.isInteger(challenge) || challenge < 1) {
      throw new FrontmatterError(file, "`challenge` must be a positive whole number");
    }
    return { ...base("ctf", file, slug, `/writeups/ctf/${series}/${slug}`, data, content), kind: "ctf", series, challenge };
  }

  if (parts[0] === "aoc" && parts.length === 3) {
    const year = Number(parts[1]);
    const m = parts[2].match(/^day-(\d{2})$/);
    if (!Number.isInteger(year) || !m) throw new FrontmatterError(file, "AoC posts live at content/aoc/<year>/day-NN.mdx");
    const day = Number(m[1]);
    const stars = data.stars ?? 0;
    if (![0, 1, 2].includes(stars as number)) throw new FrontmatterError(file, "`stars` must be 0, 1 or 2");
    const rust = data.rust as AocPost["rust"] | undefined;
    const lean = data.lean as AocPost["lean"] | undefined;
    if (lean && !["proven", "partial", "none"].includes(lean.status)) {
      throw new FrontmatterError(file, "`lean.status` must be proven, partial or none");
    }
    return {
      ...base("aoc", file, `${day}`, `/aoc/${year}/${day}`, data, content),
      kind: "aoc",
      year,
      day,
      stars: stars as number,
      rust,
      lean,
    };
  }

  throw new FrontmatterError(file, "unexpected location; see the layout at the top of src/lib/content.ts");
}

async function walk(dir: string): Promise<string[]> {
  let entries;
  try {
    entries = await readdir(dir, { withFileTypes: true });
  } catch {
    return [];
  }
  const out: string[] = [];
  for (const e of entries) {
    const p = join(dir, e.name);
    if (e.isDirectory()) out.push(...(await walk(p)));
    else if (e.name.endsWith(".mdx") && !e.name.startsWith("_")) out.push(p);
  }
  return out;
}

/** Every published post, newest first. Drafts are included only outside production. */
export async function loadPosts(root = CONTENT_ROOT, includeDrafts = process.env.NODE_ENV !== "production"): Promise<Post[]> {
  const files = await walk(root);
  const posts = await Promise.all(files.map(async (f) => parsePost(relative(root, f), await readFile(f, "utf8"))));
  return posts.filter((p) => includeDrafts || !p.draft).sort((a, b) => b.date.localeCompare(a.date) || a.title.localeCompare(b.title));
}

export const byKind = <K extends Kind>(posts: Post[], kind: K) => posts.filter((p): p is Extract<Post, { kind: K }> => p.kind === kind);
