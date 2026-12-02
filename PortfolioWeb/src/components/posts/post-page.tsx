import Link from "next/link";
import type { Post } from "@/lib/content";
import { renderMdx } from "@/lib/mdx";

const REPO_CONTENT = "https://github.com/AshiqAhamed17/AshiQ/blob/main/PortfolioWeb/content";

/**
 * Shared shell for an MDX post: breadcrumb, header, body, older/newer links.
 * `meta` and `before` let a section add its own header line and panels
 * (CTF progress, AoC stars and code tabs).
 */
export default async function PostPage({
  post,
  crumb,
  meta,
  before,
  after,
  newer,
  older,
  navLabels = ["← newer", "older →"],
}: {
  post: Post;
  crumb: { href: string; label: string };
  meta?: React.ReactNode;
  before?: React.ReactNode;
  after?: React.ReactNode;
  newer?: Post;
  older?: Post;
  /** e.g. ["← day 6", "day 8 →"] or ["← previous challenge", "next challenge →"] */
  navLabels?: [string, string];
}) {
  const body = await renderMdx(post.body);

  return (
    <main id="main" className="mx-auto max-w-[1140px] px-4 pb-10 md:px-6 md:pb-28">
      <p className="mb-6 text-xs text-dim">
        <Link href={crumb.href} className="hover:text-foreground">
          ← {crumb.label}
        </Link>
        <span> / {post.slug}</span>
      </p>

      <header className="border border-line bg-panel p-5 md:px-7 md:py-[26px]">
        <p className="m-0 text-xs text-dim">
          <span className="tabular-nums">{post.date}</span> · {post.readingMinutes} min read
          {meta && <> · {meta}</>}
          {post.draft && <span className="ml-2 border border-trusted/50 px-1.5 text-trusted">draft · not published</span>}
        </p>
        <h1 className="project-title mt-3 mb-3 font-display text-[clamp(28px,4.4vw,46px)] leading-[1.05] font-bold [letter-spacing:var(--disp-track)]">
          {post.title}
        </h1>
        <p className="mb-0 max-w-[70ch] font-sans text-[15px] leading-[1.65] text-soft">{post.summary}</p>
        {post.tags.length > 0 && (
          <p className="mt-4 mb-0 flex flex-wrap gap-x-3 text-xs text-mute">
            {post.tags.map((t) => (
              <Link key={t} href={`/log?tag=${t}`} className="hover:text-foreground">
                #{t}
              </Link>
            ))}
          </p>
        )}
      </header>

      {before}

      <article className="mx-auto mt-12 max-w-[780px]">{body}</article>

      {after}

      <p className="mx-auto mt-10 max-w-[780px] text-xs text-dim">
        <a href={`${REPO_CONTENT}/${post.file}`} target="_blank" rel="noopener noreferrer" className="hover:text-foreground">
          source of this page ↗
        </a>
      </p>

      <nav aria-label="More posts" className="mx-auto mt-8 grid max-w-[780px] gap-3 border-t border-line pt-6 text-xs md:grid-cols-2">
        {newer ? (
          <Link href={newer.href} className="border border-line bg-panel px-4 py-3 hover:border-foreground">
            <span className="block text-dim">{navLabels[0]}</span>
            {newer.title}
          </Link>
        ) : (
          <span />
        )}
        {older && (
          <Link href={older.href} className="border border-line bg-panel px-4 py-3 text-right hover:border-foreground">
            <span className="block text-dim">{navLabels[1]}</span>
            {older.title}
          </Link>
        )}
      </nav>
    </main>
  );
}
