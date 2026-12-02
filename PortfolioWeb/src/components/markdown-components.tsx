import type { Components } from "react-markdown";

/**
 * Element mapping for audit/CTF reports rendered with react-markdown.
 * Headings and code stay mono; prose is sans. Colours come from skin tokens,
 * so reports follow whichever skin is active.
 */
export const markdownComponents: Components = {
  h1: ({ node, ...props }) => <h2 className="mt-12 mb-4 text-xl font-medium text-foreground first:mt-0" {...props} />,
  h2: ({ node, ...props }) => (
    <h2 className="mt-12 mb-4 border-b border-line pb-2 text-lg font-medium text-foreground first:mt-0" {...props} />
  ),
  h3: ({ node, ...props }) => <h3 className="mt-9 mb-3 text-[15px] font-medium text-foreground" {...props} />,
  h4: ({ node, ...props }) => <h4 className="mt-6 mb-2 text-sm font-medium text-soft" {...props} />,
  p: ({ node, ...props }) => <p className="mb-4 font-sans text-[15px] leading-[1.75] text-soft" {...props} />,
  ul: ({ node, ...props }) => <ul className="mb-4 list-disc space-y-1.5 pl-5 font-sans text-[15px] leading-[1.7] text-soft marker:text-dim" {...props} />,
  ol: ({ node, ...props }) => <ol className="mb-4 list-decimal space-y-1.5 pl-5 font-sans text-[15px] leading-[1.7] text-soft marker:text-dim" {...props} />,
  li: ({ node, ...props }) => <li className="pl-1" {...props} />,
  blockquote: ({ node, ...props }) => (
    <blockquote className="my-5 border-l-2 border-trusted pl-4 font-sans text-[14.5px] text-mute [&_p]:mb-0" {...props} />
  ),
  a: ({ node, href, ...props }) => {
    const external = href?.startsWith("http");
    return (
      <a
        href={href}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        className="border-b border-dim text-foreground hover:border-foreground"
        {...props}
      />
    );
  },
  // Inline code; fenced blocks are styled through `pre` below.
  code: ({ node, className, ...props }) =>
    className?.includes("hljs") || className?.startsWith("language-") ? (
      <code className={className} {...props} />
    ) : (
      <code className="border border-line bg-panel-2 px-1.5 py-px font-mono text-[0.86em] text-foreground" {...props} />
    ),
  // Works for both renderers: rehype-highlight (writeups) and Shiki (MDX posts,
  // whose <pre> brings its own class and inline style).
  pre: ({ node, className, style, ...props }) => (
    <pre
      {...props}
      style={{ ...style, backgroundColor: undefined }}
      className={`md-pre my-5 overflow-x-auto border border-line bg-panel p-4 font-mono text-[12.5px] leading-[1.65] [&>code]:border-0 [&>code]:bg-transparent [&>code]:p-0 [&>code]:text-[1em] ${className ?? ""}`}
    />
  ),
  img: ({ node, alt, ...props }) => (
    // Report images come from GitHub raw URLs of unknown size.
    // eslint-disable-next-line @next/next/no-img-element
    <img alt={alt ?? ""} loading="lazy" className="my-6 h-auto max-w-full border border-line" {...props} />
  ),
  hr: () => <hr className="my-10 border-0 border-t border-line" />,
  table: ({ node, ...props }) => (
    <div className="my-6 overflow-x-auto border border-line">
      <table className="w-full border-collapse text-[13px]" {...props} />
    </div>
  ),
  thead: ({ node, ...props }) => <thead className="bg-panel-2 text-left text-dim" {...props} />,
  th: ({ node, ...props }) => <th className="px-3 py-2 font-medium" {...props} />,
  td: ({ node, ...props }) => <td className="border-t border-line px-3 py-2 font-sans text-soft" {...props} />,
  strong: ({ node, ...props }) => <strong className="font-semibold text-foreground" {...props} />,
};
