import localFont from "next/font/local";

/*
 * Self-hosted (latin subset, woff2) instead of next/font/google: Google
 * sometimes serves font URLs with extra query params that Turbopack's
 * google-font loader can't parse ("queries have exactly one entry"), which
 * broke builds intermittently. Local files also mean builds need no network.
 * Variable fonts cover their whole weight range in one file.
 */

/** Chrome, labels, data. */
export const jetbrains = localFont({
  src: [{ path: "../fonts/jetbrains-mono-var.woff2", weight: "300 700", style: "normal" }],
  variable: "--font-jetbrains",
  display: "swap",
  fallback: ["ui-monospace", "Menlo", "monospace"],
});

/** Prose. */
export const plex = localFont({
  src: [{ path: "../fonts/ibm-plex-sans-var.woff2", weight: "400 500", style: "normal" }],
  variable: "--font-plex",
  display: "swap",
  fallback: ["ui-sans-serif", "system-ui", "sans-serif"],
});

// Display faces for the themed skins. Not preloaded: the browser only fetches
// them once a visitor switches to the skin that uses them.

/** wolf */
export const bodoni = localFont({
  src: [
    { path: "../fonts/bodoni-moda-var.woff2", weight: "400 900", style: "normal" },
    { path: "../fonts/bodoni-moda-italic-var.woff2", weight: "400 900", style: "italic" },
  ],
  variable: "--font-bodoni",
  display: "swap",
  preload: false,
  fallback: ["Didot", "Georgia", "serif"],
});

/** f1 (Titillium has no italic; the browser slants it) */
export const titillium = localFont({
  src: [
    { path: "../fonts/titillium-web-600.woff2", weight: "600", style: "normal" },
    { path: "../fonts/titillium-web-700.woff2", weight: "700", style: "normal" },
    { path: "../fonts/titillium-web-900.woff2", weight: "900", style: "normal" },
  ],
  variable: "--font-titillium",
  display: "swap",
  preload: false,
  fallback: ["system-ui", "sans-serif"],
});

/** jarvis */
export const rajdhani = localFont({
  src: [
    { path: "../fonts/rajdhani-500.woff2", weight: "500", style: "normal" },
    { path: "../fonts/rajdhani-600.woff2", weight: "600", style: "normal" },
    { path: "../fonts/rajdhani-700.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-rajdhani",
  display: "swap",
  preload: false,
  fallback: ["system-ui", "sans-serif"],
});

export const fontVariables = [jetbrains, plex, bodoni, titillium, rajdhani].map((f) => f.variable).join(" ");
