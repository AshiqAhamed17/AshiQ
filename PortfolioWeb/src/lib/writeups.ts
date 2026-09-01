/**
 * Real, dated security writeups (audits + CTF), sourced live from GitHub at
 * request time so this always mirrors what's actually pushed to those repos.
 *
 * To add a new writeup: add an entry below with the right `sourceUrl`
 * (the raw.githubusercontent.com file) and `githubUrl` (the normal blob URL
 * for "view on GitHub"). Severity counts are curated by hand since these are
 * static, already-published reports.
 */

export type Severity = "high" | "medium" | "low" | "info" | "gas";

export interface WriteupEntry {
  slug: string;
  title: string;
  category: "Audit" | "CTF";
  platform: string;
  date: string;
  summary: string;
  highlight?: string; // one standout finding, shown as a callout on the card
  severities?: Partial<Record<Severity, number>>;
  techstacks: string[];
  sourceUrl: string; // raw markdown, fetched at request time
  githubUrl: string; // "view on GitHub"
  pdfUrl?: string;
  imageBase?: string; // base URL to resolve relative image paths against
}

const AUDITS_RAW = "https://raw.githubusercontent.com/AshiqAhamed17/audits/main";
const AUDITS_BLOB = "https://github.com/AshiqAhamed17/audits/blob/main";
const SC_SECURITY_RAW = "https://raw.githubusercontent.com/AshiqAhamed17/Smart-contract-security/main";
const SC_SECURITY_BLOB = "https://github.com/AshiqAhamed17/Smart-contract-security/blob/main";
const CTF_RAW = "https://raw.githubusercontent.com/AshiqAhamed17/web3-ctf-writeups/main";
const CTF_BLOB = "https://github.com/AshiqAhamed17/web3-ctf-writeups/blob/main";

export const writeupEntries: WriteupEntry[] = [
  {
    slug: "weather-witness",
    title: "Weather Witness",
    category: "Audit",
    platform: "CodeHawks — First Flight #40",
    date: "2025-05-22",
    summary:
      "Two High severity findings in an oracle-backed weather NFT protocol: permanently locked ETH, and a mint-request hijack that lets anyone steal an NFT another user already paid for.",
    highlight:
      "H-02: fulfillMintRequest trusted msg.sender instead of the original requester — anyone could front-run a pending mint using its public request ID and steal the NFT.",
    severities: { high: 2 },
    techstacks: ["Solidity", "Chainlink Functions", "Foundry"],
    sourceUrl: `${AUDITS_RAW}/solo/md/Ashiq-Weather-Witness.md`,
    githubUrl: `${AUDITS_BLOB}/solo/md/Ashiq-Weather-Witness.md`,
  },
  {
    slug: "hawk-high",
    title: "Hawk High",
    category: "Audit",
    platform: "CodeHawks — First Flight #39",
    date: "2025-05-08",
    summary:
      "A broken payment invariant that could drain a school's bursary, a UUPS storage-collision bug, and two lower-severity access/observability issues.",
    highlight:
      "H-01: teacher wages were paid as 35% of the bursary PER teacher instead of split among all teachers, breaking the payout invariant.",
    severities: { high: 1, medium: 1, low: 2 },
    techstacks: ["Solidity", "UUPS Proxy", "Foundry"],
    sourceUrl: `${AUDITS_RAW}/solo/md/Ashiq-Hawk-High.md`,
    githubUrl: `${AUDITS_BLOB}/solo/md/Ashiq-Hawk-High.md`,
  },
  {
    slug: "puppy-raffle",
    title: "PuppyRaffle Audit",
    category: "Audit",
    platform: "Solo review",
    date: "2025-03-02",
    summary:
      "Full solo audit of a raffle protocol covering reentrancy, weak on-chain randomness, and integer overflow, alongside DoS, gas, and code-quality findings.",
    highlight:
      "H-1: a classic reentrancy hole in the refund path lets an entrant drain the entire raffle balance.",
    severities: { high: 3, medium: 3, low: 2, info: 5, gas: 1 },
    techstacks: ["Solidity", "Foundry"],
    sourceUrl: `${AUDITS_RAW}/solo/md/2025-03-02-puppy-raffle-audit-report.md`,
    githubUrl: `${AUDITS_BLOB}/solo/md/2025-03-02-puppy-raffle-audit-report.md`,
    pdfUrl: `${AUDITS_BLOB.replace("/blob/", "/raw/")}/solo/pdf/2025-03-02-puppy-raffle-audit-report.pdf`,
  },
  {
    slug: "password-store",
    title: "PasswordStore Audit",
    category: "Audit",
    platform: "Solo review",
    date: "2025-02-22",
    summary:
      "First solo audit: a private password contract that isn't actually private, plus a missing access control check on setPassword.",
    highlight:
      "H-1: on-chain data is never truly private — the 'private' password is trivially readable straight off the chain.",
    severities: { high: 2, info: 1 },
    techstacks: ["Solidity", "Foundry"],
    sourceUrl: `${AUDITS_RAW}/solo/md/2025-02-22-PasswordStore-audit-report.md`,
    githubUrl: `${AUDITS_BLOB}/solo/md/2025-02-22-PasswordStore-audit-report.md`,
    pdfUrl: `${AUDITS_BLOB.replace("/blob/", "/raw/")}/solo/pdf/2025-02-22-PasswordStore-audit-report.pdf`,
  },
  {
    slug: "tswap-audit",
    title: "TSwap Audit Report",
    category: "Audit",
    platform: "Solo review",
    date: "2025-03-13",
    summary:
      "Solo audit of a Uniswap-style AMM covering 5 High severity findings — a broken x*y=k invariant that drains the pool, an incorrect fee calculation, missing slippage protection, and a swap-direction mismatch.",
    highlight:
      "H-5: a per-swap-count 'bonus' payout silently breaks the protocol's core x*y=k invariant, letting an attacker repeatedly swap to drain the entire pool.",
    severities: { high: 5, low: 3, info: 7 },
    techstacks: ["Solidity", "Foundry", "AMM"],
    sourceUrl: `${SC_SECURITY_RAW}/5-t-swap-audit/audit-data/findings.md`,
    githubUrl: `${SC_SECURITY_BLOB}/5-t-swap-audit/audit-data/findings.md`,
  },
  {
    slug: "ethernaut-ctf",
    title: "Ethernaut CTF",
    category: "CTF",
    platform: "OpenZeppelin Ethernaut",
    date: "2025",
    summary:
      "Exploit writeups for OpenZeppelin's Ethernaut wargame, solved and scripted with Foundry — ownership hijacks, storage manipulation, and low-level call tricks.",
    highlight:
      "Fallout: an outdated Solidity constructor-naming quirk left the contract permanently unowned — and claimable by anyone.",
    techstacks: ["Solidity", "Foundry"],
    sourceUrl: `${CTF_RAW}/Ethernaut-ctf/writeups.md`,
    githubUrl: `${CTF_BLOB}/Ethernaut-ctf/writeups.md`,
    imageBase: `${CTF_RAW}/Ethernaut-ctf`,
  },
];

export function getWriteupBySlug(slug: string) {
  return writeupEntries.find((w) => w.slug === slug) ?? null;
}

/**
 * Fetches raw markdown for a writeup and makes it safe to render:
 *  - rewrites relative image paths to absolute GitHub raw URLs
 *  - remaps ```solidity fences to ```javascript (highlight.js has no bundled
 *    Solidity grammar, so this keeps code blocks highlighted instead of falling
 *    back to a language it doesn't recognize)
 */
export async function fetchWriteupContent(entry: WriteupEntry): Promise<string | null> {
  try {
    const res = await fetch(entry.sourceUrl, { next: { revalidate: 3600 } });
    if (!res.ok) return null;
    let content = await res.text();

    content = content.replace(/```solidity/gi, "```javascript");

    if (entry.imageBase) {
      content = content.replace(
        /!\[([^\]]*)\]\((?!https?:\/\/)([^)]+)\)/g,
        (_match, alt, path) => `![${alt}](${entry.imageBase}/${path.replace(/^\.?\//, "")})`
      );
    }

    return content;
  } catch {
    return null;
  }
}
