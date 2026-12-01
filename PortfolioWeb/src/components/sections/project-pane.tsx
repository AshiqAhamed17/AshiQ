"use client";

import { useId, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { MainProject, TrustKind, TrustRow } from "@/site.config";
import type { LiveRepo } from "@/lib/live-data";

const kindText: Record<TrustKind, string> = {
  hidden: "text-hidden",
  public: "text-public",
  trusted: "text-trusted",
  proven: "text-proven",
};

const kindBorder: Record<TrustKind, string> = {
  hidden: "border-hidden/55",
  public: "border-public/55",
  trusted: "border-trusted/55",
  proven: "border-proven/55",
};

function TrustTable({ rows }: { rows: TrustRow[] }) {
  return (
    <dl className="m-0 grid grid-cols-[96px_minmax(0,1fr)] gap-x-4 gap-y-2.5 text-[13px]">
      {rows.map((r, i) => (
        <div key={i} className="contents">
          <dt className={kindText[r.kind]}>{r.label ?? r.kind}</dt>
          <dd className="m-0 text-soft">{r.text}</dd>
        </div>
      ))}
    </dl>
  );
}

function Bars({ bars }: { bars: NonNullable<MainProject["bars"]> }) {
  return (
    <div className="grid content-center gap-[18px]" aria-label="Before and after, drawn to scale">
      {bars.map((b) => (
        <div key={b.label} className="grid grid-cols-[110px_minmax(0,1fr)] items-center gap-x-3.5 text-xs tabular-nums">
          <span className="text-mute">{b.label}</span>
          <div className="grid gap-1 pr-24">
            {(["before", "after"] as const).map((k) => (
              <div
                key={k}
                className={`bar-grow relative h-3.5 ${k === "after" ? "bg-proven" : "bg-line"}`}
                style={{ width: `${b[k].width}%` }}
              >
                <em className={`absolute top-[-1px] left-[calc(100%+8px)] text-[11.5px] whitespace-nowrap not-italic ${k === "after" ? "text-soft" : "text-dim"}`}>
                  {b[k].value}
                </em>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

function relativeDays(iso: string, now: number) {
  const days = Math.floor((now - new Date(iso).getTime()) / 86_400_000);
  return days <= 0 ? "today" : days === 1 ? "yesterday" : `${days}d ago`;
}

export default function ProjectPane({
  project: p,
  repo,
  renderedAt,
  hasDeepDive,
}: {
  project: MainProject;
  repo?: LiveRepo;
  hasDeepDive: boolean;
  /** Server render time, so the relative date can't mismatch on hydration. */
  renderedAt: number;
}) {
  const [tab, setTab] = useState(0);
  const tabsRef = useRef<(HTMLButtonElement | null)[]>([]);
  const base = useId();
  const tabs = ["overview", p.detail.tab, "flow"];

  const select = (i: number) => {
    setTab(i);
    tabsRef.current[i]?.focus();
  };

  return (
    <article id={`project-${p.slug}`} className="project relative scroll-mt-6 border border-line bg-panel">
      <div className="flex flex-wrap items-start justify-between gap-4 px-5 pt-5 md:px-[26px] md:pt-[22px]">
        <div className="min-w-0">
          <p className="mb-1 text-xs text-dim">
            <b className="font-medium text-mute">~/p/{p.slug}</b> (main)
            {repo && (
              <span className="ml-2">
                · ★ {repo.stars} · pushed {relativeDays(repo.pushedAt, renderedAt)}
              </span>
            )}
          </p>
          <h3 className="project-title mt-1 mb-1 font-display text-[28px] leading-[1.1] font-bold tracking-[-0.02em]">{p.title}</h3>
          <p className="m-0 text-xs text-mute">{p.context}</p>
        </div>
        <span className="border border-line px-2 py-[3px] text-[11.5px] whitespace-nowrap text-mute">
          <span className={`tyre tyre-${p.badge.tyre}`} aria-hidden="true" />
          {p.badge.live && <span className="text-proven">● </span>}
          {p.badge.label}
        </span>
      </div>

      <div role="tablist" aria-label={`${p.title} details`} className="mx-5 mt-[18px] flex overflow-x-auto border-b border-line md:mx-[26px]">
        {tabs.map((t, i) => (
          <button
            key={t}
            ref={(el) => {
              tabsRef.current[i] = el;
            }}
            role="tab"
            id={`${base}-tab-${i}`}
            aria-selected={tab === i}
            aria-controls={`${base}-panel-${i}`}
            tabIndex={tab === i ? 0 : -1}
            onClick={() => setTab(i)}
            onKeyDown={(e) => {
              if (e.key === "ArrowRight") select((i + 1) % tabs.length);
              if (e.key === "ArrowLeft") select((i + tabs.length - 1) % tabs.length);
            }}
            className="project-tab -mb-px border-b-2 border-transparent px-3.5 pt-2 pb-[9px] text-[12.5px] whitespace-nowrap text-dim hover:text-soft aria-selected:border-foreground aria-selected:text-foreground"
          >
            <span className="text-dim">./</span>
            {t}
          </button>
        ))}
      </div>

      <div
        role="tabpanel"
        id={`${base}-panel-${tab}`}
        aria-labelledby={`${base}-tab-${tab}`}
        className={`grid gap-7 px-5 pt-5 pb-6 md:px-[26px] md:pt-[22px] ${tab === 2 ? "" : "md:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]"}`}
      >
        {tab === 0 && (
          <>
            <div className="min-w-0">
              <p className="mb-3.5 font-sans text-[15.5px] leading-[1.65] text-soft">{p.hook}</p>
              <p className="mb-4 max-w-[58ch] font-sans text-sm leading-[1.6] text-mute">{p.why}</p>
              <p className="mb-4 text-xs text-mute">{p.tech.join(" · ")}</p>
              <div className="flex flex-wrap gap-4 text-[12.5px]">
                {p.links.map((l) => (
                  <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="border-b border-dim hover:border-foreground">
                    {l.label}
                  </a>
                ))}
                {hasDeepDive && (
                  <Link href={`/work/${p.slug}`} className="border-b border-foreground text-foreground">
                    deep dive →
                  </Link>
                )}
              </div>
            </div>
            <div className="min-w-0 self-center">
              {p.preview ? (
                <figure className="m-0 border border-line bg-panel-2">
                  <figcaption className="px-2.5 py-1.5 text-xs text-dim">ls shots/ · {p.preview.src.split("/").pop()}</figcaption>
                  <Image
                    src={p.preview.src}
                    alt={`${p.title} screenshot`}
                    width={p.preview.width}
                    height={p.preview.height}
                    sizes="(min-width: 768px) 480px, 100vw"
                    className="block h-auto w-full"
                  />
                </figure>
              ) : p.bars ? (
                <Bars bars={p.bars} />
              ) : (
                <div className="border border-dashed border-line p-4">
                  <p className="mb-3 text-xs text-dim">trust model at a glance</p>
                  <TrustTable rows={p.detail.rows} />
                </div>
              )}
            </div>
          </>
        )}

        {tab === 1 && (
          <div className="grid min-w-0 gap-7 md:col-span-2">
            {p.bars && <Bars bars={p.bars} />}
            <TrustTable rows={p.detail.rows} />
            {"note" in p.detail && p.detail.note && <p className="mt-4 mb-0 max-w-[70ch] font-sans text-[13px] leading-[1.6] text-mute">{p.detail.note}</p>}
          </div>
        )}

        {tab === 2 && (
          <ol className="m-0 flex list-none flex-wrap items-stretch gap-y-2 p-0 text-xs" aria-label={`${p.title} flow`}>
            {p.flow.map((s, i) => (
              <li key={i} className="flex items-stretch">
                {i > 0 && (
                  <span aria-hidden="true" className="grid w-[26px] place-items-center text-dim">
                    →
                  </span>
                )}
                <span className={`border bg-panel-2 px-2.5 py-2 ${s.kind ? kindBorder[s.kind] : "border-line"}`}>
                  <small className={`block text-[10.5px] tracking-[0.08em] uppercase ${s.kind ? kindText[s.kind] : "text-dim"}`}>
                    {s.label ?? s.kind}
                  </small>
                  {s.text}
                </span>
              </li>
            ))}
          </ol>
        )}
      </div>
    </article>
  );
}
