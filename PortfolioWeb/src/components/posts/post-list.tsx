import Link from "next/link";
import type { Post } from "@/lib/content";

const kindLabel: Record<Post["kind"], string> = { writing: "writing", ctf: "ctf", aoc: "aoc" };

/** One row per post: date, title, summary, tags. */
export default function PostList({ posts, showKind = false }: { posts: Post[]; showKind?: boolean }) {
  return (
    <ul className="m-0 list-none border border-line bg-panel p-0">
      {posts.map((p) => (
        <li key={p.href} className="group relative grid gap-x-6 gap-y-2 border-b border-line px-5 py-4 last:border-0 md:grid-cols-[110px_minmax(0,1fr)] md:px-6">
          <p className="m-0 text-xs text-dim tabular-nums">
            {p.date}
            {showKind && <span className="block">{kindLabel[p.kind]}</span>}
          </p>
          <div className="min-w-0">
            <h3 className="m-0 text-[15px] font-medium">
              <Link href={p.href} className="after:absolute after:inset-0 group-hover:underline">
                {p.title}
              </Link>
              {p.draft && <span className="ml-2 border border-trusted/50 px-1.5 text-[11px] text-trusted">draft</span>}
            </h3>
            <p className="mt-1.5 mb-0 max-w-[72ch] font-sans text-sm leading-[1.6] text-mute">{p.summary}</p>
            <p className="mt-2 mb-0 text-xs text-dim">
              {p.readingMinutes} min{p.tags.length > 0 && ` · ${p.tags.map((t) => `#${t}`).join(" ")}`}
            </p>
          </div>
        </li>
      ))}
    </ul>
  );
}

export function EmptyState({ command, message }: { command: string; message: string }) {
  return (
    <div className="border border-dashed border-line px-5 py-6 text-sm">
      <p className="m-0 text-mute">
        <b className="font-medium text-foreground">ashiq@eth</b> ~ › {command}
      </p>
      <p className="mt-2 mb-0 text-dim">{message}</p>
    </div>
  );
}
