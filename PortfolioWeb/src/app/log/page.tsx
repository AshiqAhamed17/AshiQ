import { Suspense } from "react";
import PageHeader from "@/components/posts/page-header";
import { loadFeed } from "@/lib/feed";
import { buildMetadata } from "@/lib/metadata";
import LogList from "./log-list";

export const metadata = buildMetadata({
  title: "Log",
  description: "Everything Ashiq Ahamed has written: essays, audit reports, CTF writeups and Advent of Code, newest first.",
  path: "/log",
});

export default async function LogPage() {
  const entries = await loadFeed();

  return (
    <main id="main" className="mx-auto max-w-[1140px] px-4 pb-10 md:px-6 md:pb-28">
      <PageHeader command="git log --oneline" title="Log">
        <p className="mb-0 max-w-[62ch] font-sans text-[15px] leading-[1.65] text-soft">
          Everything written, newest first: essays, audit reports, CTF writeups and Advent of Code. Also as an{" "}
          <a href="/feed.xml" className="border-b border-dim hover:border-foreground">
            RSS feed
          </a>
          .
        </p>
      </PageHeader>
      <Suspense fallback={null}>
        <LogList entries={entries} />
      </Suspense>
    </main>
  );
}
