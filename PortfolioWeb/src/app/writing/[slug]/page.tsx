import { notFound } from "next/navigation";
import PostPage from "@/components/posts/post-page";
import { byKind, loadPosts } from "@/lib/content";
import { buildMetadata } from "@/lib/metadata";

export const dynamicParams = false;

export async function generateStaticParams() {
  return byKind(await loadPosts(), "writing").map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = byKind(await loadPosts(), "writing").find((p) => p.slug === slug);
  return buildMetadata({ title: post?.title, description: post?.summary, path: `/writing/${slug}` });
}

export default async function WritingPost({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const posts = byKind(await loadPosts(), "writing");
  const i = posts.findIndex((p) => p.slug === slug);
  if (i < 0) notFound();

  return <PostPage post={posts[i]} crumb={{ href: "/writing", label: "~/writing" }} newer={posts[i - 1]} older={posts[i + 1]} />;
}
