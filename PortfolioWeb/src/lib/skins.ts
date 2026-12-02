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

/** Skin for a share-link slug: the public label ("redbull") or the id ("f1"). */
export const skinFromSlug = (slug: string): SkinId | null => SKINS.find((s) => s.label === slug || s.id === slug)?.id ?? null;

/** Path of the share link that opens the site in a skin, e.g. /s/redbull. */
export const shareLinkPath = (id: SkinId) => `/s/${SKINS.find((s) => s.id === id)?.label ?? id}`;

/**
 * Inlined into <head> so the right skin is applied before first paint (no
 * flash of the default). A share link (/s/redbull) or ?skin=redbull wins over
 * the saved choice and is remembered. Keep it tiny and dependency-free.
 */
export const skinBootScript = `(function(){try{var S=${JSON.stringify(
  SKINS.map((s) => [s.id, s.label]),
)},K=${JSON.stringify(SKIN_STORAGE_KEY)},p=location.pathname.split("/"),q=p[1]==="s"&&p[2]?p[2]:new URLSearchParams(location.search).get("skin"),k=null;for(var i=0;i<S.length;i++)if(S[i][0]===q||S[i][1]===q)k=S[i][0];if(k)localStorage.setItem(K,k);else k=localStorage.getItem(K);for(var j=0;j<S.length;j++)if(S[j][0]===k)document.documentElement.dataset.skin=k}catch(e){}})()`;
