/**
 * CTF / challenge series. A post in content/ctf/<slug>/ belongs to the series
 * with that slug; the series page shows solved/total from the posts present.
 * Add a series here before writing its first post.
 */
export interface Series {
  slug: string;
  title: string;
  /** Challenges in the series, for the solved/total progress bar. */
  total: number;
  url: string;
  description: string;
  tags: string[];
}

export const series: Series[] = [
  {
    slug: "damn-vulnerable-defi",
    title: "Damn Vulnerable DeFi",
    total: 18, // v4; update if you play a different version
    url: "https://www.damnvulnerabledefi.xyz/",
    description: "Offensive security on DeFi: flash loans, oracles, governance, proxies and more, solved with Foundry.",
    tags: ["security", "evm", "defi"],
  },
];

export const getSeries = (slug: string) => series.find((s) => s.slug === slug) ?? null;
