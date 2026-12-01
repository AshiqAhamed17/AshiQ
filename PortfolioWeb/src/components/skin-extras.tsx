"use client";

import { useCallback, useEffect, useState } from "react";
import { SKIN_EVENT, useSkin } from "@/components/skin-picker";
import type { SkinId } from "@/lib/skins";

export interface SkinExtrasData {
  root: string;
  throughput: string;
  threatModels: number;
  name: string;
}

const LIGHT_MS = 420;
const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** F1: five red lights one by one, then lights out. */
function StartLights({ onDone }: { onDone: () => void }) {
  const [lit, setLit] = useState(0);
  const [out, setOut] = useState(false);

  useEffect(() => {
    const timers = [1, 2, 3, 4, 5].map((n) => setTimeout(() => setLit(n), 250 + (n - 1) * LIGHT_MS));
    timers.push(setTimeout(() => setOut(true), 250 + 5 * LIGHT_MS + 500));
    timers.push(setTimeout(onDone, 250 + 5 * LIGHT_MS + 1500));
    return () => timers.forEach(clearTimeout);
  }, [onDone]);

  return (
    <div className="pointer-events-none fixed inset-0 z-[80] grid place-items-center bg-[rgb(5_10_25/0.82)]" aria-hidden="true">
      <div>
        <div className="flex gap-3.5 border-2 border-[#222] bg-[#05070c] px-[22px] py-[18px]">
          {[1, 2, 3, 4, 5].map((n) => (
            <i
              key={n}
              className={`h-11 w-11 rounded-full ${!out && lit >= n ? "bg-[#ff1a1a] shadow-[0_0_22px_#ff1a1a]" : "bg-[#1a1a1a] shadow-[inset_0_0_0_3px_#000]"}`}
            />
          ))}
        </div>
        <p className="mt-3.5 min-h-[1.4em] text-center font-[family-name:var(--font-titillium)] text-xl font-black tracking-[0.1em] text-white italic">
          {out ? "IT'S LIGHTS OUT AND AWAY WE GO" : ""}
        </p>
      </div>
    </div>
  );
}

/** JARVIS: a short boot log that checks the live Merkle root. */
function BootLog({ data, onDone }: { data: SkinExtrasData; onDone: () => void }) {
  const [shown, setShown] = useState(0);
  const lines = [
    "initialising HUD…",
    `loading threat models … ${data.threatModels}`,
    `verifying merkle root 0x${data.root.slice(0, 8)} … ok`,
    `parallax telemetry … ${data.throughput}`,
    `Good evening. Subject: ${data.name}.`,
  ];

  useEffect(() => {
    const timers = lines.map((_, i) => setTimeout(() => setShown(i + 1), 120 + i * 260));
    timers.push(setTimeout(onDone, 120 + lines.length * 260 + 700));
    return () => timers.forEach(clearTimeout);
    // lines is derived from data; re-running on every render would restart the log
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [onDone]);

  return (
    <div className="pointer-events-none fixed inset-0 z-[80] grid place-items-center bg-[rgb(2_7_13/0.9)] font-mono text-[13px] leading-[1.9] font-semibold text-[#4fd8ff]" aria-hidden="true">
      <div className="min-w-[min(420px,90vw)] border border-[#0f3346] bg-[#031019] px-[22px] py-[18px]">
        <b className="mb-2 block font-[family-name:var(--font-rajdhani)] text-[22px] font-bold tracking-[0.3em]">J.A.R.V.I.S.</b>
        {lines.slice(0, shown).map((l) => (
          <div key={l}>› {l}</div>
        ))}
      </div>
    </div>
  );
}

/** F1: steering-wheel rev lights that fill as you scroll and flash at the limiter. */
function RevLights() {
  const [lit, setLit] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      setLit(Math.round((window.scrollY / max) * 15));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const color = (i: number) => (i < 5 ? "#3ddc84" : i < 10 ? "#ff2d55" : "#4d7cff");
  return (
    <div className="fixed inset-x-0 top-0 z-[45] flex justify-center gap-[5px] border-b border-[#1e2c5c] bg-[#050a1a] py-[5px]" aria-hidden="true">
      {Array.from({ length: 15 }, (_, i) => (
        <i
          key={i}
          className={`h-1.5 w-3.5 rounded-[3px] transition-colors duration-75 ${lit >= 15 && i < lit ? "rev-limit" : ""}`}
          style={i < lit ? { background: color(i), boxShadow: `0 0 8px ${color(i)}` } : { background: "#1a2244" }}
        />
      ))}
    </div>
  );
}

/**
 * Skin behaviours that need JavaScript. Intros only play when the visitor
 * switches skin, not when a saved skin is restored on page load.
 */
export default function SkinExtras({ data }: { data: SkinExtrasData }) {
  const skin = useSkin();
  const [intro, setIntro] = useState<SkinId | null>(null);

  // SKIN_EVENT only fires when the visitor picks a skin (picker or palette),
  // never for the skin restored on load.
  useEffect(() => {
    const onPick = (e: Event) => {
      const picked = (e as CustomEvent<SkinId>).detail;
      if ((picked === "f1" || picked === "jarvis") && !reducedMotion()) setIntro(picked);
    };
    window.addEventListener(SKIN_EVENT, onPick);
    return () => window.removeEventListener(SKIN_EVENT, onPick);
  }, []);

  const done = useCallback(() => setIntro(null), []);

  return (
    <>
      {skin === "f1" && <RevLights />}
      {intro === "f1" && <StartLights onDone={done} />}
      {intro === "jarvis" && <BootLog data={data} onDone={done} />}
    </>
  );
}
