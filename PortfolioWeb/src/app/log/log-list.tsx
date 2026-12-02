"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import type { FeedEntry } from "@/lib/feed";

const kindStyle: Record<FeedEntry["kind"], string> = {
  writing: "text-public",
  ctf: "text-hidden",
  aoc: "text-trusted",
  audit: "text-sev",
};

/** The /log list, filterable by tag (?tag=zk) and kind (?kind=aoc). */
export default function LogList({ entries }: { entries: FeedEntry[] }) {
  const params = useSearchParams();
  const router = useRouter();
  const tag = params.get("tag");
  const kind = params.get("kind");

  const tagCounts = new Map<string, number>();
  for (const e of entries) for (const t of e.tags) tagCounts.set(t, (tagCounts.get(t) ?? 0) + 1);
  const topTags = [...tagCounts.entries()].sort((a, b) => b[1] - a[1]).slice(0, 14);
  const kinds = [...new Set(entries.map((e) => e.kind))];

  const shown = entries.filter((e) => (!tag || e.tags.includes(tag)) && (!kind || e.kind === kind));
  const set = (key: "tag" | "kind", value: string | null) => {
    const next = new URLSearchParams(params.toString());
    if (value) next.set(key, value);
    else next.delete(key);
    router.replace(`/log${next.size ? `?${next}` : ""}`, { scroll: false });
  };

  const chip = (active: boolean) =>
    `border px-2.5 py-0.5 text-xs ${active ? "border-foreground text-foreground" : "border-line text-mute hover:text-foreground"}`;

  return (
    <>
      <div className="mt-8 flex flex-wrap gap-1.5" role="group" aria-label="Filter by kind">
        <button type="button" aria-pressed={!kind} onClick={() => set("kind", null)} className={chip(!kind)}>
          all
        </button>
        {kinds.map((k) => (
          <button key={k} type="button" aria-pressed={kind === k} onClick={() => set("kind", kind === k ? null : k)} className={chip(kind === k)}>
            {k}
          </button>
        ))}
      </div>
      <div className="mt-2 flex flex-wrap gap-1.5" role="group" aria-label="Filter by tag">
        {topTags.map(([t, n]) => (
          <button key={t} type="button" aria-pressed={tag === t} onClick={() => set("tag", tag === t ? null : t)} className={chip(tag === t)}>
            #{t} <span className="text-dim">{n}</span>
          </button>
        ))}
      </div>

      <ul className="m-0 mt-6 list-none border border-line bg-panel p-0">
        {shown.map((e) => (
          <li key={e.href} className="group relative grid gap-x-5 gap-y-1 border-b border-line px-5 py-3.5 last:border-0 md:grid-cols-[100px_64px_minmax(0,1fr)]">
            <span className="text-xs text-dim tabular-nums">{e.displayDate}</span>
            <span className={`text-xs ${kindStyle[e.kind]}`}>{e.kind}</span>
            <div className="min-w-0">
              <Link href={e.href} className="text-[14px] font-medium after:absolute after:inset-0 group-hover:underline">
                {e.title}
              </Link>
              {e.draft && <span className="ml-2 border border-trusted/50 px-1.5 text-[11px] text-trusted">draft</span>}
              <p className="mt-1 mb-0 max-w-[80ch] truncate font-sans text-[13px] text-mute">{e.summary}</p>
            </div>
          </li>
        ))}
        {shown.length === 0 && <li className="px-5 py-4 text-sm text-dim">Nothing matches that filter.</li>}
      </ul>
    </>
  );
}
