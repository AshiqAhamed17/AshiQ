import type { Severity } from "@/lib/writeups";

export const SEVERITY_ORDER: Severity[] = ["high", "medium", "low", "info", "gas"];

const style: Record<Severity, { label: string; className: string }> = {
  high: { label: "H", className: "text-sev border-sev/40" },
  medium: { label: "M", className: "text-trusted border-trusted/40" },
  low: { label: "L", className: "text-soft border-line" },
  info: { label: "I", className: "text-public border-public/40" },
  gas: { label: "G", className: "text-hidden border-hidden/40" },
};

/** "2H 1M 5I"-style chips, highest severity first. */
export function SeverityChips({ severities }: { severities?: Partial<Record<Severity, number>> }) {
  if (!severities) return null;
  return (
    <span className="inline-flex flex-wrap gap-1.5">
      {SEVERITY_ORDER.filter((s) => severities[s]).map((s) => (
        <span key={s} title={s} className={`border px-1.5 py-px text-[11px] tabular-nums ${style[s].className}`}>
          {severities[s]}
          {style[s].label}
        </span>
      ))}
    </span>
  );
}
