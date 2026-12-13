/**
 * Problem-solving profiles shown on /problems. Codeforces is fetched live
 * (src/lib/codeforces.ts); the rest are updated by hand. Add a `url` to a
 * platform once you want it linked.
 */
export const codeforces = {
  handle: "AshiqAhamed",
  url: "https://codeforces.com/profile/AshiqAhamed",
};

export const cses = {
  url: "https://cses.fi/problemset/list/",
  /** Update by hand: CSES has no public API. */
  solved: 0,
  note: "The standard DSA problem set, worked in order, in Rust.",
};

export const otherPlatforms: { name: string; stat: string; url?: string }[] = [
  { name: "LeetCode", stat: "rating 1,516", url: "https://leetcode.com/u/Ashiq17/" },
  { name: "CodeChef", stat: "2★", url: "https://www.codechef.com/users/ashiq_17" },
];
