import Layout from "@/components/layout/layout";
import { audits } from "@/constants";
import { buildMetadata } from "@/lib/metadata";
import { Badge } from "@/components/ui/badge";
import { ArrowUpRight } from "lucide-react";

export const metadata = buildMetadata({
  title: "Audits",
  description:
    "Smart contract security reviews and audit contest findings by Ashiq Ahamed.",
  path: "/audits",
});

const Audits = () => {
  return (
    <Layout
      showHeader
      title="Audits"
      subtitle="Smart contract security reviews & audit contest findings"
    >
      {audits.length === 0 ? (
        <div className="rounded-lg border border-dashed border-black/10 p-8 text-center dark:border-white/10">
          <p className="font-space-mono text-sm text-muted-foreground">
            No public audits yet — actively learning smart-contract security and
            building toward my first competitive audit contests.
          </p>
          <p className="mt-2 font-space-mono text-xs text-muted-foreground/70">
            Check back soon. In the meantime, see my{" "}
            <a href="/projects" className="underline hover:text-foreground">
              projects
            </a>
            .
          </p>
        </div>
      ) : (
        <div className="px-2 md:px-0">
          {audits.map((audit, index) => (
            <div
              key={index}
              className="border-b border-border py-6 first:pt-0 last:border-b-0"
            >
              <div className="flex flex-col gap-3">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                  <h2 className="text-sm font-bold md:text-xl">
                    {audit.project}
                  </h2>
                  {audit.platform && (
                    <Badge variant="outline" className="shrink-0">
                      {audit.platform}
                    </Badge>
                  )}
                  {audit.findings && (
                    <span className="font-space-mono text-[10px] text-muted-foreground md:text-xs">
                      {audit.findings}
                    </span>
                  )}
                  <span className="ml-auto font-space-mono text-[10px] text-muted-foreground md:text-xs">
                    {audit.date}
                  </span>
                </div>

                <p className="font-space-mono text-xs leading-relaxed text-muted-foreground md:text-sm">
                  {audit.description}
                </p>

                {audit.techstacks?.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {audit.techstacks.map((tech, i) => (
                      <Badge key={i} variant="secondary" className="text-xs">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                )}

                {audit.link && (
                  <a
                    href={audit.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-fit items-center gap-0.5 font-space-mono text-xs text-muted-foreground hover:text-foreground"
                  >
                    View report <ArrowUpRight className="h-3 w-3" />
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

export default Audits;
