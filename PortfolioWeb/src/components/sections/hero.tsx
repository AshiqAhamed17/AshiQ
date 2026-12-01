import MerkleExplorer from "@/components/merkle-explorer";
import { Clock, CopyButton, TypedCommand } from "@/components/client-bits";
import type { LiveData } from "@/lib/live-data";
import { siteConfig } from "@/site.config";

const btn = "inline-flex items-center gap-2 border border-line px-3.5 py-2 hover:border-foreground";

/** Red Bull skin only: the projects as an F1 timing tower, from config facts and live data. */
function TimingTower({ live }: { live: LiveData }) {
  const { projects, security } = siteConfig;
  const fact = (slug: string, key: string) => projects.find((p) => p.slug === slug)?.facts.find((f) => f.key === key)?.value;
  const rows = [
    { code: "PRLX", name: "Parallax", gap: fact("parallax", "throughput"), sector: "text-[var(--purple)]" },
    { code: "QODD", name: "QuietOdds", gap: `${fact("quietodds", "tests")} tests`, sector: "text-proven" },
    { code: "ZKAL", name: "ZK-AfterLife", gap: "proof ✓", sector: "text-proven" },
    { code: "FIND", name: "findings", gap: security.writeupsCount, sector: "text-mute" },
  ];
  return (
    <div className="f1-only mt-[22px] max-w-[400px] border border-line bg-[#071029] font-[family-name:var(--font-titillium)] text-[12.5px] font-bold" aria-label="Projects as a timing tower">
      <div className="flex justify-between bg-[var(--rb)] px-2.5 py-[5px] tracking-[0.16em] text-white">
        <span>LAP {live.lifetime?.toLocaleString("en") ?? "—"} / ∞</span>
        <span>INTERVAL</span>
      </div>
      {rows.map((r, i) => (
        <div key={r.code} className={`grid grid-cols-[30px_6px_52px_minmax(0,1fr)_auto] items-center gap-2 border-t border-[#15204a] px-2.5 py-[5px] text-white ${i === 0 ? "bg-[rgb(255_201_6/0.06)]" : ""}`}>
          <span className="text-mute">P{i + 1}</span>
          <i className="h-4 bg-[#3671c6]" />
          <span>{r.code}</span>
          <span className="font-semibold text-mute">{r.name}</span>
          <span className={`tabular-nums ${r.sector}`}>{r.gap}</span>
        </div>
      ))}
    </div>
  );
}

export default function Hero({ live }: { live: LiveData }) {
  const { identity, contact } = siteConfig;

  return (
    <section id="top" className="hero grid scroll-mt-6 border border-line bg-panel md:grid-cols-[minmax(0,1fr)_minmax(0,1.08fr)]">
      <span aria-hidden="true" className="f1-only f1-num">
        1
      </span>
      <span aria-hidden="true" className="f1-only f1-sash" />
      <div className="min-w-0 p-5 md:px-7 md:py-[26px]">
        <p className="f1-only mb-1 font-[family-name:var(--font-titillium)] text-[11.5px] font-bold tracking-[0.22em] text-[var(--rb-yellow)] uppercase">
          <b className="mr-2 bg-[var(--rb)] px-[7px] py-px tracking-[0.1em] text-white">RED BULL RACING</b>
          fan since day one · max #1
        </p>
        <p className="mb-4 flex justify-between gap-2.5 text-xs text-dim">
          <span>~ · {identity.handle}</span>
          <Clock timeZone={identity.timezone} label={identity.timezoneLabel} />
        </p>
        <p className="min-h-[1.55em] text-mute">
          <b className="font-medium text-foreground">{identity.handle}</b> ~ › <TypedCommand text="whoami" />
        </p>
        <h1 className="hero-name mt-3 mb-3 font-display text-[clamp(36px,5.6vw,62px)] leading-none font-bold [letter-spacing:var(--disp-track)] [text-transform:var(--disp-case)]">
          {identity.name}
        </h1>
        <p className="hero-tag mb-[22px] text-xs tracking-[0.06em] text-mute uppercase">{identity.tagline}</p>
        <p className="mb-3 max-w-[50ch] font-sans text-[17px] leading-[1.62] text-soft">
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
        <p className="mb-6 max-w-[54ch] font-sans text-sm leading-[1.62] text-mute">{identity.sub}</p>
        <div className="flex flex-wrap gap-2.5">
          <a href="#projects" className={`${btn} btn-primary border-inv bg-inv text-inv-foreground`}>
            ./projects ↓
          </a>
          <a href={contact.resumeUrl} target="_blank" rel="noopener noreferrer" className={btn}>
            resume.pdf
          </a>
          <CopyButton text={contact.email} className={btn}>
            copy email
          </CopyButton>
        </div>
        <TimingTower live={live} />
      </div>
      <div className="min-w-0 border-t border-line p-5 md:border-t-0 md:border-l md:px-7 md:py-[26px]">
        <MerkleExplorer days={live.days} root={live.root} source={live.source} />
      </div>
    </section>
  );
}
