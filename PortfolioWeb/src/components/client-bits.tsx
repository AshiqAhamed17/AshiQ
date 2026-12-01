"use client";

import { useEffect, useState } from "react";
import { EVENTS, copyText, emit } from "@/lib/site-events";

/** Button that copies text (an email address) and confirms with a toast. */
export function CopyButton({ text, children, className }: { text: string; children: React.ReactNode; className?: string }) {
  return (
    <button type="button" onClick={() => copyText(text)} className={className}>
      {children}
    </button>
  );
}

/** Opens the command palette. */
export function PaletteButton() {
  return (
    <button
      type="button"
      onClick={() => emit(EVENTS.palette)}
      className="border border-line px-2 py-0.5 text-xs text-mute hover:border-mute hover:text-foreground"
      aria-label="Open command palette"
    >
      ⌘K
    </button>
  );
}

/** Live local time in a fixed zone, e.g. "IST 22:41". Empty until mounted to avoid a hydration mismatch. */
export function Clock({ timeZone, label }: { timeZone: string; label: string }) {
  const [time, setTime] = useState("--:--");

  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", { timeZone, hour: "2-digit", minute: "2-digit" });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = setInterval(tick, 30_000);
    return () => clearInterval(id);
  }, [timeZone]);

  return (
    <span suppressHydrationWarning>
      {label} {time}
    </span>
  );
}

/** Types a word out once, like a shell command, with a blinking caret. */
export function TypedCommand({ text }: { text: string }) {
  const [shown, setShown] = useState(text); // full text on the server and for reduced motion

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timers: ReturnType<typeof setTimeout>[] = [setTimeout(() => setShown(""), 0)];
    [...text].forEach((_, i) => timers.push(setTimeout(() => setShown(text.slice(0, i + 1)), 350 + i * 85)));
    return () => timers.forEach(clearTimeout);
  }, [text]);

  return (
    <>
      <span>{shown}</span>
      <span aria-hidden="true" className="caret ml-0.5 inline-block h-[1.05em] w-[0.6em] translate-y-[2px] bg-foreground" />
    </>
  );
}
