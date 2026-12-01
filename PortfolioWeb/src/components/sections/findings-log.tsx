"use client";

import { useState } from "react";
import Link from "next/link";

export interface FindingRow {
  slug: string;
  date: string;
  /** H, M, L for audits by worst severity; C for CTF writeups. */
  level: "H" | "M" | "L" | "C";
  title: string;
  /** Finding id from the report, e.g. "H-02", when the highlight has one. */
  ref?: string;
  text: string;
  /** e.g. "2H 1M" */
  counts: string;
}

const levelClass = { H: "text-sev", M: "text-trusted", L: "text-mute", C: "text-public" } as const;
const filters = [
  { id: "all", label: "all" },
  { id: "H", label: "high" },
  { id: "M", label: "medium" },
  { id: "C", label: "ctf" },
] as const;

export default function FindingsLog({ rows }: { rows: FindingRow[] }) {
  const [filter, setFilter] = useState<(typeof filters)[number]["id"]>("all");
  const shown = rows.filter((r) => filter === "all" || r.level === filter);

  return (
    <div className="hud-panel border border-line bg-panel text-[13px]">
      <div role="group" aria-label="Filter findings" className="flex flex-wrap gap-1.5 border-b border-line px-4 py-2.5">
        {filters.map((f) => (
          <button
            key={f.id}
            type="button"
            aria-pressed={filter === f.id}
            onClick={() => setFilter(f.id)}
            className="border border-line px-2.5 py-0.5 text-xs text-mute aria-pressed:border-foreground aria-pressed:text-foreground"
          >
            {f.label}
          </button>
        ))}
      </div>
      <div className="overflow-x-auto">
        <ul className="m-0 min-w-[680px] list-none px-4 pt-1.5 pb-2.5">
          {shown.map((r) => (
            <li key={r.slug} className="grid grid-cols-[92px_22px_150px_minmax(0,1fr)_64px_60px] gap-3 border-b border-dashed border-line py-[7px] last:border-0">
              <span className="text-dim tabular-nums">{r.date}</span>
              <span className={levelClass[r.level]}>{r.level}</span>
              <span className="text-foreground">{r.title}</span>
              <span className="text-mute">
                {r.ref && <span className="text-soft">{r.ref} </span>}
                {r.text}
              </span>
              <span className="text-dim">{r.counts}</span>
              <Link href={`/writeups/${r.slug}`} className="text-right whitespace-nowrap text-dim hover:text-foreground">
                read →
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
