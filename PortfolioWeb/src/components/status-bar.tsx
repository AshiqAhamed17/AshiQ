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
  ethglobal: number;
  /** Live Codeforces rating, or null when the API is down. */
  cfRating: number | null;
  /** Short commit hash of this deploy, or "dev". */
  build: string;
}

/**
 * Fixed footer, hancore-style: all-time GitHub contributions, the Merkle
 * root of the last 256 days, and a skyline of world landmarks. Sector colours apply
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

/** Footer ornament: Big Ben, the Eiffel Tower, a New York skyline, the Taj Mahal, the Burj Khalifa, the pyramids and the Sydney Opera House. */
function Skyline() {
  return (
    <svg
      viewBox="0 0 400 60"
      className="ml-auto hidden h-[30px] w-auto shrink-0 text-mute transition-colors hover:text-soft md:block"
      fill="currentColor"
      role="img"
      aria-label="Skyline of world landmarks: New York, London, Paris, Agra, Dubai, Giza and Sydney"
    >
      <g>
        <title>New York</title>
        <rect x="2" y="36" width="12" height="22" />
        <path d="M16 58V30H20V20H24V12H27V3H29V12H32V20H36V30H40V58Z" />
        <path d="M42 58V32L54 26V58Z" />
        <path d="M58 58V24L66 4L74 24V58Z" />
        <rect x="76" y="40" width="7" height="18" />
      </g>
      <g>
        <title>London: Big Ben</title>
        <rect x="86" y="48" width="30" height="10" />
        <rect x="95" y="26" width="10" height="22" />
        <rect x="93" y="14" width="14" height="14" />
        <polygon points="93,14 100,3 107,14" />
        <rect x="99.5" y="0" width="1" height="4" />
        <circle cx="100" cy="21" r="3.2" fill="var(--background)" />
      </g>
      <g>
        <title>Paris: Eiffel Tower</title>
        <path d="M129 58C138 48 142 40 146 30L148.5 14L151 3H153L155.5 14L158 30C162 40 166 48 175 58H168C162 50 158 46 152 46C146 46 142 50 136 58Z" />
        <rect x="143" y="30" width="18" height="2" />
        <rect x="147" y="16" width="10" height="1.6" />
      </g>
      <g>
        <title>Agra: Taj Mahal</title>
        <rect x="190" y="54" width="60" height="4" />
        <rect x="205" y="36" width="30" height="20" />
        <ellipse cx="220" cy="33" rx="9" ry="9" />
        <rect x="219.6" y="16" width="0.8" height="8" />
        <ellipse cx="210" cy="35" rx="3" ry="3" />
        <ellipse cx="230" cy="35" rx="3" ry="3" />
        <rect x="193" y="28" width="4" height="28" />
        <ellipse cx="195" cy="27" rx="3" ry="3" />
        <rect x="243" y="28" width="4" height="28" />
        <ellipse cx="245" cy="27" rx="3" ry="3" />
      </g>
      <g>
        <title>Dubai: Burj Khalifa</title>
        <path d="M265 58V46H267V36H269V26H270.5V14H271.5V3H272.5V14H274V26H276V36H278V46H280V58Z" />
      </g>
      <g>
        <title>Giza: Pyramids</title>
        <path d="M292 58L316 32L340 58Z" />
        <path d="M334 58L346 44L358 58Z" />
      </g>
      <g>
        <title>Sydney: Opera House</title>
        <rect x="360" y="55" width="40" height="3" />
        <path d="M362 58C362 44 368 38 378 36C376 44 376 52 376 58Z" />
        <path d="M374 58C374 46 380 40 390 38C388 46 388 52 388 58Z" />
        <path d="M384 58C384 52 388 46 398 44V58Z" />
      </g>
      <rect x="0" y="57" width="400" height="1" />
    </svg>
  );
}

export default function StatusBar({ data }: { data: StatusData }) {
  const skin = useSkin();
  const drs = useDrs(skin === "f1");
  const live = data.source === "github";
  const { identity, security, github, linkedinFollowers } = siteConfig;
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
    { label: "linkedin", value: linkedinFollowers, sector: "y" },
    { label: "codeforces", value: data.cfRating !== null ? String(data.cfRating) : "—", sector: "g", href: "/problems", title: "live Codeforces rating" },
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
        <Skyline />
      </div>
    </footer>
  );
}
