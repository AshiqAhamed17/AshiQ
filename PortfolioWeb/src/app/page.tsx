import SkinPicker from "@/components/skin-picker";
import { buildMetadata } from "@/lib/metadata";
import { siteConfig } from "@/site.config";

export const metadata = buildMetadata({ path: "/" });

// Temporary home while the redesign is built section by section (tasks.md §3).
export default function Home() {
  const { identity, projects } = siteConfig;

  return (
    <main className="mx-auto max-w-[1140px] px-6 py-10">
      <header className="mb-10 flex flex-wrap items-center justify-between gap-4">
        <span className="font-medium">ashiq.dev</span>
        <SkinPicker />
      </header>

      <section className="border border-line bg-panel p-7">
        <p className="text-mute">
          <span className="text-foreground">{identity.handle}</span> ~ › whoami
        </p>
        <h1 className="my-3 font-display text-5xl font-bold [letter-spacing:var(--disp-track)] [text-transform:var(--disp-case)]">
          {identity.name}
        </h1>
        <p className="mb-5 text-xs uppercase tracking-[0.06em] text-mute">{identity.tagline}</p>
        <p className="max-w-[52ch] font-sans text-[17px] leading-relaxed text-soft">
          {identity.lede.map((seg, i) =>
            seg.strong ? (
              <strong key={i} className="font-medium text-foreground">
                {seg.text}
              </strong>
            ) : (
              <span key={i}>{seg.text}</span>
            ),
          )}
        </p>
        <p className="mt-3 max-w-[56ch] font-sans text-sm text-mute">{identity.sub}</p>
        <ul className="mt-6 flex flex-wrap gap-4 text-xs">
          <li className="text-hidden">hidden</li>
          <li className="text-public">public</li>
          <li className="text-trusted">trusted</li>
          <li className="text-proven">proven</li>
        </ul>
      </section>

      <p className="mt-8 text-dim">
        {projects.map((p) => p.title).join(" · ")} · under construction, see tasks.md
      </p>
    </main>
  );
}
