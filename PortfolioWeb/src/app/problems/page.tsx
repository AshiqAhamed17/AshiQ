import Link from "next/link";
import PageHeader from "@/components/posts/page-header";
import { aocYears, unlockedDays } from "@/content/aoc";
import { codeforces, cses, otherPlatforms } from "@/content/problems";
import { fetchCodeforces } from "@/lib/codeforces";
import { byKind, loadPosts } from "@/lib/content";
import { buildMetadata } from "@/lib/metadata";

export const revalidate = 3600;

export const metadata = buildMetadata({
  title: "Problem solving",
  description: "Ashiq Ahamed's competitive programming and problem-solving record: Codeforces, CSES, Advent of Code and more, in Rust and Lean 4.",
  path: "/problems",
});

function Stat({ label, value, href }: { label: string; value: string; href?: string }) {
  return (
    <div>
      <dt className="text-[10px] tracking-[0.12em] text-dim uppercase">{label}</dt>
      <dd className="m-0 mt-0.5 text-[15px] font-medium tabular-nums">
        {href ? (
          <a href={href} target="_blank" rel="noopener noreferrer" className="border-b border-dim hover:border-foreground">
            {value} ↗
          </a>
        ) : (
          value
        )}
      </dd>
    </div>
  );
}

function Card({ title, href, external, note, children }: { title: string; href?: string; external?: boolean; note: string; children: React.ReactNode }) {
  const heading = <h2 className="m-0 text-[17px] font-bold">{title}</h2>;
  return (
    <section className="border border-line bg-panel p-5">
      <p className="m-0 flex items-baseline justify-between gap-3">
        {heading}
        {href &&
          (external ? (
            <a href={href} target="_blank" rel="noopener noreferrer" className="border-b border-dim text-xs hover:border-foreground">
              profile ↗
            </a>
          ) : (
            <Link href={href} className="border-b border-dim text-xs hover:border-foreground">
              open →
            </Link>
          ))}
      </p>
      <dl className="m-0 mt-4 flex flex-wrap gap-x-8 gap-y-3">{children}</dl>
      <p className="mt-4 mb-0 font-sans text-[13.5px] leading-[1.6] text-soft">{note}</p>
    </section>
  );
}

export default async function Problems() {
  const [cf, posts] = await Promise.all([fetchCodeforces(codeforces.handle), loadPosts()]);
  const aoc = aocYears[aocYears.length - 1];
  const aocPosts = byKind(posts, "aoc").filter((p) => p.year === aoc.year);
  const aocStars = aocPosts.reduce((n, p) => n + p.stars, 0);

  return (
    <main id="main" className="mx-auto max-w-[1140px] px-4 pb-10 md:px-6 md:pb-28">
      <PageHeader command="cargo run --bin problems" title="Problem solving">
        <p className="mb-0 max-w-[62ch] font-sans text-[15px] leading-[1.65] text-soft">
          Where I practise data structures, algorithms and proofs. Contests on Codeforces, the CSES problem set in order, and Advent of Code each December, with solutions in Rust and, increasingly, Lean 4.
        </p>
      </PageHeader>

      <div className="mt-14 grid gap-3 md:grid-cols-2">
        <Card
          title="Codeforces"
          href={codeforces.url}
          external
          note={cf ? "Live from the Codeforces API, refreshed hourly." : "Codeforces is unreachable right now; see the profile for current numbers."}
        >
          {cf ? (
            <>
              <Stat label="rating" value={String(cf.rating)} />
              <Stat label="max" value={String(cf.maxRating)} />
              <Stat label="rank" value={cf.rank} />
              <Stat label="contests" value={String(cf.contests)} />
              <Stat label="solved" value={String(cf.solved)} />
            </>
          ) : (
            <Stat label="handle" value={codeforces.handle} />
          )}
        </Card>

        <Card title="CSES Problem Set" href={cses.url} external note={cses.note}>
          <Stat label="solved" value={cses.solved > 0 ? String(cses.solved) : "starting"} />
        </Card>

        <Card
          title={`Advent of Code ${aoc.year}`}
          href={`/aoc/${aoc.year}`}
          note="Every day in Rust, then the core of the solution proved correct in Lean 4. Written up day by day."
        >
          <Stat label="stars" value={`${aocStars} / ${aoc.days * 2}`} />
          <Stat label="unlocked" value={`${unlockedDays(aoc).length} / ${aoc.days}`} />
          <Stat label="written up" value={String(aocPosts.length)} />
        </Card>

        <Card title="Earlier" note="Older practice, kept for context.">
          {otherPlatforms.map((p) => (
            <Stat key={p.name} label={p.name} value={p.stat} href={p.url} />
          ))}
        </Card>
      </div>
    </main>
  );
}
