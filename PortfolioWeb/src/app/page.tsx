import Findings from "@/components/sections/findings";
import Hero from "@/components/sections/hero";
import Projects from "@/components/sections/projects";
import { Contact, Experience, OpenQuestions } from "@/components/sections/about-sections";
import { getLiveData } from "@/lib/live-data";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata({ path: "/" });

// Live numbers are refreshed at most hourly (the GitHub fetch shares this window).
export const revalidate = 3600;

export default async function Home() {
  const live = await getLiveData();

  return (
    <main id="main" className="mx-auto max-w-[1140px] px-4 pb-10 md:px-6 md:pb-28">
      <Hero live={live} />
      <Projects live={live} renderedAt={Date.parse(live.generatedAt)} />
      <Findings />
      <Experience />
      <OpenQuestions />
      <Contact />
    </main>
  );
}
