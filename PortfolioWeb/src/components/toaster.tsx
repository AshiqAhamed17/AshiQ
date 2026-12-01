"use client";

import { useEffect, useRef, useState } from "react";
import { useSkin } from "@/components/skin-picker";
import { EVENTS, on } from "@/lib/site-events";
import type { SkinId } from "@/lib/skins";

/** Each themed skin speaks in its own voice. */
const voice: Partial<Record<SkinId, (m: string) => string>> = {
  f1: (m) => `RADIO · Copy that. ${m}.`,
  jarvis: (m) => `JARVIS · ${m}, sir.`,
};

export default function Toaster() {
  const skin = useSkin();
  const [message, setMessage] = useState<string | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(
    () =>
      on<string>(EVENTS.toast, (m) => {
        setMessage(m);
        clearTimeout(timer.current);
        timer.current = setTimeout(() => setMessage(null), 1600);
      }),
    [],
  );

  const text = message ? (voice[skin]?.(message) ?? message) : "";

  return (
    <div
      role="status"
      aria-live="polite"
      className={`pointer-events-none fixed bottom-6 left-1/2 z-[70] -translate-x-1/2 bg-inv px-3.5 py-2 text-[12.5px] text-inv-foreground transition-opacity duration-200 md:bottom-[76px] ${
        message ? "opacity-100" : "opacity-0"
      }`}
    >
      {text}
    </div>
  );
}
