/**
 * Renders a post's MDX body on the server. Code is highlighted by Shiki with
 * a CSS-variables theme, so token colours come from the active skin
 * (see the --shiki-* mapping in globals.css).
 */
import rehypeShiki from "@shikijs/rehype";
import { compileMDX } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import { createCssVariablesTheme } from "shiki";
import { markdownComponents } from "@/components/markdown-components";
import type { TrustKind } from "@/site.config";

const theme = createCssVariablesTheme({ name: "skin", variablePrefix: "--shiki-", fontStyle: true });

const calloutColor: Record<TrustKind | "note", string> = {
  note: "border-line",
  hidden: "border-hidden",
  public: "border-public",
  trusted: "border-trusted",
  proven: "border-proven",
};

/** <Callout kind="proven" title="Invariant">…</Callout> */
function Callout({ kind = "note", title, children }: { kind?: TrustKind | "note"; title?: string; children: React.ReactNode }) {
  return (
    <aside className={`my-6 border-l-2 ${calloutColor[kind]} bg-panel px-4 py-3 [&_p:last-child]:mb-0`}>
      {title && <p className="mb-1.5 font-mono text-xs tracking-[0.1em] text-mute uppercase">{title}</p>}
      {children}
    </aside>
  );
}

/** <Spoiler label="solution">…</Spoiler> — collapsed until the reader opens it. */
function Spoiler({ label = "show solution", children }: { label?: string; children: React.ReactNode }) {
  return (
    <details className="group my-6 border border-dashed border-line px-4 py-3">
      <summary className="cursor-pointer list-none font-mono text-xs text-mute select-none group-open:mb-3 hover:text-foreground [&::-webkit-details-marker]:hidden">
        <span className="inline-block transition-transform group-open:rotate-90">›</span> {label}
      </summary>
      {children}
    </details>
  );
}

export async function renderMdx(source: string) {
  const { content } = await compileMDX({
    source,
    components: { ...markdownComponents, Callout, Spoiler },
    options: {
      parseFrontmatter: false,
      mdxOptions: {
        remarkPlugins: [remarkGfm],
        rehypePlugins: [
          [
            rehypeShiki,
            {
              theme,
              // Noir and Circom have no Shiki grammar; Rust reads closest.
              langAlias: { noir: "rust", nr: "rust", circom: "rust", sol: "solidity" },
              fallbackLanguage: "text",
            },
          ],
        ],
      },
    },
  });
  return content;
}

/** Highlights a standalone code file (AoC solutions pulled from GitHub). */
export async function highlightFile(code: string, lang: string) {
  return renderMdx(`\`\`\`${lang}\n${code.replace(/```/g, "ˋˋˋ")}\n\`\`\``);
}
