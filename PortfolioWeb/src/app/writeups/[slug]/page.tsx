import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, FileDown } from "lucide-react";
import "highlight.js/styles/github-dark.css";
import ReactMarkdown from "react-markdown";
import rehypeHighlight from "rehype-highlight";
import rehypeRaw from "rehype-raw";
import remarkGfm from "remark-gfm";
import Layout from "@/components/layout/layout";
import { mdxComponents } from "@/components/blog/mdx-components";
import { Badge } from "@/components/ui/badge";
import { getWriteupBySlug, fetchWriteupContent, writeupEntries, type Severity } from "@/lib/writeups";
import { buildMetadata } from "@/lib/metadata";

// react-markdown injects a `node` prop into every component that our shared
// mdxComponents (built for next-mdx-remote) don't expect and would otherwise
// spread onto the underlying DOM element, causing an "unknown prop" warning.
const reportComponents = Object.fromEntries(
  Object.entries(mdxComponents).map(([tag, Component]) => [
    tag,
    ({ node, ...props }: any) => <Component {...props} />,
  ])
);

export const revalidate = 3600;

export async function generateStaticParams() {
  return writeupEntries.map((w) => ({ slug: w.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const entry = getWriteupBySlug(slug);
  if (!entry) return buildMetadata({ path: `/writeups/${slug}` });

  return buildMetadata({
    title: entry.title,
    description: entry.summary,
    path: `/writeups/${entry.slug}`,
  });
}

const severityStyles: Record<Severity, string> = {
  high: "border-transparent bg-rose-500/15 text-rose-600 dark:text-rose-400",
  medium: "border-transparent bg-amber-500/15 text-amber-600 dark:text-amber-400",
  low: "border-transparent bg-yellow-500/15 text-yellow-700 dark:text-yellow-400",
  info: "border-transparent bg-sky-500/15 text-sky-600 dark:text-sky-400",
  gas: "border-transparent bg-violet-500/15 text-violet-600 dark:text-violet-400",
};

const severityLabel: Record<Severity, string> = {
  high: "High",
  medium: "Medium",
  low: "Low",
  info: "Info",
  gas: "Gas",
};

export default async function WriteupPage({ params }) {
  const { slug } = await params;
  const entry = getWriteupBySlug(slug);
  if (!entry) notFound();

  const content = await fetchWriteupContent(entry);
  if (!content) {
    return (
      <Layout>
        <div className="space-y-4 px-2 md:px-0">
          <Link
            href="/writeups"
            className="group inline-flex items-center gap-1.5 font-space-mono text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" />
            <span>back to writeups</span>
          </Link>
          <p className="font-space-mono text-sm text-muted-foreground">
            Couldn&apos;t load this report right now — view it directly on{" "}
            <a href={entry.githubUrl} target="_blank" rel="noopener noreferrer" className="underline">
              GitHub
            </a>
            .
          </p>
        </div>
      </Layout>
    );
  }

  const order: Severity[] = ["high", "medium", "low", "info", "gas"];

  return (
    <Layout>
      <article className="space-y-6 px-2 md:px-0">
        <Link
          href="/writeups"
          className="group inline-flex items-center gap-1.5 font-space-mono text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" />
          <span>back to writeups</span>
        </Link>

        <header className="space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="outline" className="text-xs">{entry.category}</Badge>
            <span className="font-space-mono text-xs text-muted-foreground">{entry.platform}</span>
          </div>

          <h1 className="font-doto text-2xl font-medium leading-tight text-foreground md:text-4xl">
            {entry.title}
          </h1>

          <div className="flex flex-wrap items-center gap-2 font-space-mono text-xs text-muted-foreground">
            <span>{entry.date}</span>
            {entry.severities && (
              <>
                <span>&middot;</span>
                <div className="flex flex-wrap gap-1.5">
                  {order
                    .filter((s) => entry.severities?.[s])
                    .map((s) => (
                      <Badge key={s} variant="default" className={`${severityStyles[s]} text-[10px]`}>
                        {entry.severities?.[s]} {severityLabel[s]}
                      </Badge>
                    ))}
                </div>
              </>
            )}
          </div>

          <div className="flex flex-wrap gap-1.5">
            {entry.techstacks.map((tech) => (
              <Badge key={tech} variant="secondary" className="text-[10px]">
                {tech}
              </Badge>
            ))}
          </div>

          <div className="flex flex-wrap gap-3 pt-1">
            <a
              href={entry.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-space-mono text-xs text-muted-foreground transition-colors hover:text-foreground"
            >
              View on GitHub <ArrowUpRight className="h-3 w-3" />
            </a>
            {entry.pdfUrl && (
              <a
                href={entry.pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-space-mono text-xs text-muted-foreground transition-colors hover:text-foreground"
              >
                Download PDF <FileDown className="h-3 w-3" />
              </a>
            )}
          </div>
        </header>

        <div className="mdx-content border-t border-black/8 pt-6 dark:border-white/8">
          <ReactMarkdown
            remarkPlugins={[remarkGfm]}
            rehypePlugins={[rehypeRaw, [rehypeHighlight, { ignoreMissing: true }]]}
            components={reportComponents}
          >
            {content}
          </ReactMarkdown>
        </div>
      </article>
    </Layout>
  );
}
