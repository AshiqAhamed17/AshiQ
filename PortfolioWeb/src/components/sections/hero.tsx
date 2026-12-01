import MerkleExplorer from "@/components/merkle-explorer";
import { Clock, CopyButton, TypedCommand } from "@/components/client-bits";
import type { LiveData } from "@/lib/live-data";
import { siteConfig } from "@/site.config";

const btn = "inline-flex items-center gap-2 border border-line px-3.5 py-2 hover:border-foreground";

export default function Hero({ live }: { live: LiveData }) {
  const { identity, contact } = siteConfig;

  return (
    <section id="top" className="hero grid scroll-mt-6 border border-line bg-panel md:grid-cols-[minmax(0,1fr)_minmax(0,1.08fr)]">
      <div className="min-w-0 p-5 md:px-7 md:py-[26px]">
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
      </div>
      <div className="min-w-0 border-t border-line p-5 md:border-t-0 md:border-l md:px-7 md:py-[26px]">
        <MerkleExplorer days={live.days} root={live.root} source={live.source} />
      </div>
    </section>
  );
}
