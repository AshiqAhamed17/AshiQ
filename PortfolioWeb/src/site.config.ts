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
    tagline: "Aspiring Blockchain developer & Zero-knowledge Engineer",
    bio: "Computer Science student focused on Blockchain, Zero-Knowledge Proofs, cryptography, and privacy-preserving Ethereum systems. Building deep expertise through ZK circuits, protocol design, and real-world security research.",
    intros: [
      "Blockchain Developer",
      "ZKP Engineer",
      "Backend Engineer",
      "Cryptography Enthusiast",
      "Smart Contract Auditor",
    ],
  },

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
      "Computer Science student focused on Blockchain , web3, Zero-Knowledge Proofs, cryptography, and privacy-preserving Ethereum systems. Portfolio showcasing ZK circuits, smart contract security research, and protocol design.",
    keywords: [
      "Ashiq Ahamed",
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
  //  Each object below is ONE role. Add a new object to the array for every
  //  new experience — the Experience page shows the newest (last) one first.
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
  //  For a clickable card + GitHub star count, set `github: "owner/repo"` (the
  //  FULL repo path — NOT just your username, or the link/stars break). If a
  //  project has no repo yet, use `link: "https://..."` instead.
  //  To show a preview image, drop it in /public/projects and set
  //  `preview: "/projects/your-image.png"`. (Removed for now — those images
  //  didn't exist yet, which showed broken thumbnails.)
  projects: [
    {
      title: "ZK-AfterLife",
      category: "Blockchain · Research · Zero-Knowledge Proofs",
      description:
        "Build a Privacy first Crypto Inheritance protocol using Noir and Circom. Exploring zkSNARKs and zk-STARKs from first principles.",
      techstacks: ["Noir", "Circom", "Rust", "Solidity", "zkSNARKs"],
      status: "building",
      github: "AshiqAhamed17/zk-afterlife",
    },
    {
      title: "ZK-ExplorX",
      category: "Blockchain · Research · Backend",
      description:
        "Analyzing smart contract vulnerabilities, studying audit reports, and investigating real-world attack vectors to build practical security expertise in the EVM ecosystem.",
      techstacks: ["Next.js", "TypeScript", "Node.js"],
      status: "Building",
      // TODO: replace with the real repo path, e.g. "AshiqAhamed17/zk-explorx"
      link: "https://github.com/AshiqAhamed17",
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

  // ── Content: Writeups ─────────────────────────────────────────────────────
  //  Shown on the /writeups page — your web3 security showcase (audits + CTF
  //  writeups). Two parts:
  //
  //  1. `repos` — the GitHub repos that hold everything. Each one is rendered
  //     as a live card (description + star count fetched from GitHub), and
  //     links straight to the repo. Add/remove repos here as you create them.
  //
  //  2. `entries` — OPTIONAL curated highlights. Leave empty and only the repo
  //     cards show. Add an entry to spotlight one specific report/writeup,
  //     e.g.:
  //       {
  //         title: "Reentrancy in XYZ Vault",
  //         category: "Audit",             // "Audit" | "CTF"
  //         source: "Solo review",         // or the CTF/platform name
  //         date: "2025",
  //         description: "Found a reentrancy bug in the withdraw path...",
  //         techstacks: ["Solidity", "Foundry"],
  //         link: "https://github.com/AshiqAhamed17/audits/blob/main/...",
  //       }
  writeups: {
    repos: [
      {
        label: "Audits",
        repo: "AshiqAhamed17/audits",
        blurb: "Smart contract audit reports.",
      },
      {
        label: "CTF Writeups",
        repo: "AshiqAhamed17/web3-ctf-writeups",
        blurb: "Exploit write-ups for Web3 security CTF challenges.",
      },
    ],
    entries: [] as Array<{
      title: string;
      category: "Audit" | "CTF";
      source?: string;
      date: string;
      description: string;
      techstacks: string[];
      link?: string;
    }>,
  },
};

export type SiteConfig = typeof siteConfig;
