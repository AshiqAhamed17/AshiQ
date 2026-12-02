/**
 * The link-preview card (1200×630), drawn per skin from live data. Used by
 * /opengraph-image (dark) and /s/[skin]/opengraph-image, so a shared
 * /s/redbull link previews in Red Bull colours.
 */
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { getLiveData } from "@/lib/live-data";
import type { SkinId } from "@/lib/skins";
import { siteConfig } from "@/site.config";

export const OG_SIZE = { width: 1200, height: 630 };

interface Palette {
  bg: string;
  panel: string;
  fg: string;
  mute: string;
  line: string;
  kinds: [string, string, string, string]; // hidden, public, trusted, proven
  accent: string;
}

// Mirrors the skin tokens in globals.css.
const PALETTES: Record<SkinId, Palette> = {
  dark: { bg: "#0c0c0b", panel: "#10100e", fg: "#e8e4da", mute: "#8a867c", line: "#2a2925", kinds: ["#a78bfa", "#7cb4f5", "#e3b35c", "#7fd18b"], accent: "#e8e4da" },
  light: { bg: "#f3f3ef", panel: "#fbfbf8", fg: "#151513", mute: "#66645d", line: "#dad8d0", kinds: ["#6d4fd6", "#2563b8", "#955f00", "#1c7a42"], accent: "#151513" },
  wolf: { bg: "#05130c", panel: "#081b11", fg: "#f2e7c9", mute: "#9aa48a", line: "#1d3a29", kinds: ["#c4a7ff", "#8cc3ff", "#d9b54a", "#6ee49a"], accent: "#d9b54a" },
  f1: { bg: "#0a1430", panel: "#0e1a3c", fg: "#f4f5fa", mute: "#8e97b5", line: "#1e2c5c", kinds: ["#b08cff", "#6fb6ff", "#ffc906", "#3ddc84"], accent: "#ffc906" },
  jarvis: { bg: "#02070d", panel: "#04101a", fg: "#d9f6ff", mute: "#5fa6bf", line: "#0f3346", kinds: ["#c59bff", "#4fd8ff", "#ffb648", "#62ffb5"], accent: "#4fd8ff" },
};

const KIND_NAMES = ["hidden", "public", "trusted", "proven"];

export async function renderOgCard(skin: SkinId) {
  const [bold, regular, live] = await Promise.all([
    readFile(join(process.cwd(), "src/fonts/og/jetbrains-mono-700.ttf")),
    readFile(join(process.cwd(), "src/fonts/og/jetbrains-mono-400.ttf")),
    getLiveData(),
  ]);
  const { identity, security, projects } = siteConfig;
  const c = PALETTES[skin];
  const contribs = live.lifetime !== null ? live.lifetime.toLocaleString("en") : "—";
  const fact = (slug: string, key: string) => projects.find((p) => p.slug === slug)?.facts.find((f) => f.key === key)?.value ?? "";
  const stats = [
    ["contribs · all time", contribs],
    ["merkle root", `0x${live.root.slice(0, 8)}`],
    ["ethglobal", String(live.ethglobal)],
    ["writeups", security.writeupsCount],
  ];

  // One strip across the top that says which skin this link opens in.
  const strip =
    skin === "f1" ? (
      <div style={{ display: "flex", alignItems: "center", gap: 18, background: "#db0a40", color: "#fff", padding: "10px 52px", fontSize: 22, fontWeight: 700, letterSpacing: "0.14em" }}>
        <span style={{ background: "#ffc906", color: "#0a1430", padding: "2px 10px" }}>RACE CONTROL</span>
        <span>RED BULL RACING · FAN SINCE DAY ONE · MAX #1</span>
      </div>
    ) : skin === "wolf" ? (
      <div style={{ display: "flex", gap: 30, background: c.panel, borderBottom: `1px solid ${c.line}`, padding: "10px 52px", fontSize: 21, color: c.fg }}>
        <span><span style={{ color: c.accent }}>PRLX</span> <span style={{ color: c.kinds[3] }}>▲ {fact("parallax", "gain")}</span> {fact("parallax", "throughput")}</span>
        <span><span style={{ color: c.accent }}>QODD</span> <span style={{ color: c.kinds[3] }}>▲</span> {fact("quietodds", "tests")} tests</span>
        <span><span style={{ color: c.accent }}>CONTRIBS</span> <span style={{ color: c.kinds[3] }}>▲</span> {contribs}</span>
      </div>
    ) : skin === "jarvis" ? (
      <div style={{ display: "flex", gap: 18, background: "#031019", borderBottom: `1px solid ${c.line}`, padding: "10px 52px", fontSize: 21, color: c.fg, letterSpacing: "0.1em" }}>
        <span style={{ background: c.accent, color: c.bg, padding: "2px 10px", fontWeight: 700 }}>J.A.R.V.I.S</span>
        <span>SUBJECT ASHIQ AHAMED · ARC ROOT 0x{live.root.slice(0, 8)} · STABLE</span>
      </div>
    ) : null;

  const bracket = (pos: Record<string, number>, sides: Record<string, string>) => (
    <div style={{ position: "absolute", width: 34, height: 34, ...pos, ...sides }} />
  );

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", background: c.bg, fontFamily: "JetBrains Mono" }}>
        {strip}
        <div style={{ flex: 1, display: "flex", padding: strip ? "34px 48px 48px" : 48 }}>
          <div style={{ position: "relative", flex: 1, display: "flex", flexDirection: "column", border: `1px solid ${c.line}`, borderTop: skin === "f1" ? "6px solid #db0a40" : `1px solid ${c.line}`, background: c.panel, padding: "40px 52px" }}>
            {skin === "jarvis" && bracket({ left: -2, top: -2 }, { borderLeft: `3px solid ${c.accent}`, borderTop: `3px solid ${c.accent}` })}
            {skin === "jarvis" && bracket({ right: -2, bottom: -2 }, { borderRight: `3px solid ${c.accent}`, borderBottom: `3px solid ${c.accent}` })}
            <div style={{ display: "flex", color: c.mute, fontSize: 24 }}>
              <span style={{ color: c.fg }}>{identity.handle}</span>
              <span>&nbsp;~ › whoami</span>
            </div>
            <div style={{ display: "flex", marginTop: 18, color: c.fg, fontSize: 88, fontWeight: 700, letterSpacing: "-0.035em" }}>ASHIQ AHAMED</div>
            <div style={{ display: "flex", marginTop: 8, color: skin === "f1" ? c.accent : c.mute, fontSize: 23, letterSpacing: "0.06em" }}>
              {identity.tagline.toUpperCase()}
            </div>
            <div style={{ display: "flex", marginTop: 28, gap: 26, fontSize: 24 }}>
              {KIND_NAMES.map((k, i) => (
                <span key={k} style={{ color: c.kinds[i] }}>
                  {k}
                </span>
              ))}
            </div>
            <div style={{ display: "flex", marginTop: "auto", borderTop: `1px solid ${c.line}`, paddingTop: 24, gap: 56 }}>
              {stats.map(([k, v]) => (
                <div key={k} style={{ display: "flex", flexDirection: "column" }}>
                  <span style={{ color: c.mute, fontSize: 18, letterSpacing: "0.12em" }}>{k.toUpperCase()}</span>
                  <span style={{ color: skin === "wolf" || skin === "jarvis" ? c.accent : c.fg, fontSize: 30, fontWeight: 700, marginTop: 6 }}>{v}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
        {skin === "f1" && (
          <div style={{ display: "flex", height: 16 }}>
            {Array.from({ length: 75 }, (_, i) => (
              <div key={i} style={{ display: "flex", flexDirection: "column", width: 16 }}>
                <div style={{ height: 8, background: i % 2 ? "#fff" : c.bg }} />
                <div style={{ height: 8, background: i % 2 ? c.bg : "#fff" }} />
              </div>
            ))}
          </div>
        )}
      </div>
    ),
    {
      ...OG_SIZE,
      fonts: [
        { name: "JetBrains Mono", data: regular, weight: 400, style: "normal" },
        { name: "JetBrains Mono", data: bold, weight: 700, style: "normal" },
      ],
    },
  );
}
