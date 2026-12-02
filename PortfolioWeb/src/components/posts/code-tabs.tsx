"use client";

import { useId, useState } from "react";

export interface CodeTab {
  label: string;
  /** Highlighted code, rendered on the server. */
  content: React.ReactNode;
  href?: string;
}

/** Tabs for a day's solution files (rust / lean). */
export default function CodeTabs({ tabs }: { tabs: CodeTab[] }) {
  const [active, setActive] = useState(0);
  const id = useId();
  if (tabs.length === 0) return null;
  const tab = tabs[active];

  return (
    <section className="mx-auto mt-12 max-w-[880px]" aria-label="Solution code">
      <div role="tablist" className="flex items-end justify-between gap-4 border-b border-line">
        <div className="flex">
          {tabs.map((t, i) => (
            <button
              key={t.label}
              role="tab"
              id={`${id}-t${i}`}
              aria-selected={active === i}
              aria-controls={`${id}-p`}
              onClick={() => setActive(i)}
              onKeyDown={(e) => {
                if (e.key === "ArrowRight") setActive((i + 1) % tabs.length);
                if (e.key === "ArrowLeft") setActive((i + tabs.length - 1) % tabs.length);
              }}
              className="project-tab -mb-px border-b-2 border-transparent px-3.5 pt-2 pb-[9px] text-[12.5px] text-dim hover:text-soft aria-selected:border-foreground aria-selected:text-foreground"
            >
              <span className="text-dim">./</span>
              {t.label}
            </button>
          ))}
        </div>
        {tab.href && (
          <a href={tab.href} target="_blank" rel="noopener noreferrer" className="pb-2 text-xs text-dim hover:text-foreground">
            view file ↗
          </a>
        )}
      </div>
      <div role="tabpanel" id={`${id}-p`} aria-labelledby={`${id}-t${active}`} className="[&_.md-pre]:mt-0 [&_.md-pre]:border-t-0">
        {tab.content}
      </div>
    </section>
  );
}
