import Layout from "@/components/layout/layout";
import { writeups } from "@/constants";
import { fetchGitHubRepo } from "@/lib/github";
import { buildMetadata } from "@/lib/metadata";
import { Badge } from "@/components/ui/badge";
import { ArrowUpRight, Star } from "lucide-react";

export const metadata = buildMetadata({
  title: "Writeups",
  description:
    "Smart contract audit reports and Web3 CTF writeups by Ashiq Ahamed.",
  path: "/writeups",
});

const categoryColor: Record<string, string> = {
  Audit: "text-sky-500 dark:text-sky-400",
  CTF: "text-emerald-500 dark:text-emerald-400",
};

const Writeups = async () => {
  const repoCards = await Promise.all(
    writeups.repos.map(async (r) => {
      const info = await fetchGitHubRepo(r.repo);
      return { ...r, info };
    })
  );

  return (
    <Layout
      showHeader
      title="Writeups"
      subtitle="Smart contract audits & Web3 CTF writeups"
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {repoCards.map(({ label, repo, blurb, info }) => (
          <a
            key={repo}
            href={info?.url ?? `https://github.com/${repo}`}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col gap-2 rounded-lg border border-black/8 bg-black/2 p-4 transition-colors hover:bg-black/4 dark:border-white/8 dark:bg-white/3 dark:hover:bg-white/5"
          >
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-sm font-bold md:text-base">{label}</h2>
              {info?.stars !== null && info?.stars !== undefined && (
                <span className="flex items-center gap-0.5 text-[10px] font-medium text-muted-foreground md:text-xs">
                  <Star size={12} className="fill-muted-foreground" />
                  {info.stars}
                </span>
              )}
            </div>
            <p className="font-space-mono text-xs leading-relaxed text-muted-foreground md:text-sm">
              {info?.description || blurb}
            </p>
            <span className="mt-1 inline-flex items-center gap-0.5 font-space-mono text-[10px] text-muted-foreground transition-colors group-hover:text-foreground md:text-xs">
              Browse repo <ArrowUpRight className="h-3 w-3" />
            </span>
          </a>
        ))}
      </div>

      {writeups.entries.length > 0 && (
        <div className="mt-8 px-2 md:px-0">
          {writeups.entries.map((entry, index) => (
            <div
              key={index}
              className="border-b border-border py-6 first:pt-0 last:border-b-0"
            >
              <div className="flex flex-col gap-3">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                  <h3 className="text-sm font-bold md:text-lg">{entry.title}</h3>
                  <span
                    className={`font-doto text-xs md:text-sm ${categoryColor[entry.category] ?? "text-muted-foreground"}`}
                  >
                    [{entry.category}]
                  </span>
                  {entry.source && (
                    <Badge variant="outline" className="shrink-0">
                      {entry.source}
                    </Badge>
                  )}
                  <span className="ml-auto font-space-mono text-[10px] text-muted-foreground md:text-xs">
                    {entry.date}
                  </span>
                </div>

                <p className="font-space-mono text-xs leading-relaxed text-muted-foreground md:text-sm">
                  {entry.description}
                </p>

                {entry.techstacks?.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {entry.techstacks.map((tech, i) => (
                      <Badge key={i} variant="secondary" className="text-xs">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                )}

                {entry.link && (
                  <a
                    href={entry.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-fit items-center gap-0.5 font-space-mono text-xs text-muted-foreground hover:text-foreground"
                  >
                    View writeup <ArrowUpRight className="h-3 w-3" />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </Layout>
  );
};

export default Writeups;
