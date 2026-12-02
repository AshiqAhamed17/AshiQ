import PageHeader from "@/components/posts/page-header";
import PostList, { EmptyState } from "@/components/posts/post-list";
import { byKind, loadPosts } from "@/lib/content";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata({
  title: "Writing",
  description: "Essays and explainers by Ashiq Ahamed on zero-knowledge proofs, Ethereum protocol design, privacy and Rust.",
  path: "/writing",
});

export default async function WritingIndex() {
  const posts = byKind(await loadPosts(), "writing");

  return (
    <main id="main" className="mx-auto max-w-[1140px] px-4 pb-10 md:px-6 md:pb-28">
      <PageHeader command="ls writing/" title="Writing">
        <p className="mb-0 max-w-[62ch] font-sans text-[15px] leading-[1.65] text-soft">
          Explainers and notes on zero-knowledge proofs, protocol design, privacy and Rust. Written to understand something properly, then
          checked against the code.
        </p>
      </PageHeader>
      <section className="mt-14">{posts.length ? <PostList posts={posts} /> : <EmptyState command="ls writing/" message="Nothing published yet. First posts are on the way." />}</section>
    </main>
  );
}
