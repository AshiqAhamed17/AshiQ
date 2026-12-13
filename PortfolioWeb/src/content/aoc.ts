/**
 * Advent of Code years. The calendar shows every day of the event: written
 * up (from content/aoc/<year>/day-NN.mdx), unlocked but not written yet, or
 * still locked.
 */
export interface AocYear {
  year: number;
  /** Days in the event. AoC 2025 moved to 12 days; check adventofcode.com for the year. */
  days: number;
  /** Solutions repo, "owner/name"; day posts point at files in it. Leave empty until it exists. */
  repo: string;
  branch: string;
  languages: string[];
  /** One line shown on the calendar page. */
  goal: string;
}

export const aocYears: AocYear[] = [
  {
    year: 2026,
    days: 12,
    repo: "AshiqAhamed17/aoc-2026",
    branch: "main",
    languages: ["Rust", "Lean 4"],
    goal: "Every day in Rust, then the core of the solution proved correct in Lean 4.",
  },
];

/** Puzzles unlock at midnight US Eastern (UTC−5), i.e. 05:00 UTC. */
export function unlockTime(year: number, day: number) {
  return Date.UTC(year, 11, day, 5);
}

/** Which days of the event have unlocked by `now` (1-based day numbers). */
export function unlockedDays(cfg: AocYear, now = Date.now()) {
  return Array.from({ length: cfg.days }, (_, i) => i + 1).filter((d) => now >= unlockTime(cfg.year, d));
}

export const getAocYear = (year: number) => aocYears.find((y) => y.year === year) ?? null;
