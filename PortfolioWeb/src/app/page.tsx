import Marquee from "@/components/marquee";
import MerkleExplorer from "@/components/merkle-explorer";
import SkinPicker from "@/components/skin-picker";
import StatusBar from "@/components/status-bar";
import { getLiveData } from "@/lib/live-data";
import { buildMetadata } from "@/lib/metadata";
import { siteConfig } from "@/site.config";

export const metadata = buildMetadata({ path: "/" });

// Live numbers are refreshed at most hourly (the GitHub fetch shares this window).
export const revalidate = 3600;

// Temporary home while the redesign is built section by section (tasks.md §3).
export default async function Home() {
  const { identity, projects } = siteConfig;
  const live = await getLiveData();

  return (
    <>
      <Marquee
        data={{
          source: live.source,
          root: live.root,
          total: live.total,
          streak: live.streak,
          findings: live.findings,
          ethglobal: live.ethglobal,
        }}
      />
      <main className="mx-auto max-w-[1140px] px-4 py-10 md:px-6 md:pb-28">
        <header className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <span className="font-medium">ashiq.dev</span>
          <SkinPicker />
        </header>

        <section className="grid border border-line bg-panel md:grid-cols-[minmax(0,1fr)_minmax(0,1.08fr)]">
          <div className="min-w-0 p-5 md:p-7">
            <p className="text-mute">
              <span className="text-foreground">{identity.handle}</span> ~ › whoami
            </p>
            <h1 className="my-3 font-display text-4xl font-bold [letter-spacing:var(--disp-track)] [text-transform:var(--disp-case)] md:text-6xl">
              {identity.name}
            </h1>
            <p className="mb-5 text-xs tracking-[0.06em] text-mute uppercase">{identity.tagline}</p>
            <p className="max-w-[52ch] font-sans text-[17px] leading-relaxed text-soft">
              {identity.lede.map((seg, i) =>
                seg.strong ? (
                  <strong key={i} className="font-medium text-foreground">
                    {seg.text}
                  </strong>
                ) : (
                  <span key={i}>{seg.text}</span>
                ),
              )}
            </p>
            <p className="mt-3 max-w-[56ch] font-sans text-sm text-mute">{identity.sub}</p>
          </div>
          <div className="min-w-0 border-t border-line p-5 md:border-t-0 md:border-l md:p-7">
            <MerkleExplorer days={live.days} root={live.root} source={live.source} />
          </div>
        </section>

        <p className="mt-8 text-dim">
          {projects
            .map((p) => {
              const r = live.repos[p.slug];
              return r ? `${p.title} ★${r.stars} · pushed ${r.pushedAt.slice(0, 10)}` : p.title;
            })
            .join("  |  ")}
        </p>
        <p className="mt-2 text-dim">
          findings: {live.findings.reports} reports · {live.findings.high} high · {live.findings.medium} medium ·{" "}
          {live.activeDays}/{live.days.length} active days · streak {live.streak} · public repos {live.publicRepos ?? "—"}
        </p>
      </main>
      <StatusBar
        data={{
          source: live.source,
          root: live.root,
          total: live.total,
          days: live.days.length,
          sparkline: live.sparkline,
          ethglobal: live.ethglobal,
        }}
      />
    </>
  );
}
