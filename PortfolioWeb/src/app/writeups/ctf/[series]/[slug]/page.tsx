import { notFound } from "next/navigation";
import PostPage from "@/components/posts/post-page";
import SeriesProgress from "@/components/posts/series-progress";
import { getSeries } from "@/content/series";
import { byKind, loadPosts } from "@/lib/content";
import { buildMetadata } from "@/lib/metadata";

export const dynamicParams = false;

export async function generateStaticParams() {
  return byKind(await loadPosts(), "ctf").map((p) => ({ series: p.series, slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ series: string; slug: string }> }) {
  const { series, slug } = await params;
  const post = byKind(await loadPosts(), "ctf").find((p) => p.series === series && p.slug === slug);
  const s = getSeries(series);
  return buildMetadata({ title: post && s ? `${s.title} · ${post.title}` : post?.title, description: post?.summary, path: `/writeups/ctf/${series}/${slug}` });
}

export default async function CtfPost({ params }: { params: Promise<{ series: string; slug: string }> }) {
  const { series, slug } = await params;
  const s = getSeries(series);
  const posts = byKind(await loadPosts(), "ctf")
    .filter((p) => p.series === series)
    .sort((a, b) => a.challenge - b.challenge);
  const i = posts.findIndex((p) => p.slug === slug);
  if (!s || i < 0) notFound();
  const post = posts[i];

  return (
    <PostPage
      post={post}
      crumb={{ href: `/writeups/ctf/${series}`, label: `~/writeups/ctf/${series}` }}
      meta={
        <>
          {s.title} · challenge {post.challenge}
        </>
      }
      before={
        <div className="mx-auto mt-6 max-w-[420px]">
          <SeriesProgress series={s} solved={posts.length} />
        </div>
      }
      newer={posts[i - 1]}
      older={posts[i + 1]}
      navLabels={["← previous challenge", "next challenge →"]}
    />
  );
}
