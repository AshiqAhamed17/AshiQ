import Link from "next/link";
import { notFound } from "next/navigation";
import PageHeader from "@/components/posts/page-header";
import { aocYears, getAocYear, unlockedDays } from "@/content/aoc";
import { byKind, loadPosts, type AocPost } from "@/lib/content";
import { buildMetadata } from "@/lib/metadata";

// Unlock state follows real time, refreshed hourly.
export const revalidate = 3600;
export const dynamicParams = false;

export function generateStaticParams() {
  return aocYears.map((y) => ({ year: String(y.year) }));
}

export async function generateMetadata({ params }: { params: Promise<{ year: string }> }) {
  const { year } = await params;
  return buildMetadata({
    title: `Advent of Code ${year}`,
    description: `Ashiq Ahamed's Advent of Code ${year}: every day solved in Rust, then proved correct in Lean 4.`,
    path: `/aoc/${year}`,
  });
}

const leanGlyph = { proven: "∎ proven", partial: "◐ partial", none: "— no proof" } as const;

export default async function AocCalendar({ params }: { params: Promise<{ year: string }> }) {
  const { year: y } = await params;
  const cfg = getAocYear(Number(y));
  if (!cfg) notFound();

  const posts = byKind(await loadPosts(), "aoc").filter((p) => p.year === cfg.year);
  const byDay = new Map<number, AocPost>(posts.map((p) => [p.day, p]));
  const days = Array.from({ length: cfg.days }, (_, i) => i + 1);
  const open = new Set(unlockedDays(cfg));
  const unlocked = open.size;
  const stars = posts.reduce((n, p) => n + p.stars, 0);
  const rust = posts.filter((p) => p.rust).length;
  const proven = posts.filter((p) => p.lean?.status === "proven").length;

  return (
    <main id="main" className="mx-auto max-w-[1140px] px-4 pb-10 md:px-6 md:pb-28">
      <PageHeader command={`cargo run --bin aoc-${cfg.year}`} title={`Advent of Code ${cfg.year}`}>
        <p className="mb-5 max-w-[62ch] font-sans text-[15px] leading-[1.65] text-soft">{cfg.goal}</p>
        <dl className="m-0 flex flex-wrap gap-x-8 gap-y-3 text-xs">
          {[
            ["stars", `${stars} / ${cfg.days * 2}`],
            ["unlocked", `${unlocked} / ${cfg.days}`],
            ["written up", `${posts.length}`],
            ["rust", `${rust}`],
            ["lean proven", `${proven}`],
          ].map(([k, v]) => (
            <div key={k}>
              <dt className="text-[10px] tracking-[0.12em] text-dim uppercase">{k}</dt>
              <dd className="m-0 mt-0.5 text-[15px] font-medium tabular-nums">{v}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-4 mb-0 flex flex-wrap gap-x-5 gap-y-2 text-xs">
          <a href={`https://adventofcode.com/${cfg.year}`} target="_blank" rel="noopener noreferrer" className="border-b border-dim hover:border-foreground">
            adventofcode.com/{cfg.year} ↗
          </a>
          {cfg.repo && (
            <a href={`https://github.com/${cfg.repo}`} target="_blank" rel="noopener noreferrer" className="border-b border-dim hover:border-foreground">
              solutions repo ↗
            </a>
          )}
        </p>
      </PageHeader>

      <ol className="m-0 mt-14 grid list-none grid-cols-2 gap-3 p-0 sm:grid-cols-3 md:grid-cols-4" aria-label={`Advent of Code ${cfg.year} days`}>
        {days.map((d) => {
          const post = byDay.get(d);
          const isOpen = open.has(d);
          const tile = (
            <>
              <p className="m-0 flex items-baseline justify-between">
                <span className="text-[26px] font-bold tabular-nums">{String(d).padStart(2, "0")}</span>
                <span className="text-sm tracking-[0.2em]" aria-label={`${post?.stars ?? 0} stars`}>
                  <span className={post && post.stars >= 1 ? "text-trusted" : "text-line"}>★</span>
                  <span className={post && post.stars >= 2 ? "text-trusted" : "text-line"}>★</span>
                </span>
              </p>
              {post ? (
                <>
                  <p className="mt-2 mb-0 truncate text-[13px] text-foreground">{post.title}</p>
                  <p className="mt-1.5 mb-0 text-[11.5px] text-mute">
                    {post.rust && <span className="text-public">rust{post.rust.runtime && ` ${post.rust.runtime}`}</span>}
                    {post.lean && <span className={`ml-2 ${post.lean.status === "proven" ? "text-proven" : "text-mute"}`}>{leanGlyph[post.lean.status]}</span>}
                  </p>
                </>
              ) : (
                <p className="mt-2 mb-0 text-[12px] text-dim">{isOpen ? "unlocked · not written up yet" : "locked"}</p>
              )}
            </>
          );
          return (
            <li key={d}>
              {post ? (
                <Link href={post.href} className="block h-full border border-line bg-panel px-4 py-3.5 hover:border-foreground">
                  {tile}
                </Link>
              ) : (
                <div className={`h-full border border-dashed border-line px-4 py-3.5 ${isOpen ? "" : "opacity-60"}`}>{tile}</div>
              )}
            </li>
          );
        })}
      </ol>

      <p className="mt-8 max-w-[72ch] font-sans text-[13px] leading-[1.6] text-mute">
        Puzzle inputs aren&apos;t published, as the Advent of Code author asks. Each day links its Rust solution and, where it exists, the Lean 4
        proof of the core logic.
      </p>
    </main>
  );
}
