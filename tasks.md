# Portfolio Redesign — Tasks

Living checklist for the `PortfolioWeb/` rebuild.
Design: `docs/superpowers/specs/2026-12-01-portfolio-redesign-design.md`
Approved mockup: https://claude.ai/artifact/SCV9dpwp1dniU69kC4b8An (direction A, "Console")

Legend: `[ ]` todo · `[~]` in progress · `[x]` done · `[?]` needs Ashiq's decision

## 0. Decisions & setup
- [x] Gitignore `Ash/` and `Design/` at repo root
- [x] Direction: hybrid, console style (A)
- [x] Deep project pages written from repo content; Ashiq reviews every claim
- [x] Themes: 5 total (Dark default, Light, Wolf of Wall Street, Red Bull F1, JARVIS)
- [ ] Final sign-off on the design doc → write the build plan

## 1. Foundation  ✓ done 2026-12-01 (branch `redesign`)
- [x] Strip old look: pixel fonts (Doto, Geist Pixel, Press Start, Space Mono, Cera), 👋, haptics, click sounds, social hover cards, Porsche avatar, skills badge wall, floating pill nav
- [x] Remove unused routes: `/blogs`, `/newsletter`, `/research`, `/hackathons`; redirect `/projects` → `/#projects`, `/experience` → `/#experience`
- [x] Remove unused API routes and dependencies (40 packages)
- [x] New fonts: JetBrains Mono (chrome / data) + IBM Plex Sans (prose); skin display faces load on demand
- [x] Theme system: tokens per skin, dark by default regardless of OS, choice remembered per visitor, no flash on load
- [x] Rewrite `site.config.ts` content model (projects with tabs / trust model / flow / metrics, experience, hackathons, open questions, contact)
- [x] Also fixed: robots.txt pointed at another person's domain; site URL pointed at GitHub instead of the portfolio; ESLint config crashed on load
- [ ] Leftover lint errors (`any` types) in `src/lib/github.ts`, `src/app/writeups/[slug]/page.tsx`, `src/components/blog/mdx-components.tsx`; these files get rewritten in §2 and §5

## 2. Data-driven pieces (real data, never hard-coded)  ✓ done 2026-12-01
- [x] GitHub contributions → Merkle tree leaves (last 256 days), labelled `merkle(github contributions)`
- [x] Real SHA-256 tree (Web Crypto): server computes the root, the visitor's browser re-verifies proofs with the same code (`src/lib/merkle.ts`, tested)
- [x] Merkle root, contribution total and 60-day sparkline in the status bar, computed from the same data (labelled `contribs · 256d` so the window matches the tree)
- [x] Repo stars + last push for the main projects; public repo and follower counts (one GraphQL request, cached 1h)
- [x] Theme marquees built from the same live numbers + config facts (`src/lib/marquee.ts`, tested)
- [x] Finding counts (reports / high / medium) computed from `src/lib/writeups.ts`
- [x] Writeups list stays sourced live from GitHub (`src/lib/writeups.ts`)
- [x] Graceful fallback when `GITHUB_TOKEN` or the API is unavailable ("github unavailable", "—", never fake zeros); tested by building without the token
- [x] `?skin=redbull` style links open the site in a skin

## 3. Home page  ✓ done 2026-12-01
- [x] Top bar: wordmark, nav, theme picker, ⌘K button (shared by every page via the root layout)
- [x] Hero: typed `whoami` prompt, name, tagline, lede, minimal sub-line, CTAs, live IST clock
- [x] Merkle proof explorer: hover path, click → inclusion proof (sibling hashes), verify animation, keyboard support, commit bars + month ticks, idle pulses (built in §2)
- [x] Projects: QuietOdds, Parallax, ZK-AfterLife as tabbed panes (overview / trust-model or numbers / flow) with live stars + last push
- [x] Also built: ZK-ExplorX, TSender, ZK-mixer
- [x] findings.log derived from `writeups.ts`, with severity filter
- [x] Experience (Bipolar Factory, Hooman Digital, education) + hackathons table
- [x] Private witness (open questions)
- [x] Contact (subtle availability line)
- [x] Status bar footer (fixed on desktop, static on mobile) (built in §2)
- [x] Command palette (⌘K, `/`): sections, projects, themes, copy email, resume/socials, "prove latest day"
- [x] Skin-voiced toasts; skip-to-content link
- [x] Checked at desktop and true 390px phone width (no sideways scroll)
- [x] "deep dive →" links on project panes (§4)

## 4. Deep pages `/work/[slug]`  ✓ done 2026-12-02
- [x] Pull content from repos: QuietOdds (`docs/threat-model.md`, `lean/`), Parallax (`benchmarks/latency-report.md`), ZK-AfterLife (`context.md`, `newplan.md`, `Issues.md`)
- [x] Build QuietOdds, Parallax, ZK-AfterLife pages (problem · how it works · design · trust model/numbers · proven/measured/tested/assumed · honest status · sources)
- [x] Every claim links its source file; all 30 links verified via the GitHub API
- [x] "deep dive →" links on project panes, palette entries, sitemap
- [x] Corrected stale/overstated home-page claims found during research (see commit a66e316)
- [x] Ashiq approved the repo-backed claims (2026-12-02)

## 5. Writeups  ✓ done 2026-12-02
- [x] Restyle `/writeups` (audit + CTF log, counts computed from entries) and `/writeups/[slug]` (metadata header, report body, newer/older nav)
- [x] Code highlighting from skin tokens; typed markdown components; lint fully clean (0 errors, 0 warnings)
- [x] Removed unused Layout/Badge/MDX components and their deps
- [ ] Ashiq: TSwap report lists two PuppyRaffle low findings (copy-paste in the source repo)

## Also done 2026-12-02
- [x] QuietOdds and Parallax screenshots on their project panes (Parallax bars moved to `./numbers`)
- [x] Status bar: all-time contributions (`contribs · all time`) and LinkedIn followers (~3k, manual) instead of the 256-day total and CodeHawks rank

## 6. Themes  ✓ done 2026-12-02
- [x] Dark (default regardless of OS)
- [x] Light
- [x] Wolf of Wall Street: money green + gold, Bodoni italic headlines, stock-ticker marquee
- [x] Red Bull F1 (full fan mode): livery colours, carbon texture, slanted Titillium italics, #1 watermark + livery sash, RED BULL RACING fan tag, start-lights intro, rev lights that fill with scroll (limiter flash), DRS light that opens on fast scroll, timing tower in the hero (lap = all-time contributions), SECTOR/GRID/PIT WALL/CHEQUERED FLAG labels, chequered borders, purple racing line + chequered flag on the Merkle root, tyre-compound dots, race-control marquee with Max lines, team-radio toasts
- [x] JARVIS (Avengers): cyan HUD, corner brackets, scanlines, glow, boot-log intro, arc-reactor rings around the Merkle root, diagnostics marquee, "sir" toasts
- [x] Each themed skin's marquee built from live data (see §2)
- [x] Intros only on a visitor's pick (not on restore) and skipped with reduced motion
- [x] Ashiq checked both intros on the live site (2026-12-02): working

## 7. Polish & ship  ✓ live 2026-12-02 at https://ashqq.vercel.app
- [x] Fix intermittent "Module not found … next/font/google" build error: fonts self-hosted with next/font/local (2026-12-02)
- [x] Mobile pass (single column, status bar static, Merkle scales down; checked redbull + jarvis at 390px)
- [x] Contrast: every text token passes WCAG AA (4.5:1) on every surface in all five skins
- [x] Keyboard: focus ring, skip link, palette, tabs and Merkle explorer all keyboard-operable
- [x] SEO: metadata, JSON-LD, sitemap, robots; generated OG image from live data; AA favicon + apple icon; manifest
- [x] Lighthouse (production build): home 95 / 100 / 100 / 100, deep page 96 / 100 / 100 / 100
- [x] `next build` + lint (0/0) + tests (11/11)
- [x] README rewritten for this site
- [x] Vercel preview builds on every push to `redesign`
- [x] Vercel `GITHUB_TOKEN` (Production + Preview) was failing, so deployments showed "github unavailable"; updated in place with the token Ashiq provided, preview verified live
- [x] `redesign` fast-forwarded into `main` and deployed to production; smoke-tested all routes, live data confirmed
- [ ] Rotate the GitHub token pasted in chat on 2026-12-02 (it's now in Vercel and .env.local): create a fresh read-only token, then `vercel env update GITHUB_TOKEN --environment production` and update .env.local
- [ ] Update `linkedinFollowers` in site.config.ts when it changes

## 8. Share links + content system  ✓ live 2026-12-02
- [x] `/s/<theme>` share links (no flash, remembered), themed link-preview card per skin, ⌘K "copy link in this theme"; canonical stays `/`
- [x] MDX content in `content/` with validated frontmatter, templates (`_template.mdx`), drafts visible in dev only (tests: 21/21)
- [x] `/writing` (+ posts), hidden from the nav until the first post
- [x] CTF series: `/writeups/ctf/<series>` with solved/total progress (Damn Vulnerable DeFi, 18) and series cards on `/writeups`
- [x] Advent of Code: `/aoc/2026` calendar (real unlock times, stars, Rust runtime, Lean status) and day pages with notes + rust/lean code tabs pulled from the solutions repo
- [x] `/log` (everything newest first, tag/kind filters), `/feed.xml` RSS, sitemap entries, nav + palette entries
- [x] Shiki highlighting from skin tokens (Rust, Solidity, Lean 4; Noir/Circom as Rust); `<Callout>`, `<Spoiler>`
- [ ] Ashiq: set `repo` in `src/content/aoc.ts` once the AoC 2026 solutions repo exists; confirm 2026 has 12 days
- [ ] Ashiq: confirm Damn Vulnerable DeFi version/challenge count (set to 18 for v4)
- [x] Merged to `main` and deployed; all new routes smoke-tested on https://ashqq.vercel.app
