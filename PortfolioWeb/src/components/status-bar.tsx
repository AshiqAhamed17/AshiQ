"use client";

import { useEffect, useState } from "react";
import { useSkin } from "@/components/skin-picker";
import { SKINS } from "@/lib/skins";
import { siteConfig } from "@/site.config";

export interface StatusData {
  source: "github" | "unavailable";
  root: string;
  /** All-time contributions (null when GitHub is unavailable). */
  lifetime: number | null;
  sparkline: number[];
  ethglobal: number;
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

export default function StatusBar({ data }: { data: StatusData }) {
  const skin = useSkin();
  const drs = useDrs(skin === "f1");
  const live = data.source === "github";
  const max = Math.max(1, ...data.sparkline);
  const { identity, security, linkedinFollowers } = siteConfig;

  const cells: { label: string; value: string; sector?: "p" | "g" | "y"; className?: string }[] = [
    { label: identity.name, value: identity.handle.toUpperCase(), className: "tracking-[0.08em]" },
    { label: "ethglobal", value: String(data.ethglobal), sector: "g" },
    { label: "writeups", value: security.writeupsCount },
    { label: "linkedin", value: linkedinFollowers, sector: "y" },
    { label: "contribs · all time", value: data.lifetime !== null ? data.lifetime.toLocaleString("en") : "—", sector: "p" },
    { label: "root", value: `0x${data.root.slice(0, 8)}` },
    { label: "theme", value: SKINS.find((s) => s.id === skin)?.label ?? skin },
  ];

  return (
    <footer className="status-bar static mt-20 border-t border-line bg-background/90 px-6 py-2.5 backdrop-blur-md md:fixed md:inset-x-0 md:bottom-0 md:mt-0 md:pb-[calc(10px+env(safe-area-inset-bottom,0px))]">
      <div className="mx-auto flex max-w-[1140px] flex-wrap items-end gap-x-7 gap-y-3 md:flex-nowrap md:overflow-x-auto">
        {cells.map((c) => (
          <div key={c.label} className="shrink-0">
            <small className="block text-[10px] tracking-[0.12em] text-dim uppercase">{c.label}</small>
            <b className={`status-value font-medium tabular-nums ${c.className ?? ""}`} data-sector={c.sector}>
              {c.value}
            </b>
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
              <i key={i} className="block w-0.5 bg-mute" style={{ height: `${2 + Math.sqrt(v / max) * 20}px` }} />
            ))}
          </div>
        )}
      </div>
    </footer>
  );
}
