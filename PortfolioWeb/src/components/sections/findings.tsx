import Link from "next/link";
import FindingsLog, { type FindingRow } from "@/components/sections/findings-log";
import SectionHeading from "@/components/sections/section-heading";
import { writeupEntries, type WriteupEntry } from "@/lib/writeups";
import { siteConfig } from "@/site.config";

/** "H-02: some text" → { ref: "H-02", text: "some text" } */
function splitRef(highlight: string) {
  const m = highlight.match(/^([A-Z]-?\d+):\s*(.*)$/s);
  return m ? { ref: m[1], text: m[2] } : { text: highlight };
}

function toRow(w: WriteupEntry): FindingRow {
  const s = w.severities ?? {};
  const level: FindingRow["level"] = w.category === "CTF" ? "C" : s.high ? "H" : s.medium ? "M" : "L";
  const counts = [
    ["H", s.high],
    ["M", s.medium],
    ["L", s.low],
  ]
    .filter(([, n]) => n)
    .map(([k, n]) => `${n}${k}`)
    .join(" ");
  return {
    slug: w.slug,
    date: w.date,
    level,
    title: w.title.replace(/ (Audit|Audit Report)$/, ""),
    ...splitRef(w.highlight ?? w.summary),
    counts,
  };
}

export default function Findings() {
  const { security } = siteConfig;
  const rows = [...writeupEntries].sort((a, b) => b.date.localeCompare(a.date)).map(toRow);

  return (
    <section id="findings" className="mt-[76px] scroll-mt-6">
      <SectionHeading title="findings.log" sector="SECTOR 2" note={`${security.writeupsCount} writeups · CodeHawks First Flight ${security.codehawksRank}`} />
      <FindingsLog rows={rows} />
      <p className="mt-3.5 text-xs text-dim">
        {security.platforms} · next up: {security.nextUp} ·{" "}
        <Link href="/writeups" className="hover:text-foreground">
          all writeups →
        </Link>
      </p>
    </section>
  );
}
