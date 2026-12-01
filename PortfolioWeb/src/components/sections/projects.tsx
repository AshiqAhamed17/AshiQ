import ProjectPane from "@/components/sections/project-pane";
import SectionHeading from "@/components/sections/section-heading";
import { getDeepDive } from "@/content/work";
import type { LiveData } from "@/lib/live-data";
import { siteConfig } from "@/site.config";

export default function Projects({ live, renderedAt }: { live: LiveData; renderedAt: number }) {
  const { projects, alsoBuilt } = siteConfig;

  return (
    <section id="projects" className="mt-[76px] scroll-mt-6">
      <SectionHeading title="Projects" sector="SECTOR 1" note={`${projects.length} deep · ${alsoBuilt.length} more below`} />
      <div className="grid gap-[18px]">
        {projects.map((p) => (
          <ProjectPane key={p.slug} project={p} repo={live.repos[p.slug]} renderedAt={renderedAt} hasDeepDive={!!getDeepDive(p.slug)} />
        ))}
      </div>

      <SectionHeading title="Also built" as="h3" className="mt-9 mb-[18px]" />
      <ul className="m-0 grid list-none border border-line bg-panel p-0 md:grid-cols-3">
        {alsoBuilt.map((a, i) => (
          <li key={a.title} className={`min-w-0 border-line ${i > 0 ? "border-t md:border-t-0 md:border-l" : ""}`}>
            <a href={a.href} target="_blank" rel="noopener noreferrer" className="block h-full px-5 py-4 hover:bg-panel-2">
              <b className="font-medium">
                {a.title}
                <span className="text-dim"> ↗</span>
              </b>
              <p className="mt-1 mb-0 text-[12.5px] text-mute">{a.blurb}</p>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
