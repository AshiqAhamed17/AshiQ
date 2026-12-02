import { notFound } from "next/navigation";
import CodeTabs, { type CodeTab } from "@/components/posts/code-tabs";
import PostPage from "@/components/posts/post-page";
import { getAocYear } from "@/content/aoc";
import { byKind, loadPosts } from "@/lib/content";
import { highlightFile } from "@/lib/mdx";
import { buildMetadata } from "@/lib/metadata";
import { fetchRepoFile, repoBlobUrl } from "@/lib/repo-file";

export const revalidate = 3600;
export const dynamicParams = false;

export async function generateStaticParams() {
  return byKind(await loadPosts(), "aoc").map((p) => ({ year: String(p.year), day: String(p.day) }));
}

async function findDay(year: string, day: string) {
  const posts = byKind(await loadPosts(), "aoc")
    .filter((p) => p.year === Number(year))
    .sort((a, b) => a.day - b.day);
  const i = posts.findIndex((p) => p.day === Number(day));
  return { posts, i };
}

export async function generateMetadata({ params }: { params: Promise<{ year: string; day: string }> }) {
  const { year, day } = await params;
  const { posts, i } = await findDay(year, day);
  const post = posts[i];
  return buildMetadata({ title: post ? `AoC ${year} day ${day}: ${post.title}` : undefined, description: post?.summary, path: `/aoc/${year}/${day}` });
}

const leanText = { proven: "core logic proved in Lean 4", partial: "Lean 4 proof in progress", none: "no Lean proof" } as const;

export default async function AocDay({ params }: { params: Promise<{ year: string; day: string }> }) {
  const { year, day } = await params;
  const cfg = getAocYear(Number(year));
  const { posts, i } = await findDay(year, day);
  if (!cfg || i < 0) notFound();
  const post = posts[i];

  const tabs: CodeTab[] = [];
  for (const [label, file, lang] of [
    ["rust", post.rust?.file, "rust"],
    ["lean", post.lean?.file, "lean4"],
  ] as const) {
    if (!file) continue;
    const code = await fetchRepoFile(cfg.repo, cfg.branch, file);
    tabs.push({
      label,
      href: cfg.repo ? repoBlobUrl(cfg.repo, cfg.branch, file) : undefined,
      content: code ? await highlightFile(code, lang) : <p className="py-6 text-sm text-dim">{file} isn&apos;t available from the solutions repo yet.</p>,
    });
  }

  return (
    <PostPage
      post={post}
      crumb={{ href: `/aoc/${year}`, label: `~/aoc/${year}` }}
      meta={
        <>
          day {post.day} · <span className="text-trusted">{"★".repeat(post.stars) || "no stars yet"}</span>
        </>
      }
      before={
        <dl className="mx-auto mt-6 grid max-w-[780px] grid-cols-[90px_minmax(0,1fr)] gap-x-4 gap-y-2 border border-line bg-panel p-4 text-[13px]">
          <dt className="text-public">rust</dt>
          <dd className="m-0 text-soft">{post.rust ? `solved${post.rust.runtime ? ` · ${post.rust.runtime}` : ""}` : "not yet"}</dd>
          <dt className="text-proven">lean</dt>
          <dd className="m-0 text-soft">{post.lean ? leanText[post.lean.status] : "not started"}</dd>
          <dt className="text-mute">puzzle</dt>
          <dd className="m-0">
            <a href={`https://adventofcode.com/${year}/day/${post.day}`} target="_blank" rel="noopener noreferrer" className="border-b border-dim text-soft hover:border-foreground">
              adventofcode.com/{year}/day/{post.day} ↗
            </a>
          </dd>
        </dl>
      }
      after={<CodeTabs tabs={tabs} />}
      newer={posts[i - 1]}
      older={posts[i + 1]}
      navLabels={["← previous day", "next day →"]}
    />
  );
}
