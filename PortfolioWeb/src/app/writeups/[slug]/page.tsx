import Link from "next/link";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import rehypeHighlight from "rehype-highlight";
import rehypeRaw from "rehype-raw";
import remarkGfm from "remark-gfm";
import { markdownComponents } from "@/components/markdown-components";
import { SeverityChips } from "@/components/severity";
import { buildMetadata } from "@/lib/metadata";
import { fetchWriteupContent, getWriteupBySlug, writeupEntries } from "@/lib/writeups";

export const revalidate = 3600;
export const dynamicParams = false;

export function generateStaticParams() {
  return writeupEntries.map((w) => ({ slug: w.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const entry = getWriteupBySlug(slug);
  if (!entry) return buildMetadata({ path: `/writeups/${slug}` });
  return buildMetadata({ title: entry.title, description: entry.summary, path: `/writeups/${entry.slug}` });
}

export default async function WriteupPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const entry = getWriteupBySlug(slug);
  if (!entry) notFound();

  const content = await fetchWriteupContent(entry);
  const byDate = [...writeupEntries].sort((a, b) => b.date.localeCompare(a.date));
  const i = byDate.findIndex((w) => w.slug === entry.slug);
  const newer = byDate[i - 1];
  const older = byDate[i + 1];

  return (
    <main id="main" className="mx-auto max-w-[1140px] px-4 pb-10 md:px-6 md:pb-28">
      <p className="mb-6 text-xs text-dim">
        <Link href="/writeups" className="hover:text-foreground">
          ← ~/writeups
        </Link>
        <span> / {entry.slug}</span>
      </p>

      <header className="border border-line bg-panel p-5 md:px-7 md:py-[26px]">
        <p className="m-0 text-xs text-dim">
          {entry.category.toLowerCase()} · {entry.platform} · <span className="tabular-nums">{entry.date}</span>
        </p>
        <h1 className="mt-3 mb-4 font-display text-[clamp(28px,4.4vw,46px)] leading-[1.05] font-bold [letter-spacing:var(--disp-track)]">
          {entry.title}
        </h1>
        <p className="mb-4 max-w-[70ch] font-sans text-[15px] leading-[1.65] text-soft">{entry.summary}</p>
        {entry.highlight && (
          <p className="mb-5 max-w-[70ch] border-l-2 border-sev/50 pl-3 font-sans text-[13.5px] leading-[1.6] text-soft">{entry.highlight}</p>
        )}
        <div className="flex flex-wrap items-center gap-x-5 gap-y-3 text-xs">
          <SeverityChips severities={entry.severities} />
          <span className="text-mute">{entry.techstacks.join(" · ")}</span>
          <a href={entry.githubUrl} target="_blank" rel="noopener noreferrer" className="border-b border-dim hover:border-foreground">
            view on github ↗
          </a>
          {entry.pdfUrl && (
            <a href={entry.pdfUrl} target="_blank" rel="noopener noreferrer" className="border-b border-dim hover:border-foreground">
              pdf ↗
            </a>
          )}
        </div>
      </header>

      <article className="mx-auto mt-12 max-w-[780px]">
        {content ? (
          <ReactMarkdown
            remarkPlugins={[remarkGfm]}
            rehypePlugins={[rehypeRaw, [rehypeHighlight, { ignoreMissing: true }]]}
            components={markdownComponents}
          >
            {content}
          </ReactMarkdown>
        ) : (
          <p className="font-sans text-sm text-mute">
            Couldn&apos;t load this report right now. Read it on{" "}
            <a href={entry.githubUrl} target="_blank" rel="noopener noreferrer" className="border-b border-dim text-foreground">
              GitHub
            </a>
            .
          </p>
        )}
      </article>

      <nav aria-label="More writeups" className="mx-auto mt-16 grid max-w-[780px] gap-3 border-t border-line pt-6 text-xs md:grid-cols-2">
        {newer ? (
          <Link href={`/writeups/${newer.slug}`} className="border border-line bg-panel px-4 py-3 hover:border-foreground">
            <span className="block text-dim">← newer</span>
            {newer.title}
          </Link>
        ) : (
          <span />
        )}
        {older && (
          <Link href={`/writeups/${older.slug}`} className="border border-line bg-panel px-4 py-3 text-right hover:border-foreground">
            <span className="block text-dim">older →</span>
            {older.title}
          </Link>
        )}
      </nav>
    </main>
  );
}
