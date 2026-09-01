import Link from "next/link";
import Layout from "@/components/layout/layout";
import { writeupEntries, type Severity } from "@/lib/writeups";
import { buildMetadata } from "@/lib/metadata";
import { Badge } from "@/components/ui/badge";
import { ArrowUpRight } from "lucide-react";

export const metadata = buildMetadata({
  title: "Writeups",
  description:
    "Smart contract audit reports and Web3 CTF writeups by Ashiq Ahamed.",
  path: "/writeups",
});

const severityStyles: Record<Severity, string> = {
  high: "border-transparent bg-rose-500/15 text-rose-600 dark:text-rose-400",
  medium: "border-transparent bg-amber-500/15 text-amber-600 dark:text-amber-400",
  low: "border-transparent bg-yellow-500/15 text-yellow-700 dark:text-yellow-400",
  info: "border-transparent bg-sky-500/15 text-sky-600 dark:text-sky-400",
  gas: "border-transparent bg-violet-500/15 text-violet-600 dark:text-violet-400",
};

const severityLabel: Record<Severity, string> = {
  high: "High",
  medium: "Med",
  low: "Low",
  info: "Info",
  gas: "Gas",
};

const SeverityBadges = ({ severities }: { severities?: Partial<Record<Severity, number>> }) => {
  if (!severities) return null;
  const order: Severity[] = ["high", "medium", "low", "info", "gas"];
  return (
    <div className="flex flex-wrap gap-1.5">
      {order
        .filter((s) => severities[s])
        .map((s) => (
          <Badge key={s} variant="default" className={`${severityStyles[s]} text-[10px]`}>
            {severities[s]} {severityLabel[s]}
          </Badge>
        ))}
    </div>
  );
};

const WriteupCard = ({ entry, index }: { entry: (typeof writeupEntries)[number]; index: number }) => (
  <Link
    href={`/writeups/${entry.slug}`}
    className="group flex flex-col gap-3 rounded-lg border border-black/8 bg-black/2 p-4 transition-colors hover:bg-black/4 dark:border-white/8 dark:bg-white/3 dark:hover:bg-white/5 md:p-5"
    style={{ animationDelay: `${index * 60}ms` }}
  >
    <div className="flex flex-wrap items-start justify-between gap-2">
      <div>
        <h3 className="text-sm font-bold md:text-base">{entry.title}</h3>
        <p className="mt-0.5 text-[10px] font-medium text-muted-foreground md:text-xs">
          {entry.platform}
        </p>
      </div>
      <span className="shrink-0 font-space-mono text-[10px] text-muted-foreground md:text-xs">
        {entry.date}
      </span>
    </div>

    <p className="font-space-mono text-xs leading-relaxed text-muted-foreground md:text-sm">
      {entry.summary}
    </p>

    {entry.highlight && (
      <p className="border-l-2 border-black/10 pl-3 font-space-mono text-[11px] italic leading-relaxed text-muted-foreground/90 dark:border-white/10 md:text-xs">
        {entry.highlight}
      </p>
    )}

    <div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-1">
      <div className="flex flex-wrap gap-1.5">
        {entry.techstacks.map((tech) => (
          <Badge key={tech} variant="secondary" className="text-[10px]">
            {tech}
          </Badge>
        ))}
      </div>
      <SeverityBadges severities={entry.severities} />
    </div>

    <span className="inline-flex w-fit items-center gap-0.5 font-space-mono text-[10px] text-muted-foreground transition-colors group-hover:text-foreground md:text-xs">
      Read full report <ArrowUpRight className="h-3 w-3" />
    </span>
  </Link>
);

const Writeups = () => {
  const audits = writeupEntries.filter((w) => w.category === "Audit");
  const ctf = writeupEntries.filter((w) => w.category === "CTF");

  return (
    <Layout
      showHeader
      title="Writeups"
      subtitle="Smart contract audits & Web3 CTF writeups"
    >
      <div className="space-y-10">
        {ctf.length > 0 && (
          <div>
            <h2 className="mb-4 font-doto text-lg font-medium md:text-xl">CTF Writeups</h2>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {ctf.map((entry, index) => (
                <WriteupCard key={entry.slug} entry={entry} index={index} />
              ))}
            </div>
          </div>
        )}

        <div>
          <h2 className="mb-4 font-doto text-lg font-medium md:text-xl">Audits</h2>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {audits.map((entry, index) => (
              <WriteupCard key={entry.slug} entry={entry} index={index} />
            ))}
          </div>
        </div>

        <p className="border-t border-black/8 pt-6 font-space-mono text-xs leading-relaxed text-muted-foreground dark:border-white/8 md:text-sm">
          I&apos;ve also completed several private audits across DeFi and ZKP
          protocols for{" "}
          <a
            href="https://www.hooman.digital/"
            target="_blank"
            rel="noopener noreferrer"
            className="underline decoration-muted-foreground/40 underline-offset-2 hover:text-foreground"
          >
            Hooman Digital
          </a>{" "}
          while working there as a Blockchain Security Intern.
        </p>
      </div>
    </Layout>
  );
};

export default Writeups;
