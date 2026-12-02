import Link from "next/link";
import SkinPicker from "@/components/skin-picker";
import { PaletteButton } from "@/components/client-bits";
import { loadPosts } from "@/lib/content";
import { siteConfig } from "@/site.config";

export default async function TopBar() {
  const { identity, github, contact } = siteConfig;
  const posts = await loadPosts();
  const nav = siteConfig.nav.filter((n) => !n.onlyIfPosts || posts.some((p) => p.kind === n.onlyIfPosts));

  return (
    <header className="mx-auto flex max-w-[1140px] flex-wrap items-center justify-between gap-x-5 gap-y-3.5 px-4 pt-6 pb-7 md:px-6">
      <Link href="/" className="flex items-center gap-2.5 font-medium">
        <i className="inline-grid h-6 w-6 place-items-center border border-foreground text-[10.5px] font-bold tracking-[-0.04em] not-italic">
          {identity.initials}
        </i>
        ashiq.dev
      </Link>
      <nav aria-label="Main" className="flex flex-wrap items-center gap-x-5 gap-y-2 text-mute">
        {nav.map((n) => (
          <Link key={n.href} href={n.href} className="hover:text-foreground">
            {n.label}
          </Link>
        ))}
        <a href={github.url} target="_blank" rel="noopener noreferrer" className="hover:text-foreground">
          github
        </a>
        <a href={contact.resumeUrl} target="_blank" rel="noopener noreferrer" className="hover:text-foreground">
          cv
        </a>
        <SkinPicker />
        <PaletteButton />
      </nav>
    </header>
  );
}
