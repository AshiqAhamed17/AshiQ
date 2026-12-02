import Link from "next/link";
import SectionHeading from "@/components/sections/section-heading";
import SeriesProgress from "@/components/posts/series-progress";
import { SeverityChips } from "@/components/severity";
import { series as allSeries } from "@/content/series";
import { byKind, loadPosts } from "@/lib/content";
import { buildMetadata } from "@/lib/metadata";
import { writeupEntries, type WriteupEntry } from "@/lib/writeups";
import { siteConfig } from "@/site.config";

export const metadata = buildMetadata({
  title: "Writeups",
  description: "Smart-contract audit reports and Web3 CTF writeups by Ashiq Ahamed, rendered from the original reports on GitHub.",
  path: "/writeups",
});

function Entry({ w }: { w: WriteupEntry }) {
  return (
    <li className="group relative grid gap-x-6 gap-y-3 border-b border-line px-5 py-5 last:border-0 md:grid-cols-[150px_minmax(0,1fr)] md:px-6">
      <div className="text-xs text-dim">
        <p className="m-0 tabular-nums">{w.date}</p>
        <p className="m-0 mt-1">{w.platform}</p>
      </div>
      <div className="min-w-0">
        <h3 className="m-0 flex flex-wrap items-baseline gap-x-3 gap-y-1 text-[15px] font-medium">
          <Link href={`/writeups/${w.slug}`} className="after:absolute after:inset-0 group-hover:underline">
            {w.title}
          </Link>
          <SeverityChips severities={w.severities} />
        </h3>
        <p className="mt-2 mb-0 max-w-[72ch] font-sans text-sm leading-[1.65] text-mute">{w.summary}</p>
        {w.highlight && <p className="mt-3 mb-0 max-w-[72ch] border-l-2 border-sev/50 pl-3 font-sans text-[13.5px] leading-[1.6] text-soft">{w.highlight}</p>}
        <p className="mt-3 mb-0 text-xs text-dim">
          {w.techstacks.join(" · ")} <span className="text-mute group-hover:text-foreground">· read report →</span>
        </p>
      </div>
    </li>
  );
}

export default async function WriteupsPage() {
  const ctfPosts = byKind(await loadPosts(), "ctf");
  const { security } = siteConfig;
  const byDate = [...writeupEntries].sort((a, b) => b.date.localeCompare(a.date));
  const audits = byDate.filter((w) => w.category === "Audit");
  const ctf = byDate.filter((w) => w.category === "CTF");
  const count = (k: "high" | "medium") => writeupEntries.reduce((n, w) => n + (w.severities?.[k] ?? 0), 0);

  return (
    <main id="main" className="mx-auto max-w-[1140px] px-4 pb-10 md:px-6 md:pb-28">
      <section className="border border-line bg-panel p-5 md:px-7 md:py-[26px]">
        <p className="m-0 text-mute">
          <b className="font-medium text-foreground">ashiq@eth</b> ~ › ls writeups/
        </p>
        <h1 className="mt-3 mb-3 font-display text-[clamp(32px,5vw,52px)] leading-none font-bold [letter-spacing:var(--disp-track)] [text-transform:var(--disp-case)]">
          Writeups
        </h1>
        <p className="mb-5 max-w-[62ch] font-sans text-[15px] leading-[1.65] text-soft">
          Audit reports and CTF writeups, rendered from the original reports on GitHub. I care about why a bug exists and which
          design assumption failed, not just the pattern.
        </p>
        <dl className="m-0 flex flex-wrap gap-x-8 gap-y-3 text-xs">
          {[
            ["reports here", String(writeupEntries.length)],
            ["high findings", String(count("high"))],
            ["medium findings", String(count("medium"))],
            ["writeups total", security.writeupsCount],
            ["codehawks first flight", security.codehawksRank],
          ].map(([k, v]) => (
            <div key={k}>
              <dt className="text-[10px] tracking-[0.12em] text-dim uppercase">{k}</dt>
              <dd className="m-0 mt-0.5 text-[15px] font-medium tabular-nums">{v}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="mt-14">
        <SectionHeading title="audits" note={`${audits.length} reports`} />
        <ul className="m-0 list-none border border-line bg-panel p-0">
          {audits.map((w) => (
            <Entry key={w.slug} w={w} />
          ))}
        </ul>
      </section>

      <section className="mt-14">
        <SectionHeading title="ctf series" note={`${allSeries.length} in progress`} />
        <ul className="m-0 mb-6 grid list-none gap-[18px] p-0 md:grid-cols-2">
          {allSeries.map((s) => (
            <li key={s.slug} className="group relative border border-line bg-panel px-5 py-4 hover:border-foreground">
              <h3 className="m-0 text-[15px] font-medium">
                <Link href={`/writeups/ctf/${s.slug}`} className="after:absolute after:inset-0">
                  {s.title} →
                </Link>
              </h3>
              <p className="mt-1.5 mb-4 font-sans text-sm leading-[1.6] text-mute">{s.description}</p>
              <SeriesProgress series={s} solved={ctfPosts.filter((p) => p.series === s.slug).length} />
            </li>
          ))}
        </ul>
        <SectionHeading title="ctf" as="h3" note={`${ctf.length} series`} />
        <ul className="m-0 list-none border border-line bg-panel p-0">
          {ctf.map((w) => (
            <Entry key={w.slug} w={w} />
          ))}
        </ul>
      </section>

      <p className="mt-8 max-w-[72ch] font-sans text-sm leading-[1.65] text-mute">
        I also audited 10+ private codebases across DeFi and ZK protocols as a blockchain developer intern at{" "}
        <a href="https://www.hooman.digital/" target="_blank" rel="noopener noreferrer" className="border-b border-dim text-soft hover:border-foreground">
          Hooman Digital
        </a>
        . Those reports aren&apos;t public. {security.platforms}.
      </p>
    </main>
  );
}
