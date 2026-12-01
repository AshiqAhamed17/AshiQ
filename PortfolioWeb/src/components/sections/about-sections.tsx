import { CopyButton } from "@/components/client-bits";
import SectionHeading from "@/components/sections/section-heading";
import { siteConfig } from "@/site.config";

const box = "panel-box min-w-0 border border-line bg-panel px-6 py-[22px]";
const btn = "inline-flex items-center gap-2 border border-line px-3.5 py-2 hover:border-foreground";

export function Experience() {
  const { experience, education, hackathons } = siteConfig;

  return (
    <section id="experience" className="mt-[76px] grid scroll-mt-6 gap-[18px] md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
      <div className={box}>
        <SectionHeading title="Experience" sector="SECTOR 3" className="mb-4" />
        <ol className="m-0 list-none p-0">
          {experience.map((e) => (
            <li key={e.org} className="mb-4 grid grid-cols-[1fr_auto] gap-x-3 gap-y-0.5 border-b border-dashed border-line pb-4">
              <b className="font-medium">
                {e.org} · {e.role}
              </b>
              <span className="text-xs text-dim">{e.dates}</span>
              <ul className="col-span-full mt-1.5 grid list-none gap-1 p-0 font-sans text-[13.5px] leading-[1.55] text-mute">
                {e.points.map((pt) => (
                  <li key={pt}>
                    <span className="font-mono text-dim">› </span>
                    {pt}
                  </li>
                ))}
              </ul>
            </li>
          ))}
          <li className="grid grid-cols-[1fr_auto] gap-x-3">
            <b className="font-medium">{education.org}</b>
            <span className="text-xs text-dim">{education.dates}</span>
            <span className="col-span-full mt-1.5 font-sans text-[13.5px] text-mute">{education.degree}</span>
          </li>
        </ol>
      </div>
      <div className={box}>
        <SectionHeading title="Hackathons" sector="GRID" className="mb-4" />
        <dl className="m-0 grid grid-cols-[minmax(0,1fr)_auto] gap-x-3 gap-y-2.5 text-[13px]">
          {hackathons.map((h) => (
            <div key={h.event} className="contents">
              <dt>{h.event}</dt>
              <dd className="m-0 text-right text-mute">{h.result}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export function OpenQuestions() {
  return (
    <section id="questions" className="mt-[76px] scroll-mt-6">
      <SectionHeading title="private witness" sector="PIT WALL" note="open questions I'm working on, not claims" />
      <ul className="m-0 grid list-none gap-3 p-0 md:grid-cols-2">
        {siteConfig.openQuestions.map((q) => (
          <li key={q.topic} className="border border-dashed border-line px-4 py-3.5 font-sans text-sm leading-[1.55] text-soft">
            <b className="mb-1.5 block font-mono text-[11.5px] font-medium tracking-[0.1em] text-hidden uppercase">{q.topic}</b>
            {q.text}
          </li>
        ))}
      </ul>
    </section>
  );
}

export function Contact() {
  const { contact, socials, competitive } = siteConfig;

  return (
    <section id="contact" className="mt-[76px] scroll-mt-6">
      <div aria-hidden="true" className="flagbar" />
      <SectionHeading title="contact" sector="CHEQUERED FLAG" />
      <div className="flex flex-wrap items-end justify-between gap-5">
        <p className="m-0 max-w-[52ch] font-sans text-base leading-[1.6] text-soft">{contact.availability}</p>
        <div className="flex flex-wrap gap-2.5">
          <CopyButton text={contact.email} className={`${btn} btn-primary border-inv bg-inv text-inv-foreground`}>
            {contact.email}
          </CopyButton>
          {socials.map((s) => (
            <a key={s.label} href={s.url} target="_blank" rel="noopener noreferrer" className={btn}>
              {s.label}
            </a>
          ))}
        </div>
      </div>
      <p className="mt-[22px] text-xs text-dim">{competitive}</p>
    </section>
  );
}
