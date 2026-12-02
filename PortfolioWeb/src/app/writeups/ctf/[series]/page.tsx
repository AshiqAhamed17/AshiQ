import Link from "next/link";
import { notFound } from "next/navigation";
import PageHeader from "@/components/posts/page-header";
import { EmptyState } from "@/components/posts/post-list";
import SeriesProgress from "@/components/posts/series-progress";
import { getSeries, series as allSeries } from "@/content/series";
import { byKind, loadPosts } from "@/lib/content";
import { buildMetadata } from "@/lib/metadata";

export const dynamicParams = false;

export function generateStaticParams() {
  return allSeries.map((s) => ({ series: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ series: string }> }) {
  const { series } = await params;
  const s = getSeries(series);
  return buildMetadata({ title: s?.title, description: s?.description, path: `/writeups/ctf/${series}` });
}

export default async function SeriesPage({ params }: { params: Promise<{ series: string }> }) {
  const { series: slug } = await params;
  const s = getSeries(slug);
  if (!s) notFound();
  const posts = byKind(await loadPosts(), "ctf")
    .filter((p) => p.series === slug)
    .sort((a, b) => a.challenge - b.challenge);

  return (
    <main id="main" className="mx-auto max-w-[1140px] px-4 pb-10 md:px-6 md:pb-28">
      <p className="mb-6 text-xs text-dim">
        <Link href="/writeups" className="hover:text-foreground">
          ← ~/writeups
        </Link>
        <span> / ctf / {slug}</span>
      </p>
      <PageHeader command={`ls writeups/ctf/${slug}/`} title={s.title}>
        <p className="mb-5 max-w-[62ch] font-sans text-[15px] leading-[1.65] text-soft">{s.description}</p>
        <div className="max-w-[420px]">
          <SeriesProgress series={s} solved={posts.length} />
        </div>
        <p className="mt-4 mb-0 text-xs">
          <a href={s.url} target="_blank" rel="noopener noreferrer" className="border-b border-dim hover:border-foreground">
            about the challenges ↗
          </a>
        </p>
      </PageHeader>

      <section className="mt-14">
        {posts.length === 0 ? (
          <EmptyState command={`ls ${slug}/`} message="No challenges written up yet." />
        ) : (
          <ol className="m-0 list-none border border-line bg-panel p-0">
            {posts.map((p) => (
              <li key={p.slug} className="group relative grid grid-cols-[44px_minmax(0,1fr)] gap-x-4 border-b border-line px-5 py-4 last:border-0 md:px-6">
                <span className="text-sm text-dim tabular-nums">{String(p.challenge).padStart(2, "0")}</span>
                <div className="min-w-0">
                  <h2 className="m-0 text-[15px] font-medium">
                    <Link href={p.href} className="after:absolute after:inset-0 group-hover:underline">
                      {p.title}
                    </Link>
                    {p.draft && <span className="ml-2 border border-trusted/50 px-1.5 text-[11px] text-trusted">draft</span>}
                  </h2>
                  <p className="mt-1.5 mb-0 max-w-[72ch] font-sans text-sm leading-[1.6] text-mute">{p.summary}</p>
                  <p className="mt-2 mb-0 text-xs text-dim tabular-nums">{p.date}</p>
                </div>
              </li>
            ))}
          </ol>
        )}
      </section>
    </main>
  );
}
