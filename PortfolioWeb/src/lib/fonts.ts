import { Bodoni_Moda, IBM_Plex_Sans, JetBrains_Mono, Rajdhani, Titillium_Web } from "next/font/google";

/** Chrome, labels, data. */
export const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
  variable: "--font-jetbrains",
  display: "swap",
});

/** Prose. */
export const plex = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-plex",
  display: "swap",
});

// Display faces for the themed skins. Not preloaded: the browser only fetches
// them once a visitor switches to the skin that uses them.

/** wolf */
export const bodoni = Bodoni_Moda({
  subsets: ["latin"],
  weight: ["600", "800"],
  style: ["normal", "italic"],
  variable: "--font-bodoni",
  display: "swap",
  preload: false,
});

/** f1 */
export const titillium = Titillium_Web({
  subsets: ["latin"],
  weight: ["600", "700", "900"],
  style: ["normal", "italic"],
  variable: "--font-titillium",
  display: "swap",
  preload: false,
});

/** jarvis */
export const rajdhani = Rajdhani({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-rajdhani",
  display: "swap",
  preload: false,
});

export const fontVariables = [jetbrains, plex, bodoni, titillium, rajdhani]
  .map((f) => f.variable)
  .join(" ");
