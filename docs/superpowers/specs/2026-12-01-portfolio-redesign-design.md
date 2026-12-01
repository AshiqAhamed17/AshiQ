# Portfolio Redesign — Design

Date: 2026-12-01 · Owner: Ashiq Ahamed · Codebase: `PortfolioWeb/` (Next.js 16, React 19, Tailwind 4, motion)

## 1. Intent

The site is Ashiq's main hiring asset. He wants a high-paying role in web3 —
EVM, Ethereum, ZK, privacy engineering. Readers are engineers and hiring
managers at teams like Aztec, Succinct, Renegade, Paradigm, Uniswap, Chainlink,
and secondarily trading firms (Jane Street, HRT, etc.).

Within ~60 seconds a reader should conclude: **this is a serious engineer, top
1%, worth hiring — not just another CS grad.**

The current site reads as playful and template-like ("cringe"): pixel fonts,
👋 wave emoji, haptics/click sounds, hover social cards, Porsche avatar, a
skills-badge wall, placeholder TODO content. All of it is replaced.

## 2. Goals / Non-goals / Anti-goals

Goals
- Distinctive, mature, "built by an engineer" look, inspired by hancore.dev
  (terminal framing, monospace data, live stats, one generative signature piece).
- Immediately obvious where to look and what to do (no learning curve).
- Real, checkable numbers and engineering decisions over adjectives.
- Web3 first (privacy / ZK / EVM), systems second (Rust + performance as proof
  of engineering depth).
- Works well on mobile.

Non-goals
- Blog, newsletter, research page, light theme.
- A CMS. Content stays in `src/site.config.ts` (+ `src/lib/writeups.ts`).

Anti-goals (failure even if it "works")
- Recruiter lands and doesn't know where to look (hancore's drag-the-wheel problem).
- Overclaiming: "expert", "protocol engineer", skill percentages, generic web3
  influencer aesthetics, motivational slogans, badge walls.
- Gimmicks that read as playful rather than precise.

## 3. Identity & copy rules

- Name: **Ashiq Ahamed**. Tagline (approved, unchanged):
  `CS Student · Blockchain & ZK Engineer · Backend (Rust)`.
- One-line thesis (from README v2): *I build privacy protocols on Ethereum —
  what's hidden, what's public, and what's actually proven.* Secondary kicker:
  `// private by default, verifiable by anyone`.
- Lean 4 / formal verification / proof-system internals are framed as
  **active learning**, never expertise (per `Ash/info.md` §2, §7).
- Job signal is **subtle**: a contact section ("currently interested in protocol,
  ZK and EVM engineering roles" style line + email/resume). No "open to work"
  badge in the status bar.
- Source of truth for facts: `Ash/Ashiq-Resume copy.pdf`, `Ash/info.md`,
  `Ash/readme-drafts/v2/README.md`. Do not invent numbers.

## 4. Approaches considered

| Approach | Trade-off | Decision |
|---|---|---|
| Full console app (hancore clone: single screen, project rail, keyboard nav) | Most striking; learning curve, weak on mobile/SEO | Rejected — violates "don't know where to look" |
| Clean spec-sheet (editorial, protocol-paper feel) | Very readable; least memorable | Rejected — not distinctive enough |
| **Hybrid**: hancore's visual language on a normal scrolling page with an obvious order | Impressive first impression, zero learning curve, mobile-friendly | **Chosen by Ashiq** |

## 5. Visual system

- **Theme:** dark only. Remove `next-themes` toggle. Near-black background
  (~`#0b0b0a`), warm off-white foreground (~`#e8e4da`), muted grey for secondary,
  hairline borders (~8–12% white). Subtle dot-grid background like the README hero.
- **Semantic colour code** (site-wide, the "trust model" language from README v2):
  - violet = hidden · blue = public · amber = trusted · green = proven/measured.
  Used only for those meanings (trust-model rows, severity/metric accents), plus
  one neutral accent for links/focus. Never decorative.
- **Type:** monospace (e.g. JetBrains Mono / IBM Plex Mono / Geist Mono) for
  labels, data, terminal lines, nav; a clean sans (e.g. Geist Sans / Inter) for
  prose paragraphs. Remove Doto, Geist Pixel, Press Start 2P, Space Mono, Cera.
  Final font picks are the builder's call within this brief.
- **Terminal framing:** section headers render as prompts / panes, e.g.
  `ashiq@eth ~ › whoami`, `› fetch QuietOdds`, `findings.log`. Aligned
  key/value tables for stats (hancore's `stars 229` style).
- **Motion:** restrained. Typing-in of the hero line, fade/reveal on scroll,
  hover states. Respect `prefers-reduced-motion`. No haptics, no sounds, no
  smooth-scroll hijack (remove Lenis unless it's trivially unobtrusive — builder's call).
- **Signature piece — Merkle tree of contributions:** in the hero (right side on
  desktop, below the intro on mobile), an SVG/canvas drawing of a binary Merkle
  tree whose leaves are Ashiq's GitHub contribution days (last ~year; leaf
  intensity = contribution count), hashed up to a single root. Hover/tap a leaf
  → highlight its Merkle path to the root and show `date · n commits · leaf
  hash (short)`. Root label shows total contributions. Hashing can be a cheap
  deterministic hash (display only, not cryptographic). Falls back gracefully
  when GitHub data is unavailable (render tree from a placeholder deterministic
  seed, no numbers). Replaces the old contribution grid.
- **Status bar:** fixed at bottom on desktop (static footer block on mobile),
  hancore-style: `ASHIQ AHAMED │ ETHGLOBAL 3 │ WRITEUPS 20+ │ CODEHAWKS #444 │
  CONTRIBS <live> │ REPOS <live>` with small mono labels over values. No
  visitor counter gimmicks unless it's real (the existing `/api/visitors` may be
  reused or dropped — builder's call).
- **Top bar:** `ashiq.dev`-style wordmark left (use the actual domain
  `ashqq.vercel.app` or just `ashiq` — builder's call), right: `work · writeups ·
  github · x · linkedin · resume`. Replaces the floating pill nav.

## 6. Information architecture

Routes kept / added
- `/` — the whole story in one scroll.
- `/work/[slug]` — deep page per main project (new).
- `/writeups` and `/writeups/[slug]` — keep existing data + live GitHub fetch
  (`src/lib/writeups.ts`), restyle to the new system.
- `not-found` — restyle (`› cd /nowhere: no such file or directory`).
- `sitemap.xml`, `feed.xml` (drop feed.xml if no blog), JSON-LD, metadata — keep/update.

Routes removed: `/blogs/**`, `/newsletter`, `/research`, `/hackathons`,
`/experience`, `/projects` (redirect `/projects` → `/#work` and `/experience` →
`/#experience` so old links don't 404). Remove now-unused API routes
(`subscribe`, `socials`, `views*`, `location`) and their deps if nothing else
uses them.

### Home page order

1. **Hero** — prompt line `ashiq@eth ~ › whoami`, name, tagline, thesis line,
   2–3 sentence intro, CTAs: `view work ↓`, `resume`, `email` (copy). Merkle
   tree art beside it. No photo.
2. **Selected work** (`#work`) — the three main projects as large "fetch" panes,
   in this order: **QuietOdds → Parallax → ZK-AfterLife**. Each pane:
   - `› fetch <name>` header, one-line hook, context line (e.g. "ETHGlobal Mumbai 2026")
   - Trust-model table for privacy projects: `hidden / public / trusted / proven`
     rows in their colours (Parallax instead shows measured rows: throughput
     70K→194K ev/s, p99 84ms→3.1ms, +175%, 10,000 differential cases).
   - Tech line (plain text, not badges), links: `repo · live · deep dive →`.
   - Screenshot where available (`public/project-imgs/*`), styled like a
     terminal `ls shots/` frame.
3. **Also built** — compact list: **ZK-ExplorX, TSender, ZK-mixer, Obscura
   Protocol** (one line each + links). Order as listed (Ashiq's ranking; Obscura
   placement is the builder's call within this list).
4. **Security** (`findings.log`) — log-style list of top findings from
   `writeups.ts` (severity tag, project, one-line finding), stats line
   `20+ writeups · Code4rena · Sherlock · Cantina · CodeHawks First Flight #444`,
   link to `/writeups`. Next-up line: ZK circuit security (learning).
5. **Experience** (`#experience`) — two roles only, from the resume:
   - Bipolar Factory — Full Stack Engineer Intern, Jul 2026–present, Bangalore.
     Real-time video management system (Rust, Go, React, TS, Node, WebRTC);
     BoloApp speech-to-speech translation contribution; GCP security/IRM reviews.
     **Do not mention DistLLM anywhere** (company project).
   - Hooman Digital — Blockchain Developer Intern, Jun–Dec 2025, Remote.
     Solidity DeFi (staking, swaps) with Foundry unit + fuzz tests; audited 10+
     private codebases; ZK research with Noir/Aztec.
   - **Remove RampeX** (not on resume).
   - Education line: Sri Eshwar College of Engineering, B.E. CS, 2023–2027.
6. **Hackathons** (compact table):
   - ETHGlobal New Delhi 2025 — ZK-AfterLife
   - ETHGlobal Mumbai 2026 — QuietOdds
   - ETHMumbai 2026 — attended (no project)
   - ETHGlobal ETHOnline 2026 — Obscura Protocol
   - Plus: Atrium Academy UIH-9 student; 2nd place 24h CP hackathon.
7. **Currently exploring** — the README's "private witness" open questions
   (leakage in small shielded pools, MEV pricing at the hook, verified circuits
   in Lean, ZK audit checklist, proof-system internals), explicitly framed as
   questions being worked on, not claims.
8. **Contact** — subtle availability line, email (copy), resume, GitHub, X,
   LinkedIn. Small secondary line: LeetCode 1,516 · CodeChef 2★ · Codeforces —
   not a headline stat.

### `/work/[slug]` deep pages (QuietOdds, Parallax, ZK-AfterLife)

Problem → how it works (short architecture walk-through, optionally a simple
SVG flow diagram) → trust model / measurements → what's proven vs tested vs
assumed → honest status → links. Content drawn from README v2, `info.md`,
resume, **and the project repos themselves** (QuietOdds `docs/threat-model.md`
+ `lean/`, Parallax `benchmarks/latency-report.md`, ZK-AfterLife `context.md`).
Every claim taken from a repo is listed for Ashiq to review before it ships
(decided 2026-12-01). Secondary projects link straight to GitHub (no deep page).

Status-bar contributions = past 12 months, the same number as the Merkle root,
labelled `contribs · 12 mo` (builder's call, to avoid two different totals).

## 7. Content model

Rewrite `src/site.config.ts` to the new shape: identity, links, projects
(with `slug`, `tier: "main" | "also"`, `hook`, `context`, `trustModel?` rows,
`metrics?` rows, `tech`, `links`, `preview?`, `detail` sections), experience,
hackathons, exploring, contact. Drop `skills`, `stats`, `research`, `intros`.

## 8. Constraints

- Keep the existing stack (Next 16 app router, Tailwind 4, `motion`). Prefer
  removing deps over adding; new deps only if clearly justified (e.g. a mono font).
- GitHub data via existing `src/lib/github.ts` (needs `GITHUB_TOKEN`; must
  degrade gracefully without it).
- Must build (`next build`) and lint clean; Lighthouse-respectable; no layout
  shift from the Merkle art.
- Mobile: single column, status bar becomes a static block, Merkle tree scales
  down below the hero text.
- `Ash/` and `Design/` are gitignored at repo root (done).

## 9. Left to the builder

Exact fonts and hex values within §5; animation details; Merkle tree rendering
technique (SVG vs canvas) and leaf→tree layout; whether to keep the visitor
counter; component structure; wordmark text; Obscura's position within "also
built"; OG image refresh (nice-to-have).

## 10. Decisions after the first draft (approved 2026-12-01)

Approved mockup: https://claude.ai/artifact/SCV9dpwp1dniU69kC4b8An. Where it
differs from §5–§7 above, the mockup and this section win.

- "Selected work" is renamed **Projects**. Each main project is a tabbed pane:
  `overview` / `trust-model` (Parallax: `numbers`) / `flow`.
- Hero sub-line: `CS '27 · Full-stack engineering intern at Bipolar Factory ·
  Before that, blockchain developer intern at Hooman Digital.`
- Merkle piece is labelled `merkle(github contributions)` and is a full proof
  explorer: hover path, click → inclusion proof (sibling hashes), verify
  animation, commit bars and month ticks, idle pulses, keyboard support.
- **Data-driven everywhere**: tree, root, 12-month total, sparkline and every
  theme marquee are computed from live GitHub data, never hard-coded.
- Status bar footer kept as in the mockup. Command palette (⌘K, `/`) added.
- **Five themes** (replaces "dark only" in §5). Dark is the default regardless of
  OS; the visitor's choice is remembered.
  1. Dark 2. Light 3. Wolf of Wall Street 4. Red Bull F1 (explicit Red Bull /
  Max fan mode) 5. JARVIS. Details per theme in `tasks.md` §6.
- Build checklist lives in `tasks.md` at the repo root.
