"use client";

import { useSyncExternalStore } from "react";
import { DEFAULT_SKIN, SKINS, SKIN_STORAGE_KEY, isSkin, type SkinId } from "@/lib/skins";

/** Fired on window whenever the skin changes, so skin-aware pieces can react. */
export const SKIN_EVENT = "skinchange";

export function setSkin(id: SkinId) {
  document.documentElement.dataset.skin = id;
  try {
    localStorage.setItem(SKIN_STORAGE_KEY, id);
  } catch {
    // private mode / blocked storage: the skin still applies for this visit
  }
  window.dispatchEvent(new CustomEvent<SkinId>(SKIN_EVENT, { detail: id }));
}

const subscribe = (onChange: () => void) => {
  window.addEventListener(SKIN_EVENT, onChange);
  return () => window.removeEventListener(SKIN_EVENT, onChange);
};

const readSkin = (): SkinId => {
  const current = document.documentElement.dataset.skin;
  return isSkin(current) ? current : DEFAULT_SKIN;
};

/** Current skin, kept in sync with picker clicks and the command palette. */
export function useSkin(): SkinId {
  return useSyncExternalStore(subscribe, readSkin, () => DEFAULT_SKIN);
}

export default function SkinPicker() {
  const skin = useSkin();

  return (
    <div role="group" aria-label="Theme" className="inline-flex border border-line">
      {SKINS.map((s, i) => (
        <button
          key={s.id}
          type="button"
          aria-pressed={skin === s.id}
          onClick={() => setSkin(s.id)}
          className={`px-2.5 py-1 text-xs text-mute hover:text-foreground aria-pressed:bg-inv aria-pressed:text-inv-foreground ${
            i > 0 ? "border-l border-line" : ""
          }`}
        >
          {s.label}
        </button>
      ))}
    </div>
  );
}
