/**
 * Site skins (themes). Dark is the default for every visitor regardless of
 * their OS theme; a chosen skin is remembered in localStorage.
 *
 * Colours and fonts per skin live in `src/app/globals.css` under
 * `[data-skin="…"]`. Skin-specific extras (marquees, intros) key off the same id.
 */
export const SKINS = [
  { id: "dark", label: "dark" },
  { id: "light", label: "light" },
  { id: "wolf", label: "wolf" },
  { id: "f1", label: "redbull" },
  { id: "jarvis", label: "jarvis" },
] as const;

export type SkinId = (typeof SKINS)[number]["id"];

export const DEFAULT_SKIN: SkinId = "dark";
export const SKIN_STORAGE_KEY = "ashiq-skin";

export const isSkin = (v: unknown): v is SkinId =>
  typeof v === "string" && SKINS.some((s) => s.id === v);

/**
 * Inlined into <head> so the saved skin is applied before first paint
 * (no flash of the default skin). Keep it tiny and dependency-free.
 */
export const skinBootScript = `(function(){try{var k=localStorage.getItem(${JSON.stringify(
  SKIN_STORAGE_KEY,
)});if(${JSON.stringify(SKINS.map((s) => s.id))}.indexOf(k)>-1)document.documentElement.dataset.skin=k}catch(e){}})()`;
