/**
 * Theme marquees. Every number comes from LiveData or the site config, never
 * a literal here, so the tickers move when the data does.
 *
 * Pure and client-safe: the server passes LiveData down, the marquee picks
 * the set for whichever skin is active.
 */
import type { SkinId } from "@/lib/skins";
import { siteConfig } from "@/site.config";

/** The serialisable subset of LiveData the marquees read. */
export interface MarqueeData {
  source: "github" | "unavailable";
  root: string;
  /** All-time contributions; null when GitHub didn't return it. */
  lifetime: number | null;
  streak: number;
  findings: { high: number; reports: number };
  ethglobal: number;
}

export interface MarqueeItem {
  /** Bold key, e.g. "PRLX". */
  key: string;
  /** Value text; `delta` is highlighted (▲ 175%). */
  value: string;
  delta?: string;
}

export interface MarqueeSet {
  /** Pinned label at the left edge; empty for none. */
  label: string;
  items: MarqueeItem[];
}

const fact = (slug: string, key: string) =>
  siteConfig.projects.find((p) => p.slug === slug)?.facts.find((f) => f.key === key)?.value ?? "";

const short = (hex: string) => `0x${hex.slice(0, 8)}`;

export function marqueeFor(skin: SkinId, d: MarqueeData): MarqueeSet | null {
  const { security } = siteConfig;
  const live = d.source === "github";
  const contribs = live && d.lifetime !== null ? d.lifetime.toLocaleString("en") : null;

  switch (skin) {
    case "wolf":
      return {
        label: "",
        items: [
          { key: "QODD", value: `${fact("quietodds", "tests")} tests`, delta: "▲" },
          { key: "PRLX", value: fact("parallax", "throughput"), delta: `▲ ${fact("parallax", "gain").replace("+", "")}` },
          { key: "MAX", value: fact("parallax", "worst case"), delta: "▼" },
          { key: "ZKAL", value: `proof ${fact("zk-afterlife", "proof")}`, delta: "✓" },
          { key: "FINDINGS", value: security.writeupsCount, delta: "▲" },
          { key: "HIGHS", value: String(d.findings.high), delta: "▲" },
          { key: "ETHG", value: String(d.ethglobal), delta: "▲" },
          { key: "CH-FF", value: security.codehawksRank },
          { key: "ROOT", value: short(d.root) },
          { key: "CONTRIBS", value: contribs ?? "—", delta: contribs ? "▲" : undefined },
        ],
      };

    case "f1":
      return {
        label: "RACE CONTROL",
        items: [
          { key: "DRS", value: "ENABLED" },
          { key: "PURPLE SECTOR", value: `PARALLAX WORST CASE ${fact("parallax", "worst case").toUpperCase()}` },
          { key: "FASTEST LAP", value: `PARALLAX ${fact("parallax", "throughput").toUpperCase()}` },
          { key: "GREEN", value: `QUIETODDS ${fact("quietodds", "tests")} TESTS` },
          { key: "TRACK LIMITS", value: `${security.writeupsCount} FINDINGS REPORTED · ${d.findings.high} HIGHS` },
          { key: "CONTRIBS", value: contribs ? `${contribs} LAPS COMPLETED` : "TIMING UNAVAILABLE" },
          ...(live && d.streak > 1 ? [{ key: "STINT", value: `${d.streak} DAYS NO PIT STOP` }] : []),
          { key: "ROOT", value: short(d.root) },
          { key: "RADIO", value: '"SIMPLY LOVELY."' },
          { key: "MAX", value: "P1 · NO BLUE FLAGS FOR THE MERKLE TREE" },
          { key: "GRANDSTAND", value: "TU TU TU DU — MAX VERSTAPPEN" },
          { key: "PIT STOP", value: "1.8S · RESUME.PDF FITTED" },
          { key: "STRATEGY", value: "PLAN A: SHIP IT" },
          { key: "RADIO", value: '"GET IN THERE!"' },
        ],
      };

    case "jarvis":
      return {
        label: "J.A.R.V.I.S",
        items: [
          { key: "SUBJECT", value: siteConfig.identity.name.toUpperCase() },
          { key: "ARC ROOT", value: `${short(d.root)} · STABLE` },
          { key: "THREAT MODELS", value: `LOADED · ${siteConfig.projects.filter((p) => p.detail.tab === "trust-model").length}` },
          { key: "PARALLAX", value: `${fact("parallax", "throughput").toUpperCase()} · NOMINAL` },
          { key: "QUIETODDS", value: `${fact("quietodds", "tests")} TESTS` },
          { key: "ZK-AFTERLIFE", value: "PROOF VERIFIED" },
          { key: "FINDINGS", value: `${security.writeupsCount} CATALOGUED · ${d.findings.high} HIGH` },
          { key: "CONTRIBS", value: contribs ? `${contribs} ALL TIME · ${d.streak}D STREAK` : "TELEMETRY OFFLINE" },
          { key: "POWER", value: "100%" },
        ],
      };

    default:
      return null; // dark and light stay quiet
  }
}
