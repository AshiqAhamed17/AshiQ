/**
 * ────────────────────────────────────────────────────────────────────────────
 *  SITE CONFIG — single source of truth for content
 * ────────────────────────────────────────────────────────────────────────────
 *  Every identity string, link, project, role and hackathon on the site is
 *  read from here. Live numbers (GitHub contributions, Merkle root, stars) are
 *  NOT stored here — they are fetched at request time (see `src/lib/github.ts`).
 *
 *  Facts must match the resume (`public/Resume0.pdf`). Things still being
 *  learned (Lean 4, proof-system internals) are framed as learning, not skill.
 * ────────────────────────────────────────────────────────────────────────────
 */

/** The trust-model vocabulary used across the site, each with its own colour. */
export type TrustKind = "hidden" | "public" | "trusted" | "proven";

export interface TrustRow {
  kind: TrustKind;
  /** Optional label override, e.g. "throughput" instead of "proven". */
  label?: string;
  text: string;
}

export interface FlowStep {
  /** Omit for a neutral pipeline stage (e.g. Parallax). */
  kind?: TrustKind;
  /** Small caption above the step; defaults to `kind`. */
  label?: string;
  text: string;
}

/** A before/after comparison drawn to scale (widths are % of the longer bar). */
export interface BarPair {
  label: string;
  before: { value: string; width: number };
  after: { value: string; width: number };
}

export interface ProjectLink {
  label: string;
  href: string;
}

/** Tyre compound, shown only in the Red Bull skin: soft = live, medium = rebuilding, hard = shipped and stable. */
export type Tyre = "soft" | "medium" | "hard";

export interface MainProject {
  slug: string;
  title: string;
  /** Short code used by the F1 timing tower and marquees. */
  code: string;
  repo: string; // "owner/name"
  context: string;
  badge: { label: string; live?: boolean; tyre: Tyre };
  hook: string;
  why: string;
  tech: string[];
  links: ProjectLink[];
  /** Screenshot in /public with its pixel size (for layout without shift). */
  preview?: { src: string; width: number; height: number };
  /**
   * Headline facts quoted by the status bar, F1 timing tower and theme
   * marquees. Claims from the repo, not live data; keep them in sync with it.
   */
  facts: { key: string; value: string }[];
  /** Second tab. `trust` → "trust-model", `numbers` → "numbers". */
  detail:
    | { tab: "trust-model"; rows: TrustRow[]; note?: string }
    | { tab: "numbers"; rows: TrustRow[] };
  bars?: BarPair[];
  flow: FlowStep[];
}

export interface SecondaryProject {
  title: string;
  blurb: string;
  href: string;
}

const GH = "https://github.com/AshiqAhamed17";

/** Leaves in the contributions Merkle tree. Must be a power of two (depth 8). */
export const MERKLE_DAYS = 256;

export const siteConfig = {
  // ── Identity ──────────────────────────────────────────────────────────────
  identity: {
    name: "Ashiq Ahamed",
    handle: "ashiq@eth",
    initials: "AQ",
    title: "Blockchain & ZK Engineer",
    tagline: "CS Student · Blockchain & ZK Engineer · Backend (Rust)",
    lede: [
      { text: "I write " },
      { text: "zero-knowledge circuits", strong: true },
      { text: ", the " },
      { text: "contracts that verify them", strong: true },
      { text: ", and the " },
      { text: "Rust", strong: true },
      {
        text: " that runs beside them. I care about the parts people skip: what still leaks, who you have to trust, and whether a claim is proven or only tested.",
      },
    ],
    sub: "CS '27 · Full-stack engineering intern at Bipolar Factory · Before that, blockchain developer intern at Hooman Digital.",
    timezone: "Asia/Kolkata",
    timezoneLabel: "IST",
  },

  // ── Contact & links ───────────────────────────────────────────────────────
  contact: {
    email: "aashiq121205@gmail.com",
    siteUrl: "https://www.ashq.xyz",
    resumeUrl: "/Resume0.pdf",
    availability:
      "I'm most interested in protocol, ZK and EVM engineering. If your team is building privacy infrastructure, I'd like to hear what you're working on.",
  },

  github: {
    username: "AshiqAhamed17",
    url: GH,
  },

  /**
   * LinkedIn has no public API for follower counts; update by hand.
   * Shown in the status bar.
   */
  linkedinFollowers: "~3k",

  socials: [
    { label: "github", url: GH },
    { label: "x", url: "https://x.com/AshiqAhamed_" },
    { label: "linkedin", url: "https://www.linkedin.com/in/ashiq-n17/" },
  ],

  /** Shown small in the contact section, never as a headline stat. */
  competitive: "leetcode 1,516 · codechef 2★ · codeforces 1,068",

  // ── SEO ───────────────────────────────────────────────────────────────────
  seo: {
    titleTemplate: "%s | Ashiq Ahamed",
    defaultTitle: "Ashiq Ahamed · Blockchain & ZK Engineer",
    defaultDescription:
      "Ashiq Ahamed builds privacy protocols on Ethereum: Noir zero-knowledge circuits, the Solidity contracts that verify them, and low-latency Rust. QuietOdds, Parallax, ZK-AfterLife, and 20+ smart-contract security writeups.",
    keywords: [
      "Ashiq Ahamed",
      "Blockchain Engineer",
      "ZK Engineer",
      "Zero-Knowledge Proofs",
      "Noir",
      "Solidity",
      "Ethereum",
      "Privacy",
      "Rust",
      "Smart Contract Security",
      "Uniswap v4",
    ],
    twitterHandle: "AshiqAhamed_",
    locale: "en_US",
    /** Generated at build from live data by src/app/opengraph-image.tsx. */
    ogImage: "/opengraph-image",
    themeColor: "#0c0c0b",
  },

  // ── Navigation (top bar) ──────────────────────────────────────────────────
  //  `onlyIfPosts` hides an item until that section has a published post.
  nav: [
    { label: "projects", href: "/#projects" },
    { label: "writing", href: "/writing", onlyIfPosts: "writing" },
    { label: "writeups", href: "/writeups" },
    { label: "problems", href: "/problems" },
    { label: "log", href: "/log" },
  ] as { label: string; href: string; onlyIfPosts?: "writing" | "ctf" | "aoc" }[],

  // ── Projects ──────────────────────────────────────────────────────────────
  projects: [
    {
      slug: "quietodds",
      title: "QuietOdds",
      code: "QODD",
      repo: "AshiqAhamed17/quietodds",
      context: "private prediction market + Uniswap v4 privacy layer · ETHGlobal Mumbai 2026",
      badge: { label: "public beta · Sepolia", live: true, tyre: "soft" },
      hook: "The odds are public. Who's betting isn't.",
      why: "Every balance is a Poseidon note in a depth-20 tree. To bet or withdraw you prove you own a note and reveal only its nullifier. A v4 hook shields part of a swap in the same transaction, and a directional fee is there to make one-block sandwiches unprofitable. I modelled that fee rule in Lean 4 and proved it, including exactly where the deployed 50% cap stops protecting you.",
      tech: ["Noir", "UltraHonk (in-browser)", "Solidity", "Uniswap v4 hooks", "Chainlink CRE", "Lean 4"],
      facts: [
        { key: "tests", value: "177" },
        { key: "lean theorems", value: "8" },
      ],
      links: [
        { label: "repo", href: `${GH}/quietodds` },
        { label: "live app", href: "https://quietodds.ashq.xyz" },
        { label: "threat model", href: `${GH}/quietodds/blob/main/docs/threat-model.md` },
      ],
      preview: { src: "/project-imgs/quietodds.jpg", width: 1600, height: 914 },
      detail: {
        tab: "trust-model",
        rows: [
          { kind: "hidden", text: "bettor · side · stake · the deposit ↔ withdrawal link · swap intent" },
          { kind: "public", text: "odds · pool totals · outcomes" },
          {
            kind: "trusted",
            text: "relayer liveness (it can stall, not steal: recipient and fee are bound in the proof) · the CRE operator and one ESPN source for settlement",
          },
          { kind: "proven", text: "8 Lean 4 theorems on the circuit and fee models, zero sorry · 177 tests" },
        ],
        note: "Known leak: in a small pool, amounts and timing can still link deposits to withdrawals. Written down in the threat model.",
      },
      flow: [
        { kind: "public", text: "deposit USDC" },
        { kind: "hidden", text: "note = Poseidon(…)" },
        { kind: "public", text: "tree, depth 20" },
        { kind: "hidden", text: "bet proof in browser" },
        { kind: "trusted", text: "relayer submits" },
        { kind: "proven", text: "contract verifies" },
        { kind: "trusted", text: "CRE settles" },
        { kind: "hidden", text: "claim + withdraw" },
      ],
    },
    {
      slug: "parallax",
      title: "Parallax",
      code: "PRLX",
      repo: "AshiqAhamed17/Parallax",
      context: "real-time prediction-market analytics & arbitrage engine for Manifold Markets · Rust",
      badge: { label: "benchmarked", tyre: "hard" },
      hook: "Measured, not guessed.",
      why: "Every stage of the hot path is timed with HDRHistogram. A samply profile showed a heap allocation per event and SQL statements re-prepared on every write. Fixing both raised throughput 175%. A slow, obviously-correct reference engine checks the fast one's probability state on randomly generated bet sequences.",
      tech: ["Rust", "Tokio", "HDRHistogram", "Criterion", "samply", "SQLite", "Parquet", "Polars"],
      facts: [
        { key: "throughput", value: "194K ev/s" },
        { key: "gain", value: "+175%" },
        { key: "worst case", value: "84ms → 3.1ms" },
      ],
      links: [
        { label: "repo", href: `${GH}/Parallax` },
        { label: "latency report", href: `${GH}/Parallax/blob/main/benchmarks/latency-report.md` },
      ],
      preview: { src: "/project-imgs/parallax.jpg", width: 1600, height: 838 },
      detail: {
        tab: "numbers",
        rows: [
          { kind: "proven", label: "throughput", text: "~194K events/s sustained (+175%)" },
          { kind: "proven", label: "per event", text: "under 10 µs compute" },
          { kind: "proven", label: "worst case", text: "84 ms → 3.1 ms max latency at 5K events/s" },
          { kind: "proven", label: "checked", text: "differential proptests against a naive reference (10,000 cases locally)" },
          { kind: "trusted", label: "backtest", text: "look-ahead-safe replay, CPMM fills, latency-aware execution" },
        ],
      },
      bars: [
        { label: "events / sec", before: { value: "70K before", width: 36 }, after: { value: "194K after", width: 100 } },
        { label: "worst-case latency", before: { value: "84 ms before", width: 100 }, after: { value: "3.1 ms after", width: 3.7 } },
      ],
      flow: [
        { label: "ingest", text: "WebSocket" },
        { label: "parse", text: "decode" },
        { label: "state", text: "probabilities" },
        { label: "features", text: "constraint checks" },
        { kind: "proven", label: "signal", text: "constraint breach" },
        { label: "store", text: "SQLite / Parquet" },
      ],
    },
    {
      slug: "zk-afterlife",
      title: "ZK-AfterLife",
      code: "ZKAL",
      repo: "AshiqAhamed17/ZK-AfterLife",
      context: "private crypto inheritance · ETHGlobal New Delhi 2025 · rebuilding into V1",
      badge: { label: "live on Sepolia · V1 in progress", live: true, tyre: "medium" },
      hook: "A will nobody can read until it matters.",
      why: "You commit to a will while you're alive. Stop sending heartbeats and a grace period and a veto window start. Then a proof made in the browser shows the hidden shares add up to the deposited totals and match the committed heir tree, and the contract verifies it before anyone can claim. Until heirs claim, the chain doesn't learn who inherits what.",
      tech: ["Noir", "UltraHonk", "Solidity", "Foundry", "Poseidon", "Base / Ethereum Sepolia"],
      facts: [
        { key: "proof", value: "verified on-chain" },
        { key: "heirs", value: "≤ 8" },
      ],
      links: [
        { label: "repo", href: `${GH}/ZK-AfterLife` },
        { label: "live app", href: "https://zkafterlife1711.vercel.app/app" },
      ],
      preview: { src: "/project-imgs/zk-afterlife.png", width: 2940, height: 1682 },
      detail: {
        tab: "trust-model",
        rows: [
          { kind: "hidden", text: "will contents · beneficiaries · allocations (each heir reveals their own share when claiming)" },
          { kind: "public", text: "commitment · heir-tree root · ETH and USDC totals · check-ins" },
          { kind: "trusted", text: "the veto committee · whoever executes holds the will data" },
          { kind: "proven", text: "commitment, allocation sum and heir root (≤ 8 heirs), UltraHonk-verified on-chain" },
        ],
      },
      flow: [
        { kind: "hidden", text: "commit will" },
        { kind: "public", text: "heartbeats" },
        { kind: "public", text: "missed → grace" },
        { kind: "trusted", text: "veto window" },
        { kind: "proven", text: "execution proof" },
        { kind: "public", text: "heir claims" },
      ],
    },
  ] satisfies MainProject[],

  alsoBuilt: [
    {
      title: "ZK-ExplorX",
      blurb: "A map of the ZK ecosystem with live GitHub activity and in-browser proving.",
      href: `${GH}/ZK-explorX`,
    },
    {
      title: "TSender",
      blurb: "ERC-20 airdrop hand-written in Huff. About 25% less gas per recipient.",
      href: `${GH}/TSender`,
    },
    {
      title: "ZK-mixer",
      blurb: "A Noir zkSNARK mixer, built to learn commitments and nullifiers properly.",
      href: `${GH}/zk-mixer`,
    },
  ] satisfies SecondaryProject[],

  // ── Security ──────────────────────────────────────────────────────────────
  //  Individual findings for findings.log live with the writeups in
  //  `src/lib/writeups.ts`; these are the headline facts around them.
  security: {
    writeupsCount: "20+",
    codehawksRank: "#444",
    platforms: "code4rena · sherlock · cantina · codehawks",
    nextUp: "under-constrained Noir circuits",
  },

  // ── Experience (most recent first) ────────────────────────────────────────
  experience: [
    {
      org: "Bipolar Factory",
      role: "Full Stack Engineer Intern",
      dates: "Jul 2026 —",
      location: "Bangalore, India",
      points: [
        "Core video management system for enterprise clients: Rust, Go, React, WebRTC, low-latency streaming.",
        "Security reviews of GCP projects for internal risk management.",
      ],
    },
    {
      org: "Hooman Digital",
      role: "Blockchain Developer Intern",
      dates: "Jun — Dec 2025",
      location: "Remote",
      points: [
        "Solidity staking and swap protocols with Foundry unit and fuzz tests.",
        "Audited 10+ private codebases; reviewed finalist-level ETHGlobal projects.",
        "ZK research with Noir and Aztec.",
      ],
    },
  ],

  education: {
    org: "Sri Eshwar College of Engineering",
    degree: "B.E. Computer Science",
    dates: "2023 — 27",
  },

  // ── Hackathons & programmes ───────────────────────────────────────────────
  //  `ethglobal: true` entries are counted for the status bar.
  hackathons: [
    { event: "ETHGlobal ETHOnline 2026", result: "participant", ethglobal: true },
    { event: "ETHGlobal Mumbai 2026", result: "QuietOdds", ethglobal: true },
    { event: "ETHMumbai 2026", result: "attended" },
    { event: "ETHGlobal New Delhi 2025", result: "ZK-AfterLife", ethglobal: true },
    { event: "Atrium Academy UIH-9", result: "student" },
    { event: "24h CP hackathon, SECE", result: "2nd place" },
  ],

  // ── Open questions ("private witness") ────────────────────────────────────
  openQuestions: [
    {
      topic: "leakage",
      text: "How much batching and delay before amounts and timing stop linking deposits to withdrawals in a small shielded pool?",
    },
    {
      topic: "mev",
      text: "A directional fee prices out a one-block sandwich, but the 50% cap breaks it once price more than doubles. What's the right cap, what does it cost LPs, and does it hold across blocks?",
    },
    {
      topic: "verification",
      text: "Can Lean 4 check the Noir constraints themselves, not a hand-copied model of them?",
    },
    {
      topic: "zk security",
      text: "What belongs on an audit checklist for under-constrained Noir circuits?",
    },
  ],
};

export type SiteConfig = typeof siteConfig;
