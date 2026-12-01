import Link from "next/link";
import { notFound } from "next/navigation";
import SectionHeading from "@/components/sections/section-heading";
import { deepDives, getDeepDive, type Evidence } from "@/content/work";
import { getLiveData } from "@/lib/live-data";
import { buildMetadata } from "@/lib/metadata";
import { siteConfig, type TrustKind } from "@/site.config";

export const revalidate = 3600;
export const dynamicParams = false;

export function generateStaticParams() {
  return deepDives.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = siteConfig.projects.find((p) => p.slug === slug);
  const deep = getDeepDive(slug);
  if (!project || !deep) return buildMetadata({ path: `/work/${slug}` });
  return buildMetadata({ title: project.title, description: deep.summary, path: `/work/${slug}` });
}

const kindText: Record<TrustKind, string> = {
  hidden: "text-hidden",
  public: "text-public",
  trusted: "text-trusted",
  proven: "text-proven",
};

const evidenceStyle: Record<Evidence, { label: string; className: string; note: string }> = {
  proven: { label: "proven", className: "text-proven", note: "formally or cryptographically" },
  tested: { label: "tested", className: "text-public", note: "by the test suite" },
  measured: { label: "measured", className: "text-proven", note: "by a benchmark" },
  assumed: { label: "assumed", className: "text-trusted", note: "trusted, not checked" },
};

function relativeDays(iso: string, now: number) {
  const days = Math.floor((now - new Date(iso).getTime()) / 86_400_000);
  return days <= 0 ? "today" : days === 1 ? "yesterday" : `${days}d ago`;
}

export default async function WorkPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = siteConfig.projects.find((p) => p.slug === slug);
  const deep = getDeepDive(slug);
  if (!project || !deep) notFound();

  const live = await getLiveData();
  const repo = live.repos[slug];
  const others = siteConfig.projects.filter((p) => p.slug !== slug);
  const evidenceOrder: Evidence[] = ["proven", "measured", "tested", "assumed"];

  return (
    <main id="main" className="mx-auto max-w-[1140px] px-4 pb-10 md:px-6 md:pb-28">
      <p className="mb-6 text-xs text-dim">
        <Link href="/#projects" className="hover:text-foreground">
          ← ~/projects
        </Link>
        <span> / {project.slug}</span>
      </p>

      {/* header */}
      <section className="border border-line bg-panel p-5 md:px-7 md:py-[26px]">
        <p className="mb-1 text-xs text-dim">
          <b className="font-medium text-mute">~/p/{project.slug}</b> (main)
          {repo && (
            <span className="ml-2">
              · ★ {repo.stars} · pushed {relativeDays(repo.pushedAt, Date.parse(live.generatedAt))}
            </span>
          )}
        </p>
        <h1 className="project-title mt-2 mb-2 font-display text-[clamp(32px,5vw,52px)] leading-none font-bold [letter-spacing:var(--disp-track)]">
          {project.title}
        </h1>
        <p className="mb-5 text-xs text-mute">{project.context}</p>
        <p className="mb-3 max-w-[60ch] font-sans text-lg leading-[1.55] text-foreground">{project.hook}</p>
        <p className="mb-5 max-w-[66ch] font-sans text-[15px] leading-[1.65] text-soft">{deep.summary}</p>
        <p className="mb-5 text-xs text-mute">{project.tech.join(" · ")}</p>
        <div className="flex flex-wrap gap-4 text-[12.5px]">
          {project.links.map((l) => (
            <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="border-b border-dim hover:border-foreground">
              {l.label} ↗
            </a>
          ))}
        </div>
      </section>

      <div className="grid gap-x-12 md:grid-cols-[minmax(0,1fr)_260px]">
        <article className="min-w-0">
          {/* problem */}
          <section className="mt-14">
            <SectionHeading title="the problem" />
            <div className="grid max-w-[68ch] gap-3.5 font-sans text-[15px] leading-[1.7] text-soft">
              {deep.problem.map((para, i) => (
                <p key={i} className="m-0">
                  {para}
                </p>
              ))}
            </div>
          </section>

          {/* how it works */}
          <section className="mt-14">
            <SectionHeading title="how it works" note={`${deep.howItWorks.length} steps`} />
            <ol className="m-0 grid list-none gap-0 p-0">
              {deep.howItWorks.map((s, i) => (
                <li key={i} className="grid grid-cols-[34px_minmax(0,1fr)] gap-x-3 border-l border-line pb-5 pl-4 last:pb-0">
                  <span className="text-xs text-dim tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                  <div className="min-w-0">
                    <p className="m-0 text-[13.5px]">
                      {s.kind && <span className={`${kindText[s.kind]} mr-2 text-[11px] tracking-[0.08em] uppercase`}>{s.kind}</span>}
                      <b className="font-medium">{s.title}</b>
                    </p>
                    <p className="mt-1 mb-0 max-w-[64ch] font-sans text-sm leading-[1.6] text-mute">{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>
            {deep.design && (
              <dl className="mt-8 grid gap-4 border border-dashed border-line p-5">
                {deep.design.map((d) => (
                  <div key={d.title}>
                    <dt className="text-[13px] font-medium">{d.title}</dt>
                    <dd className="m-0 mt-1 max-w-[66ch] font-sans text-sm leading-[1.6] text-mute">{d.text}</dd>
                  </div>
                ))}
              </dl>
            )}
          </section>

          {/* trust model / numbers */}
          <section className="mt-14">
            <SectionHeading title={project.detail.tab === "numbers" ? "numbers" : "trust model"} />
            <dl className="m-0 grid grid-cols-[110px_minmax(0,1fr)] gap-x-4 gap-y-3 border border-line bg-panel p-5 text-[13px]">
              {project.detail.rows.map((r, i) => (
                <div key={i} className="contents">
                  <dt className={kindText[r.kind]}>{r.label ?? r.kind}</dt>
                  <dd className="m-0 text-soft">{r.text}</dd>
                </div>
              ))}
            </dl>
            {"note" in project.detail && project.detail.note && (
              <p className="mt-3 max-w-[66ch] font-sans text-[13px] leading-[1.6] text-mute">{project.detail.note}</p>
            )}
            {deep.measurements && (
              <figure className="m-0 mt-6">
                <div className="overflow-x-auto border border-line">
                  <table className="w-full min-w-[520px] border-collapse text-[12.5px] tabular-nums">
                    <thead>
                      <tr className="bg-panel-2 text-left text-dim">
                        {deep.measurements.columns.map((c) => (
                          <th key={c} scope="col" className="px-3 py-2 font-medium">
                            {c}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {deep.measurements.rows.map((row, i) => (
                        <tr key={i} className="border-t border-line">
                          {row.map((cell, j) => (
                            <td key={j} className={`px-3 py-2 ${j === 0 ? "text-mute" : "text-soft"}`}>
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <figcaption className="mt-2 text-xs text-dim">
                  {deep.measurements.caption} ·{" "}
                  <a href={deep.measurements.source.href} target="_blank" rel="noopener noreferrer" className="hover:text-foreground">
                    {deep.measurements.source.label} ↗
                  </a>
                </figcaption>
              </figure>
            )}
          </section>

          {/* proven vs tested vs assumed */}
          <section className="mt-14">
            <SectionHeading title="proven · tested · assumed" />
            <div className="grid gap-5">
              {evidenceOrder.map((ev) => {
                const items = deep.claims.filter((c) => c.evidence === ev);
                if (items.length === 0) return null;
                const st = evidenceStyle[ev];
                return (
                  <div key={ev}>
                    <p className="mb-2 text-xs">
                      <span className={`${st.className} tracking-[0.1em] uppercase`}>{st.label}</span>
                      <span className="text-dim"> · {st.note}</span>
                    </p>
                    <ul className="m-0 grid list-none gap-2 p-0">
                      {items.map((c, i) => (
                        <li key={i} className="grid grid-cols-[14px_minmax(0,1fr)] gap-x-2 font-sans text-sm leading-[1.6] text-soft">
                          <span aria-hidden="true" className={`${st.className} font-mono`}>
                            ›
                          </span>
                          <span>
                            {c.claim}
                            {c.source && (
                              <a href={c.source.href} target="_blank" rel="noopener noreferrer" className="ml-2 font-mono text-[11.5px] text-dim hover:text-foreground">
                                [{c.source.label}]
                              </a>
                            )}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </section>

          {/* status */}
          <section className="mt-14">
            <SectionHeading title="honest status" />
            <div className="grid gap-4 md:grid-cols-3">
              {(
                [
                  ["done", deep.status.done, "text-proven"],
                  ["known limits", deep.status.limits, "text-trusted"],
                  ["next", deep.status.next, "text-public"],
                ] as const
              ).map(([title, items, cls]) => (
                <div key={title} className="min-w-0 border border-line bg-panel p-4">
                  <p className={`mb-2.5 text-[11.5px] tracking-[0.1em] uppercase ${cls}`}>{title}</p>
                  <ul className="m-0 grid list-none gap-1.5 p-0 font-sans text-[13.5px] leading-[1.55] text-mute">
                    {items.map((it) => (
                      <li key={it}>{it}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        </article>

        {/* sidebar */}
        <aside className="mt-14 min-w-0 md:sticky md:top-6 md:self-start">
          <p className="mb-3 text-xs tracking-[0.12em] text-dim uppercase">flow</p>
          <ol className="m-0 grid list-none gap-1.5 p-0 text-xs">
            {project.flow.map((s, i) => (
              <li key={i} className="border border-line bg-panel px-2.5 py-1.5">
                <small className={`block text-[10px] tracking-[0.08em] uppercase ${s.kind ? kindText[s.kind] : "text-dim"}`}>{s.label ?? s.kind}</small>
                {s.text}
              </li>
            ))}
          </ol>

          <p className="mt-8 mb-3 text-xs tracking-[0.12em] text-dim uppercase">sources</p>
          <ul className="m-0 grid list-none p-0 text-xs">
            {deep.sources.map((s) => (
              <li key={s.href}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" className="inline-block py-1.5 text-mute hover:text-foreground">
                  {s.label} ↗
                </a>
              </li>
            ))}
          </ul>

          <p className="mt-8 mb-3 text-xs tracking-[0.12em] text-dim uppercase">other projects</p>
          <ul className="m-0 grid list-none p-0 text-xs">
            {others.map((p) => (
              <li key={p.slug}>
                <Link href={`/work/${p.slug}`} className="inline-block py-1.5 text-mute hover:text-foreground">
                  {p.title} →
                </Link>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </main>
  );
}
