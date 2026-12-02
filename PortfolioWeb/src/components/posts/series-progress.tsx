import type { Series } from "@/content/series";

/** "7 / 18 solved" with a bar, counted from the posts that exist. */
export default function SeriesProgress({ series, solved }: { series: Series; solved: number }) {
  const pct = Math.min(100, Math.round((solved / series.total) * 100));
  return (
    <div className="text-xs">
      <p className="m-0 mb-1.5 flex justify-between gap-3 text-mute tabular-nums">
        <span>
          <b className="font-medium text-foreground">{solved}</b> / {series.total} solved
        </span>
        <span>{pct}%</span>
      </p>
      <div className="h-1.5 bg-line" role="progressbar" aria-valuemin={0} aria-valuemax={series.total} aria-valuenow={solved} aria-label={`${series.title} progress`}>
        <div className="h-full bg-proven" style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}
