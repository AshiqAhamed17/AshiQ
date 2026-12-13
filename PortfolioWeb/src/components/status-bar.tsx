"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { setSkin, useSkin } from "@/components/skin-picker";
import { copyText } from "@/lib/site-events";
import { SKINS } from "@/lib/skins";
import { siteConfig } from "@/site.config";

export interface StatusData {
  source: "github" | "unavailable";
  root: string;
  /** All-time contributions (null when GitHub is unavailable). */
  lifetime: number | null;
  sparkline: number[];
  ethglobal: number;
  /** Date (YYYY-MM-DD) of the last sparkline bar. */
  lastDate: string;
  /** Live Codeforces rating, or null when the API is down. */
  cfRating: number | null;
  /** Short commit hash of this deploy, or "dev". */
  build: string;
}

/**
 * Fixed footer, hancore-style: all-time GitHub contributions, the Merkle
 * root of the last 256 days, and the 60-day sparkline. Sector colours apply
 * in the f1 skin.
 */
/** F1 only: DRS opens while you scroll fast, closes when you ease off. */
function useDrs(enabled: boolean) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!enabled) return;
    let last = window.scrollY;
    let timer: ReturnType<typeof setTimeout>;
    const onScroll = () => {
      const v = Math.abs(window.scrollY - last);
      last = window.scrollY;
      if (v > 40) {
        setOpen(true);
        clearTimeout(timer);
        timer = setTimeout(() => setOpen(false), 700);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      clearTimeout(timer);
    };
  }, [enabled]);
  return enabled && open;
}

/** Ticks every second in the site timezone; null until mounted so SSR and hydration agree. */
function useClock(timeZone: string) {
  const [now, setNow] = useState<string | null>(null);
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", { timeZone, hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false });
    const tick = () => setNow(fmt.format(new Date()));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [timeZone]);
  return now;
}

const dayBefore = (iso: string, back: number) => new Date(Date.parse(`${iso}T00:00:00Z`) - back * 86_400_000).toISOString().slice(0, 10);

export default function StatusBar({ data }: { data: StatusData }) {
  const skin = useSkin();
  const drs = useDrs(skin === "f1");
  const live = data.source === "github";
  const max = Math.max(1, ...data.sparkline);
  const { identity, security, github } = siteConfig;
  const clock = useClock(identity.timezone);
  const nextSkin = SKINS[(SKINS.findIndex((k) => k.id === skin) + 1) % SKINS.length].id;

  type Cell = {
    label: string;
    value: React.ReactNode;
    sector?: "p" | "g" | "y";
    className?: string;
    href?: string;
    onClick?: () => void;
    title?: string;
  };
  const cells: Cell[] = [
    {
      label: identity.name,
      value: (
        <>
          <i
            aria-hidden="true"
            className={`mr-1.5 inline-block h-1.5 w-1.5 rounded-full align-middle ${live ? "bg-proven motion-safe:animate-pulse" : "bg-dim"}`}
          />
          {identity.handle.toUpperCase()}
        </>
      ),
      className: "tracking-[0.08em]",
      title: live ? "live data from GitHub" : "GitHub unavailable: live numbers hidden",
    },
    { label: "ethglobal", value: String(data.ethglobal), sector: "g" },
    { label: "writeups", value: security.writeupsCount },
    { label: "codeforces", value: data.cfRating !== null ? String(data.cfRating) : "—", sector: "y", href: "/problems", title: "live Codeforces rating" },
    { label: "contribs · all time", value: data.lifetime !== null ? data.lifetime.toLocaleString("en") : "—", sector: "p" },
    {
      label: "root",
      value: `0x${data.root.slice(0, 8)}`,
      onClick: () => copyText(`0x${data.root}`),
      title: "SHA-256 Merkle root of the last 256 days of contributions. Click to copy.",
    },
    {
      label: "build",
      value: data.build,
      href: data.build === "dev" ? undefined : `${github.url}/AshiQ/commit/${data.build}`,
      title: "commit this deploy was built from",
    },
    { label: identity.timezoneLabel, value: clock ?? "--:--:--" },
    {
      label: "theme",
      value: `${SKINS.find((k) => k.id === skin)?.label ?? skin} ↻`,
      onClick: () => setSkin(nextSkin),
      title: "click to switch theme",
    },
  ];

  const valueClass = (c: Cell) => `status-value font-medium tabular-nums ${c.className ?? ""}`;
  const hover = "hover:text-foreground focus-visible:text-foreground";

  return (
    <footer className="status-bar static mt-20 border-t border-line bg-background/90 px-6 py-2.5 md:px-0 backdrop-blur-md md:fixed md:inset-x-0 md:bottom-0 md:mt-0 md:pb-[calc(10px+env(safe-area-inset-bottom,0px))]">
      <div className="mx-auto flex max-w-[1140px] flex-wrap items-end gap-x-7 gap-y-3 md:flex-nowrap md:overflow-x-auto md:px-6">
        {cells.map((c) => (
          <div key={c.label} className="shrink-0">
            <small className="block text-[10px] tracking-[0.12em] text-dim uppercase">{c.label}</small>
            {c.href ? (
              c.href.startsWith("/") ? (
                <Link href={c.href} title={c.title} className={`${valueClass(c)} ${hover}`} data-sector={c.sector}>
                  {c.value}
                </Link>
              ) : (
                <a href={c.href} target="_blank" rel="noopener noreferrer" title={c.title} className={`${valueClass(c)} ${hover}`} data-sector={c.sector}>
                  {c.value}
                </a>
              )
            ) : c.onClick ? (
              <button type="button" onClick={c.onClick} title={c.title} className={`${valueClass(c)} cursor-pointer ${hover}`} data-sector={c.sector}>
                {c.value}
              </button>
            ) : (
              <b title={c.title} className={valueClass(c)} data-sector={c.sector}>
                {c.value}
              </b>
            )}
          </div>
        ))}
        {skin === "f1" && (
          <div className="shrink-0">
            <small className="block text-[10px] tracking-[0.12em] text-dim uppercase">drs</small>
            <b
              className={`border px-2 py-px font-[family-name:var(--font-titillium)] text-[13px] font-black tracking-[0.1em] italic ${
                drs ? "border-proven bg-proven text-[#05130c] shadow-[0_0_12px_var(--proven)]" : "border-line text-dim"
              }`}
            >
              {drs ? "DRS OPEN" : "DRS"}
            </b>
          </div>
        )}
        {live && (
          <div
            className="ml-auto hidden h-[22px] items-end gap-px md:flex"
            role="img"
            aria-label={`Contributions over the last ${data.sparkline.length} days (square-root scale)`}
          >
            {data.sparkline.map((v, i) => (
              <i
                key={i}
                title={`${dayBefore(data.lastDate, data.sparkline.length - 1 - i)}: ${v} contribution${v === 1 ? "" : "s"}`}
                className={`block w-0.5 ${i === data.sparkline.length - 1 ? "bg-foreground" : "bg-mute hover:bg-foreground"}`}
                style={{ height: `${2 + Math.sqrt(v / max) * 20}px` }}
              />
            ))}
          </div>
        )}
      </div>
    </footer>
  );
}
