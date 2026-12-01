"use client";

import { useSkin } from "@/components/skin-picker";
import { marqueeFor, type MarqueeData } from "@/lib/marquee";

/** Scrolling ticker shown at the top for the themed skins (wolf, f1, jarvis). */
export default function Marquee({ data }: { data: MarqueeData }) {
  const skin = useSkin();
  const set = marqueeFor(skin, data);
  if (!set) return null;

  const items = set.items.map((it, i) => (
    <span key={i} className="mr-[34px] text-soft">
      <b className="marquee-key font-medium">{it.key}</b> {it.delta && <i className="marquee-delta not-italic">{it.delta}</i>}{" "}
      {it.value}
    </span>
  ));

  return (
    <div className="marquee relative overflow-hidden border-b border-line bg-panel text-xs whitespace-nowrap" aria-hidden="true">
      {set.label && (
        <span className="marquee-label absolute inset-y-0 left-0 z-[2] flex items-center bg-inv px-3 font-bold tracking-[0.08em] text-inv-foreground">
          {set.label}
        </span>
      )}
      {/* Content is doubled so the -50% translate loops seamlessly. */}
      <div className={`marquee-run inline-block py-[7px] ${set.label ? "pl-[150px]" : ""}`}>
        {items}
        {items}
      </div>
    </div>
  );
}
