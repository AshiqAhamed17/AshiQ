/** "TITLE ───────────── note" heading used by every home section. */
export default function SectionHeading({
  title,
  note,
  sector,
  as: Tag = "h2",
  className = "mb-[18px]",
}: {
  title: string;
  note?: string;
  /** Label the Red Bull skin shows before the title (SECTOR 1, PIT WALL…). */
  sector?: string;
  as?: "h2" | "h3";
  className?: string;
}) {
  return (
    <div className={`flex items-baseline gap-3.5 text-xs text-dim ${className}`}>
      <Tag data-sector={sector} className="section-title m-0 text-[13px] font-medium tracking-[0.12em] text-foreground uppercase">
        {title}
      </Tag>
      <span aria-hidden="true" className="flex-1 -translate-y-1 border-t border-line" />
      {note && <span>{note}</span>}
    </div>
  );
}
