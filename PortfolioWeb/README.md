# ashqq.vercel.app

Personal site of Ashiq Ahamed: CS student, blockchain & ZK engineer, backend in Rust.

A console-style portfolio where the numbers are live and the main visual is a working cryptographic object: a SHA-256 Merkle tree over my last 256 days of GitHub contributions. Click any day and the page builds its inclusion proof; press **verify** and your browser re-hashes the path and checks it against the root the server computed.

## What's on it

- **Home**: whoami, the Merkle proof explorer, projects as tabbed terminal panes (overview / trust model / flow), `findings.log` from my audit reports, experience, hackathons, open questions, contact.
- **`/work/[slug]`**: deep dives for QuietOdds, Parallax and ZK-AfterLife. Every claim is tagged proven / measured / tested / assumed and links the repo file it came from.
- **`/writeups`**: audit reports rendered live from their GitHub repos, plus CTF series (Damn Vulnerable DeFi, …) with solved/total progress.
- **`/writing`**, **`/aoc/2026`**, **`/log`**: essays, an Advent of Code calendar (Rust + Lean 4), and everything newest-first with an RSS feed.
- **Five skins**: dark (default), light, wolf, redbull and jarvis, each with its own marquee built from live data. Try `?skin=redbull`.
- **⌘K / `/`**: command palette for sections, projects, skins and links.

## How it works

| Piece | Where |
|---|---|
| Content (projects, experience, facts) | `src/site.config.ts` |
| Deep-dive content, with sources | `src/content/work.ts` |
| Writeup index (reports fetched from GitHub) | `src/lib/writeups.ts` |
| GitHub data: one GraphQL snapshot + all-time total, cached 1h | `src/lib/github.ts` |
| Everything computed (root, totals, streak, finding counts) | `src/lib/live-data.ts` |
| Merkle tree, proofs, verification (Web Crypto, same code on server and client) | `src/lib/merkle.ts` |
| Theme marquees from live data | `src/lib/marquee.ts` |
| Skins as token sets on `<html data-skin>` | `src/app/globals.css`, `src/lib/skins.ts` |

Without a `GITHUB_TOKEN` the site still renders: live numbers show as `—` and the tree says "github unavailable".

## Writing a post

Posts are MDX files in `content/`. Copy the template in the folder, drop the leading underscore, fill in the frontmatter, push.

| Section | File | URL |
|---|---|---|
| Essays & explainers | `content/writing/<slug>.mdx` | `/writing/<slug>` |
| CTF series | `content/ctf/<series>/<slug>.mdx` (series listed in `src/content/series.ts`) | `/writeups/ctf/<series>/<slug>` |
| Advent of Code | `content/aoc/<year>/day-NN.mdx` (year settings in `src/content/aoc.ts`) | `/aoc/<year>/<N>` |

- `draft: true` shows the post in `bun run dev` only; delete it to publish.
- Frontmatter is checked at build time: a missing title or a bad date fails the build with the file name.
- Code fences highlight Rust, Solidity, Lean 4 and Noir (as Rust). Posts can use `<Callout kind="proven">` and `<Spoiler>`.
- AoC day pages pull the Rust and Lean files from the solutions repo set in `src/content/aoc.ts`. Don't commit puzzle inputs.
- Everything shows up in `/log` and the RSS feed at `/feed.xml`.

Share the site in a theme with `/s/<theme>` (e.g. `/s/redbull`); the link preview uses that theme too.

## Run it

```bash
bun install
cp .env.example .env.local   # add a read-only GITHUB_TOKEN
bun run dev
```

```bash
bun test        # Merkle tree + marquee tests
bun run lint
bun run build
```

Stack: Next.js 16 (App Router, Turbopack), React 19, TypeScript, Tailwind CSS v4, self-hosted fonts, Bun.

Started from [buddhsen-tripathi/PortfolioWeb](https://github.com/buddhsen-tripathi/PortfolioWeb); rebuilt since.
