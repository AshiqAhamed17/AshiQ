/** The console-style header used by every index page. */
export default function PageHeader({ command, title, children }: { command: string; title: string; children?: React.ReactNode }) {
  return (
    <section className="border border-line bg-panel p-5 md:px-7 md:py-[26px]">
      <p className="m-0 text-mute">
        <b className="font-medium text-foreground">ashiq@eth</b> ~ › {command}
      </p>
      <h1 className="mt-3 mb-3 font-display text-[clamp(32px,5vw,52px)] leading-none font-bold [letter-spacing:var(--disp-track)] [text-transform:var(--disp-case)]">
        {title}
      </h1>
      {children}
    </section>
  );
}
