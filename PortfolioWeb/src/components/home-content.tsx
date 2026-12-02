import Findings from "@/components/sections/findings";
import Hero from "@/components/sections/hero";
import Projects from "@/components/sections/projects";
import { Contact, Experience, OpenQuestions } from "@/components/sections/about-sections";
import { getLiveData } from "@/lib/live-data";

/** The home page body, shared by / and the /s/[skin] share links. */
export default async function HomeContent() {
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
