import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { getLiveData } from "@/lib/live-data";
import { siteConfig } from "@/site.config";

export const alt = "Ashiq Ahamed · Blockchain & ZK Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const revalidate = 3600;

/** The link-preview card, drawn from the same live data as the site. */
export default async function OpengraphImage() {
  const [bold, regular, live] = await Promise.all([
    readFile(join(process.cwd(), "src/fonts/og/jetbrains-mono-700.ttf")),
    readFile(join(process.cwd(), "src/fonts/og/jetbrains-mono-400.ttf")),
    getLiveData(),
  ]);
  const { identity, security } = siteConfig;
  const c = { bg: "#0c0c0b", panel: "#10100e", fg: "#e8e4da", mute: "#8a867c", line: "#2a2925" };
  const kinds = [
    ["hidden", "#a78bfa"],
    ["public", "#7cb4f5"],
    ["trusted", "#e3b35c"],
    ["proven", "#7fd18b"],
  ];
  const stats = [
    ["contribs · all time", live.lifetime !== null ? live.lifetime.toLocaleString("en") : "—"],
    ["merkle root", `0x${live.root.slice(0, 8)}`],
    ["ethglobal", String(live.ethglobal)],
    ["writeups", security.writeupsCount],
  ];

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: c.bg, padding: 48, fontFamily: "JetBrains Mono" }}>
        <div style={{ flex: 1, display: "flex", flexDirection: "column", border: `1px solid ${c.line}`, background: c.panel, padding: "44px 52px" }}>
          <div style={{ display: "flex", color: c.mute, fontSize: 24 }}>
            <span style={{ color: c.fg }}>{identity.handle}</span>
            <span>&nbsp;~ › whoami</span>
          </div>
          <div style={{ display: "flex", marginTop: 22, color: c.fg, fontSize: 92, fontWeight: 700, letterSpacing: "-0.035em" }}>
            ASHIQ AHAMED
          </div>
          <div style={{ display: "flex", marginTop: 10, color: c.mute, fontSize: 24, letterSpacing: "0.06em" }}>
            {identity.tagline.toUpperCase()}
          </div>
          <div style={{ display: "flex", marginTop: 34, gap: 26, fontSize: 24 }}>
            {kinds.map(([k, col]) => (
              <span key={k} style={{ color: col }}>
                {k}
              </span>
            ))}
          </div>
          <div style={{ display: "flex", marginTop: "auto", borderTop: `1px solid ${c.line}`, paddingTop: 26, gap: 56 }}>
            {stats.map(([k, v]) => (
              <div key={k} style={{ display: "flex", flexDirection: "column" }}>
                <span style={{ color: c.mute, fontSize: 18, letterSpacing: "0.12em" }}>{k.toUpperCase()}</span>
                <span style={{ color: c.fg, fontSize: 30, fontWeight: 700, marginTop: 6 }}>{v}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "JetBrains Mono", data: regular, weight: 400, style: "normal" },
        { name: "JetBrains Mono", data: bold, weight: 700, style: "normal" },
      ],
    },
  );
}
