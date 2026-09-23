/**
 * ────────────────────────────────────────────────────────────────────────────
 *  SITE CONFIG — single source of truth
 * ────────────────────────────────────────────────────────────────────────────
 *  Edit this file to make the portfolio your own. Every identity, link,
 *  SEO string, nav entry, and content list is read from here.
 *
 *  After cloning:
 *    1. Update `identity`, `contact`, `assets`, and `socials` below.
 *    2. Edit `seo` defaults and `nav` items.
 *    3. Replace `experiences`, `projects`, `hackathons`, `research`.
 *
 *  Runtime-only values (API keys, etc.) still live in `.env.local`.
 * ────────────────────────────────────────────────────────────────────────────
 */

export type SocialPlatform =
  | "twitter"
  | "github"
  | "linkedin"
  | "leetcode"
  | "tryhackme"
  | "codeforces";

export const siteConfig = {
  // ── Identity ──────────────────────────────────────────────────────────────
  identity: {
    name: "Ashiq Ahamed",
    firstName: "Ashiq",
    title: "Computer Science Student",
    // Shown right under your name on the home page.
    tagline: "CS Student · Blockchain & ZK Engineer · Backend (Rust)",
    bio: "Computer Science student and software engineer focused on Blockchain, Ethereum, and Zero-Knowledge Proofs, with a strong backend engineering foundation in Rust. Building deep expertise through ZK circuits, protocol design, smart contract security research, and production backend systems.",
    intros: [
      "Blockchain Developer",
      "ZKP Engineer",
      "Backend Engineer",
      "Cryptography Enthusiast",
      "Smart Contract Auditor",
    ],
  },

  // ── Skills ────────────────────────────────────────────────────────────────
  //  Shown on the home page, above Hackathons. Each key is a category label,
  //  its value the list of skills under it — pulled straight from the resume.
  skills: {
    Languages: ["Solidity", "Rust", "C++", "TypeScript", "JavaScript", "Python", "Noir", "Circom", "Go"],
    Blockchain: ["Ethereum", "EVM", "Smart Contracts", "DeFi", "ZK-SNARKs", "Zero-Knowledge Proofs", "SP1", "zkVMs", "Foundry"],
    Development: ["Next.js", "React.js", "Node.js", "PostgreSQL", "SQLite", "AWS", "Git", "FastAPI", "Tokio"],
  },

  // ── Stats ─────────────────────────────────────────────────────────────────
  //  A quick-scan credibility strip on the home page, right under the About Me
  //  copy. Keep it to real, checkable numbers (from your resume/achievements) —
  //  update as they change.
  stats: [
    { value: "1,516", label: "LeetCode Rating · 350+ solved" },
    { value: "20+", label: "Security Writeups & Audits" },
    { value: "3×", label: "ETHGlobal Hackathon Selections" },
    { value: "8", label: "Projects Shipped" },
  ],

  // ── Contact & URL ─────────────────────────────────────────────────────────
  contact: {
    email: "aashiq121205@gmail.com",
    url: "https://github.com/AshiqAhamed17",
    calUrl: "",
    resumeUrl: "/Resume0.pdf",
  },

  // ── Assets (images in /public) ────────────────────────────────────────────
  assets: {
    ogImage: "/default-image.webp",
    blogOgImage: "/default-image-blogs.webp",
    favicon: "/favicon.ico",
  },

  // ── Socials (platform → username + url) ───────────────────────────────────
  //  Adding/removing entries here updates the hero social buttons automatically.
  socials: {
    twitter: {
      label: "X",
      username: "https://x.com/AshiqAhamed_",
      url: "https://x.com/AshiqAhamed_",
    },
    github: {
      label: "Github",
      username: "AshiqAhamed17",
      url: "https://github.com/AshiqAhamed17",
    },
    linkedin: {
      label: "LinkedIn",
      username: "ashiq-n17",
      url: "https://www.linkedin.com/in/ashiq-n17/",
    },
    leetcode: {
      label: "LeetCode",
      username: "ashiq_17",
      url: "https://leetcode.com/u/ashiq_17",
    },
    tryhackme: {
      label: "TryHackMe",
      username: "ashiq_17",
      url: "https://tryhackme.com/p/ashiq_17",
    },
    codeforces: {
      label: "Codeforces",
      username: "AshiqAhamed",
      url: "https://codeforces.com/profile/AshiqAhamed",
    },
  } satisfies Record<SocialPlatform, { label: string; username: string; url: string }>,

  // ── SEO defaults ──────────────────────────────────────────────────────────
  seo: {
    titleTemplate: "%s | Ashiq Ahamed",
    defaultTitle: "Ashiq Ahamed",
    defaultDescription:
      "Computer Science student and software engineer focused on Blockchain, Ethereum, Zero-Knowledge Proofs, and backend engineering in Rust. Portfolio showcasing ZK circuits, smart contract security research, and backend systems.",
    keywords: [
      "Ashiq Ahamed",
      "Blockchain Developer",
      "Web3 Security Researcher",
      "ZKP Engineer",
      "Backend Engineer",
      "0xArektQ",
      "Zero-Knowledge Proofs",
      "ZK Circuits",
      "Cryptography",
      "Smart Contract Auditing",
      "Ethereum",
      "ZK Rollups",
      "Noir",
      "Circom",
      "Privacy-Preserving Systems",
      "Blockchain Security",
      "Portfolio",
    ],
    twitterHandle: "AshiqAhamed_",
    locale: "en_US",
    themeColor: "#0B0D0E",
  },

  // ── Navigation ────────────────────────────────────────────────────────────
  nav: [
    { path: "/", name: "About" },
    { path: "/projects", name: "Projects" },
    { path: "/writeups", name: "Writeups" },
    { path: "/experience", name: "Experience" },
  ],

  // ── Content: Experiences ──────────────────────────────────────────────────
  //  Each object below is ONE role. The Experience page renders this array
  //  top to bottom exactly as written, so put your MOST RECENT role FIRST
  //  (at the top of the array) and older roles after it.
  //  `responsibility` is a list of bullet points: each item is a plain string,
  //  or an array of { text, bold } segments if you want to emphasise part of a
  //  bullet. `logo` and `link` are optional.
  experiences: [
    {
      role: "Full Stack engineer Intern",
      company: "Bipolar Factory",
      year: "2026",
      type: "Remote",
      location: "Bangalore, India",
      // To show a company logo, add the image to /public and set it here,
      // e.g. logo: "/bipolar.png". Without it, the company initials are shown.
      // logo: "/bipolar.png",
      responsibility: [
        "Worked on WebRTC, Video streaming, and real-time communication features for the platform.",

      ],
      techstacks: ["Go", "React", "Node.js", "Rust", "WebRTC", "TypeScript"],

    },

    {
      role: "Blockchain Developer Intern",
      company: "Hooman Digital",
      year: "2025",
      type: "Remote",
      location: "Kolkata, India",
      // To show a company logo, add the image to /public and set it here,
      // e.g. logo: "/hooman.png". Without it, the company initials are shown.
      // logo: "/hooman.png",
      responsibility: [
        "Contributed to building privacy-preserving ZK L2 solutions on Aztec.",
        "Built ZK circuits",
        "Audited 10+ smart contracts", // TODO: finish this sentence
      ],
      techstacks: ["ZKP", "Rust", "TypeScript", "Solidity", "Aztec", "Rust"],
    },
    {
      role: "Software Engineer Intern",
      company: "RampeX technologies",
      year: "2024",
      type: "remote",
      location: "Chennai, India",
      // logo: "/tech-innovations.png",
      responsibility: [
        "Developed and maintained web applications using React and Node.js.",
        "Collaborated with cross-functional teams to deliver high-quality software solutions.",
      ],
      techstacks: ["JavaScript", "React", "Node.js", "Python"],
    }
  ],

  // ── Content: Projects ─────────────────────────────────────────────────────
  //  For a clickable "Code" button + GitHub star count, set `github: "owner/repo"`
  //  (the FULL repo path — NOT just your username, or the link/stars break).
  //  Set `link` for a "Live" button pointing at a deployed site/demo. A project
  //  can have either, both, or neither (a project with neither shows no buttons).
  //  To show a thumbnail, drop the image in /public/project-imgs and set
  //  `preview: "/project-imgs/your-image.png"`. No screenshot yet? Use
  //  `statHighlight: { value: "194K/s", label: "..." }` instead for a
  //  content-driven placeholder panel (see Parallax below).
  projects: [
    {
      title: "Obscura Protocol",
      category: "Blockchain · Privacy · Prediction Markets",
      description:
        "A privacy-preserving prediction market — positions stay shielded behind Noir circuits while an SP1 zkVM proof pipeline guarantees solvency before any payout unlocks.",
      techstacks: ["Noir", "SP1 zkVM", "Solidity", "Chainlink CRE", "The Graph"],
      status: "completed",
      github: "AshiqAhamed17/obscura-protocol",
      link: "https://obscura-markets.vercel.app/",
      preview: "/project-imgs/obscura.png",
    },
    {
      title: "ZK-AfterLife",
      category: "Blockchain · Zero-Knowledge · Privacy",
      description:
        "A privacy-preserving crypto inheritance protocol — commit to a will and let beneficiaries claim after inactivity, without ever revealing contents, identities, or allocations on-chain.",
      techstacks: ["Noir", "Solidity", "Foundry", "zk-SNARKs"],
      status: "completed",
      github: "AshiqAhamed17/ZK-AfterLife",
      link: "https://zkafterlife1711.vercel.app/app",
      preview: "/project-imgs/zk-afterlife.png",
    },
    {
      title: "Parallax",
      category: "Backend · Performance Engineering",
      description:
        "A low-latency Rust engine for live prediction-market data — sustains ~194K events/sec at sub-10µs compute latency, with a backtester for evaluating arbitrage strategies against history.",
      techstacks: ["Rust", "Tokio", "HDRHistogram", "Criterion"],
      status: "completed",
      github: "AshiqAhamed17/Parallax",
      statHighlight: { value: "194K/s", label: "events processed · sub-10µs latency" },
    },
    {
      title: "ZK-ExplorX",
      category: "Blockchain · Research · Backend, ZKP",
      description:
        "ZK-explorX is a knowledge platform for exploring the ZK ecosystem (ZKsync, Starknet, Scroll, Polygon zkEVM, Linea, Aztec, Aleo, Mina, RISC Zero, SP1). It combines curated protocol research with live GitHub developer activity to answer the questions that actually matter to developers, researchers, and investors: which ecosystems are healthy, actively built, and worth your time?",
      techstacks: ["Next.js", "TypeScript", "Node.js", "Noir","Solidity"],
      status: "Building",
      github: "AshiqAhamed17/zk-explorx",
      link: "https://zk-explorx.vercel.app/",
      preview: "/project-imgs/zk-explorx.png",
    },
    {
      title: "Ethereum & ZK Protocol Research",
      category: "Research · Protocol Design",
      description:
        "Studying rollup architectures, Aztec-style privacy systems, and ZK protocol design. Focused on understanding Ethereum internals and the cryptographic foundations of ZK rollups.",
      techstacks: ["Ethereum", "ZK Rollups", "Rust", "Solidity", "Cryptography"],
      status: "building",
      link: "https://github.com/AshiqAhamed17",
    },
    {
      title: "Tsender",
      category: "Blockchain · Development",
      description:
        "A hyper gas-efficient dApp for bulk ERC-20 token distribution, featuring a sleek carbon fiber UI and multi-chain support",
      techstacks: ["Solidity","Next.js", "Express.js","TypeScript"],
      status: "completed",
      github: "AshiqAhamed17/tsender",
      link: "https://t-sender.vercel.app/",
      preview: "/project-imgs/tsender.png",
    },

    {
      title: "Zk-mixer",
      category: "Blockchain · Privacy · ZKP, ZK-SNARKs",
      description:
        "A privacy-preserving zkSNARK-based mixer built with Noir for educational exploration of zero-knowledge cryptography",
      techstacks: ["Solidity", "Noir", "TypeScript"],
      status: "building",
      github: "AshiqAhamed17/zk-mixer",
    },
    {
     title: "WebRTC Dashboard",
      category: "WebRTC · Real-time Communication",
      description:"A lightweight Video Management System that ingests live RTSP camera feeds via MediaMTX and plays them in the browser over WebRTC.",
      techstacks: ["Go", "React", "Node.js", "WebRTC", "TypeScript"],
      status: "building",
    }
  ],

  // ── Content: Hackathons ───────────────────────────────────────────────────
  //  Each object is ONE hackathon (shown on the home page). `body` is an array
  //  of { text, bold } segments describing what you built. `placement`,
  //  `college`, and `link` are optional.
  hackathons: [
    {
      title: "ETHGlobal New Delhi 2025",
      event: "ETHGlobal New Delhi 2025",
      year: "2025",
      placement: "Participant", // e.g. "1st Place", "Bounty Winner", "Qualifier"
      college: "", // optional — your college/team name
      body: [
        { text: "Built " },
        { text: "a ZK-powered project", bold: true }, // TODO: describe what you built
        { text: " at ETHGlobal New Delhi." },
      ],
      techstacks: ["Solidity", "Noir", "TypeScript"], // TODO: update
      // link: "https://ethglobal.com/showcase/your-project",
    },
    {
      title: "ETHMumbai 2026",
      event: "ETHMumbai 2026",
      year: "2026",
      placement: "Participant",
      college: "",
      body: [
        { text: "Built " },
        { text: "a ZK-powered project", bold: true },
        { text: " at ETHMumbai 2026." },
      ],
      techstacks: ["Solidity", "Rust", "Noir", "TypeScript"],
      // link: "https://ethglobal.com/showcase/your-project",
    },
    {
      title: "ETHGlobal ETHOnline 2026",
      event: "ETHGlobal ETHOnline 2026",
      year: "2026",
      placement: "Participant",
      college: "",
      body: [
        { text: "Built " },
        { text: "a ZK-powered project", bold: true }, // TODO: describe what you built
        { text: " at ETHGlobal ETHOnline." },
      ],
      techstacks: ["Solidity", "Noir", "TypeScript"], // TODO: update
      // link: "https://ethglobal.com/showcase/your-project",
    }
  ],

  // ── Content: Research ─────────────────────────────────────────────────────
  research: [] as Array<{
    title: string;

    year: string;
    authors?: string[];
    venue?: string;
    link?: string;
    description?: string;
  }>,

  // Writeups (audits + CTF) are no longer curated here — see
  // `src/lib/writeups.ts`. Each entry there renders as a full page with the
  // real report content pulled live from GitHub.
};

export type SiteConfig = typeof siteConfig;
