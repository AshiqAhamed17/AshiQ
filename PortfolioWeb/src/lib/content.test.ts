/// <reference types="bun" />
import { afterAll, beforeAll, describe, expect, test } from "bun:test";
import { mkdtemp, mkdir, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { byKind, loadPosts, parsePost } from "./content";

const fm = (fields: string, body = "Some words here.") => `---\n${fields}\n---\n${body}\n`;

describe("parsePost", () => {
  test("writing post", () => {
    const p = parsePost("writing/hello.mdx", fm("title: Hello\ndate: 2026-12-05\nsummary: First post\ntags: [ZK, Rust]"));
    expect(p).toMatchObject({ kind: "writing", slug: "hello", href: "/writing/hello", date: "2026-12-05", tags: ["zk", "rust"], draft: false });
  });

  test("ctf post with series and challenge number", () => {
    const p = parsePost("ctf/damn-vulnerable-defi/truster.mdx", fm("title: Truster\ndate: 2026-12-06\nsummary: s\nchallenge: 3"));
    expect(p).toMatchObject({ kind: "ctf", series: "damn-vulnerable-defi", challenge: 3, href: "/writeups/ctf/damn-vulnerable-defi/truster" });
  });

  test("aoc day with rust and lean status", () => {
    const p = parsePost(
      "aoc/2026/day-07.mdx",
      fm("title: Bridge Repair\ndate: 2026-12-07\nsummary: s\nstars: 2\nrust: { file: src/bin/07.rs, runtime: 1.2ms }\nlean: { status: proven }"),
    );
    expect(p).toMatchObject({ kind: "aoc", year: 2026, day: 7, stars: 2, href: "/aoc/2026/7", lean: { status: "proven" } });
  });

  test("unquoted YAML dates are normalised", () => {
    expect(parsePost("writing/a.mdx", fm("title: A\ndate: 2026-12-05\nsummary: s")).date).toBe("2026-12-05");
  });

  test("clear errors for bad frontmatter", () => {
    expect(() => parsePost("writing/a.mdx", fm("date: 2026-12-05\nsummary: s"))).toThrow("content/writing/a.mdx: `title` is required");
    expect(() => parsePost("writing/a.mdx", fm("title: A\ndate: 5 Dec\nsummary: s"))).toThrow("`date` must be YYYY-MM-DD");
    expect(() => parsePost("ctf/x/a.mdx", fm("title: A\ndate: 2026-12-05\nsummary: s"))).toThrow("`challenge`");
    expect(() => parsePost("aoc/2026/day-1.mdx", fm("title: A\ndate: 2026-12-05\nsummary: s"))).toThrow("day-NN.mdx");
    expect(() => parsePost("aoc/2026/day-01.mdx", fm("title: A\ndate: 2026-12-05\nsummary: s\nstars: 3"))).toThrow("`stars`");
    expect(() => parsePost("aoc/2026/day-01.mdx", fm("title: A\ndate: 2026-12-05\nsummary: s\nlean: { status: maybe }"))).toThrow("`lean.status`");
    expect(() => parsePost("notes/a.mdx", fm("title: A\ndate: 2026-12-05\nsummary: s"))).toThrow("unexpected location");
  });
});

describe("loadPosts", () => {
  let root: string;

  beforeAll(async () => {
    root = await mkdtemp(join(tmpdir(), "content-"));
    await mkdir(join(root, "writing"), { recursive: true });
    await mkdir(join(root, "aoc/2026"), { recursive: true });
    await writeFile(join(root, "writing/old.mdx"), fm("title: Old\ndate: 2026-01-01\nsummary: s"));
    await writeFile(join(root, "writing/new.mdx"), fm("title: New\ndate: 2026-12-01\nsummary: s"));
    await writeFile(join(root, "writing/wip.mdx"), fm("title: WIP\ndate: 2026-12-02\nsummary: s\ndraft: true"));
    await writeFile(join(root, "writing/_template.mdx"), "not even valid frontmatter");
    await writeFile(join(root, "aoc/2026/day-01.mdx"), fm("title: Day 1\ndate: 2026-12-01\nsummary: s\nstars: 2"));
  });

  afterAll(() => rm(root, { recursive: true, force: true }));

  test("newest first, templates skipped, drafts hidden in production", async () => {
    const posts = await loadPosts(root, false);
    expect(posts.map((p) => p.title)).toEqual(["Day 1", "New", "Old"]);
  });

  test("drafts included when asked (next dev)", async () => {
    const posts = await loadPosts(root, true);
    expect(posts.map((p) => p.title)).toContain("WIP");
  });

  test("byKind narrows the type", async () => {
    const aoc = byKind(await loadPosts(root, false), "aoc");
    expect(aoc.map((p) => p.day)).toEqual([1]);
  });

  test("missing content folder means no posts, not a crash", async () => {
    expect(await loadPosts(join(root, "nope"), false)).toEqual([]);
  });
});

describe("templates", () => {
  test("every _template.mdx is valid frontmatter for its folder", async () => {
    const { readFile } = await import("node:fs/promises");
    const root = join(process.cwd(), "content");
    for (const file of ["writing/_template.mdx", "ctf/damn-vulnerable-defi/_template.mdx", "aoc/2026/_template.mdx"]) {
      const asPost = file.replace("_template", file.startsWith("aoc") ? "day-07" : "example");
      expect(() => parsePost(asPost, "")).toThrow(); // sanity: empty file is invalid
      const p = parsePost(asPost, await readFile(join(root, file), "utf8"));
      expect(p.draft).toBe(true);
    }
  });
});
