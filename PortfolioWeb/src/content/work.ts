/**
 * Deep-dive content for /work/[slug]. One entry per main project in
 * site.config.ts (matched by slug).
 *
 * Every claim here was taken from the project's own repo (read 2026-12-02)
 * and links to the file it came from. Anything the repo doesn't back stays
 * out. Re-check against the repo when it changes.
 */
import type { TrustKind } from "@/site.config";

/** How a claim is backed. */
export type Evidence = "proven" | "tested" | "measured" | "assumed";

export interface Source {
  label: string;
  href: string;
}

export interface DeepDive {
  slug: string;
  /** One-line summary for metadata and the page lede. */
  summary: string;
  /** "The problem" — short paragraphs. */
  problem: string[];
  /** "How it works" — ordered steps of the system, each with an optional trust kind. */
  howItWorks: { kind?: TrustKind; title: string; text: string }[];
  /** Notes on the design under "How it works", e.g. what each circuit proves. */
  design?: { title: string; text: string }[];
  /** "What's proven vs tested vs assumed". */
  claims: { evidence: Evidence; claim: string; source?: Source }[];
  /** Optional measurement table (Parallax). */
  measurements?: { caption: string; columns: string[]; rows: string[][]; source: Source };
  /** "Honest status". */
  status: { done: string[]; limits: string[]; next: string[] };
  /** Repo files these pages were written from. */
  sources: Source[];
}

const QO = "https://github.com/AshiqAhamed17/quietodds/blob/main";
const ZK = "https://github.com/AshiqAhamed17/ZK-AfterLife/blob/main";

const quietodds: DeepDive = {
  slug: "quietodds",
  summary:
    "A shielded pool for prediction markets and a Uniswap v4 privacy hook. You deposit once, then bet, claim, batch-swap and withdraw with zero-knowledge proofs made in your browser and submitted by a relayer. Public beta v0.3 on Sepolia; started at ETHGlobal Mumbai 2026.",
  problem: [
    "On today's prediction markets and DEXs every bet and swap is tied to your wallet forever. Anyone can see what you backed, how much and when, and bots can see your swap coming.",
    "QuietOdds keeps the market itself public (odds, pool totals, outcomes) and hides who is behind each position. Balances and positions live as Poseidon commitments in a depth-20 Merkle tree; spending one reveals only a nullifier.",
  ],
  howItWorks: [
    {
      kind: "public",
      title: "Deposit",
      text: "A normal deposit into the ShieldedPool from your wallet, or the v4 hook shields part of a swap's USDC output in the same swap (afterSwap). Either way you get a hidden balance note.",
    },
    {
      kind: "hidden",
      title: "Bet",
      text: "Your browser makes a spend proof (UltraHonk via bb.js) that you own a note in the tree. The pool records the bet with Markets and inserts the new position note itself. Joining a batch swap uses the same path.",
    },
    {
      kind: "trusted",
      title: "Relay",
      text: "A relayer verifies, simulates and submits the proof and pays gas. Recipient, relayer, fee, action, market and side are public inputs of the proof, so it can refuse to relay but can't redirect funds or change the bet.",
    },
    {
      kind: "trusted",
      title: "Settle",
      text: "A Chainlink CRE workflow reads open markets in one Multicall3 call, resolves them from ESPN (median consensus) or Chainlink price feeds, and sends one report to ResolverReceiver. Price markets can also be resolved by anyone from the feed.",
    },
    {
      kind: "hidden",
      title: "Claim",
      text: "A redeem proof turns a winning position (or a batch ticket) into a new hidden balance note. The payout ratio comes from the contracts, never from the user, and the output never leaves the pool as a public transfer.",
    },
    {
      kind: "public",
      title: "Withdraw",
      text: "A spend with the withdraw action sends funds to a recipient bound in the proof. The amount and recipient are public; the link back to the depositing wallet is not.",
    },
  ],
  design: [
    {
      title: "spend circuit",
      text: "Proves the note is in the tree, the nullifier is derived correctly, every amount fits in u128 and amount = change + public amount + fee, and the change note is well formed. Public inputs bind the root, nullifier hash, asset, action, recipient, relayer and fee.",
    },
    {
      title: "redeem circuit",
      text: "Proves membership, the nullifier, that the position is on the winning side (unless it's a refund), and payout = ⌊x·num/den⌋ through u96 remainder checks, with fee ≤ payout. It has no recipient: the output is always a new hidden note.",
    },
    {
      title: "note types",
      text: "Balance H(1, asset, amount, pre), position H(2, market, side, stake, pre), batch ticket H(3, batch, amountIn, pre), each also posted encrypted to the owner's viewing key.",
    },
  ],
  claims: [
    {
      evidence: "proven",
      claim: "Spend conserves value: with every term below 2^128, the field equation forces amount = change + public + fee over the naturals, with no wraparound (spend_conserves_value).",
      source: { label: "Spend.lean", href: `${QO}/lean/QuietOdds/Spend.lean` },
    },
    {
      evidence: "proven",
      claim: "Redeem pays exactly ⌊x·num/den⌋ and the fee can't exceed the payout (redeem_payout_exact, redeem_fee_sound).",
      source: { label: "Redeem.lean", href: `${QO}/lean/QuietOdds/Redeem.lean` },
    },
    {
      evidence: "proven",
      claim: "Pro-rata batch payouts never exceed the pool, and rounding dust is less than the number of participants (pro_rata_conserves, pro_rata_dust_lt_card).",
      source: { label: "ProRata.lean", href: `${QO}/lean/QuietOdds/ProRata.lean` },
    },
    {
      evidence: "proven",
      claim: "With the uncapped directional fee rule, a one-block sandwich is not profitable (sandwich_unprofitable). The repo also proves the limit: with the deployed 50% fee cap the attack becomes profitable once the price more than doubles in a block (capped_fee_counterexample).",
      source: { label: "Sandwich.lean", href: `${QO}/lean/QuietOdds/Sandwich.lean` },
    },
    {
      evidence: "proven",
      claim: "No sorry anywhere in the Lean proofs; #print axioms shows only the standard propext, Classical.choice and Quot.sound.",
      source: { label: "lean/README", href: `${QO}/lean/README.md` },
    },
    {
      evidence: "tested",
      claim: "177 tests by declaration count: 36 Noir circuit tests, 126 Foundry tests (including 3 invariants), 15 CRE workflow tests. Plus 20 TypeScript tests for the client library and relayer end-to-end.",
      source: { label: "contracts/test", href: "https://github.com/AshiqAhamed17/quietodds/tree/main/contracts/test" },
    },
    {
      evidence: "assumed",
      claim: "The Lean theorems are about models: circuit constraints transcribed by hand into ZMod p, and contract logic over ℕ and ℝ. They are not proofs about the Noir code or the Solidity bytecode.",
      source: { label: "lean/README", href: `${QO}/lean/README.md` },
    },
    {
      evidence: "assumed",
      claim: "Poseidon is collision resistant; UltraHonk/KZG on BN254 is sound; Noir, Barretenberg and the generated verifiers are correct; keys stay in browser memory.",
      source: { label: "threat-model.md", href: `${QO}/docs/threat-model.md` },
    },
    {
      evidence: "assumed",
      claim: "Settlement trusts the CRE operator key and a single ESPN source; CRE currently runs as simulate --broadcast, not on a Chainlink DON.",
      source: { label: "threat-model.md", href: `${QO}/docs/threat-model.md` },
    },
  ],
  status: {
    done: [
      "Public beta v0.3 on Sepolia: ShieldedPool, Markets, BatchSwapper, v4 hook, verifiers and resolver deployed",
      "In-browser proving and a hosted relayer",
      "Written threat model and Lean proofs with no sorry",
    ],
    limits: [
      "Small anonymity set: amounts and timing can still link a deposit to a withdrawal",
      "One note per spend (no 2-input join-split)",
      "Single ESPN source; only the owner creates markets; no multisig or timelock",
      "Multi-block MEV isn't covered; not post-quantum; not audited",
    ],
    next: [
      "Deposit caps and a pause that never blocks exits",
      "A dispute window for settlement",
      "Lean proofs against the real Noir code (Lampe)",
      "An Aztec version, an audit, then a capped mainnet launch",
    ],
  },
  sources: [
    { label: "README", href: `${QO}/README.md` },
    { label: "threat model", href: `${QO}/docs/threat-model.md` },
    { label: "Lean proofs", href: "https://github.com/AshiqAhamed17/quietodds/tree/main/lean" },
    { label: "spend circuit", href: `${QO}/circuits/spend/src/main.nr` },
    { label: "redeem circuit", href: `${QO}/circuits/redeem/src/main.nr` },
    { label: "ShieldedPool.sol", href: "https://github.com/AshiqAhamed17/quietodds/tree/main/contracts/src" },
    { label: "CHANGELOG", href: `${QO}/CHANGELOG.md` },
  ],
};

const zkAfterlife: DeepDive = {
  slug: "zk-afterlife",
  summary:
    "A crypto will you commit to while you're alive. If you stop checking in, a grace period opens in which your chosen committee can veto; after that a zero-knowledge proof checks the hidden will against its public commitment before heirs can claim. Started at ETHGlobal New Delhi 2025, now rebuilt with real on-chain verification on Sepolia and Base Sepolia.",
  problem: [
    "Self-custody has no plan for death or long absence: if you're gone, so is access to your assets. The usual fixes put the will, the heirs and the amounts on-chain or in someone else's hands.",
    "ZK-AfterLife keeps the will itself private. Only a commitment, a Merkle root of the heirs and the totals go on-chain. As the README puts it, inactivity is not equivalent to death, so the protocol leans on a veto committee rather than pretending to detect it.",
  ],
  howItWorks: [
    {
      kind: "hidden",
      title: "Register a will",
      text: "The owner deposits ETH and USDC and registers a Poseidon commitment to the will plus a Merkle root over up to 8 heirs and their amounts. Inactivity period, grace period and a 1–8 member veto committee are set per will.",
    },
    {
      kind: "public",
      title: "Check in",
      text: "The owner checks in from time to time. Each check-in resets the inactivity clock and cancels any running grace period.",
    },
    {
      kind: "public",
      title: "Grace period",
      text: "Once the inactivity period has passed, anyone can start the grace period. It is also the veto window.",
    },
    {
      kind: "trusted",
      title: "Veto",
      text: "During grace, committee members can veto, one vote each per round. Reaching the threshold cancels the grace period and restarts the clock.",
    },
    {
      kind: "proven",
      title: "Execute",
      text: "After grace, anyone holding the full will data generates an UltraHonk proof in the browser. The contract verifies it on-chain against the stored commitment, root and totals, then marks the will executed.",
    },
    {
      kind: "public",
      title: "Claim",
      text: "Each heir claims by giving their amounts and a 3-level Poseidon Merkle path. The contract checks the path against the stored root and pays out once per address.",
    },
  ],
  design: [
    {
      title: "the will circuit",
      text: "Private inputs: salt, will data and up to 8 heirs with their ETH, USDC and NFT amounts. Public inputs: the commitment, Merkle root and totals. It proves the commitment matches, the per-heir amounts sum to the public totals (and aren't all zero), and the root is built from those heirs (8 leaves, depth 3, Poseidon on BN254).",
    },
    {
      title: "what the chain learns, and when",
      text: "At registration: the owner, commitment, root and the ETH and USDC totals. Before execution nobody learns who the heirs are or how the total is split. At claim time each heir reveals their own address and amounts, which the README states openly.",
    },
  ],
  claims: [
    {
      evidence: "proven",
      claim: "Commitment integrity, per-heir amounts summing to the public totals, and the Merkle root are checked by an UltraHonk proof verified on-chain (HonkVerifier generated with bb 5.1.0, evm-no-zk target).",
      source: { label: "noir/will/src/main.nr", href: `${ZK}/noir/will/src/main.nr` },
    },
    {
      evidence: "tested",
      claim: "56 tests: 50 Foundry unit tests (43 for the registry, 7 for the verifier) and 6 Noir circuit tests (1 valid, 5 that must fail), plus a Puppeteer end-to-end run against Anvil with a real in-browser proof.",
      source: { label: "contracts/test", href: "https://github.com/AshiqAhamed17/ZK-AfterLife/tree/main/contracts/test" },
    },
    {
      evidence: "tested",
      claim: "Heir membership at claim is a plain on-chain Poseidon Merkle path check, not a zero-knowledge proof.",
      source: { label: "InheritanceRegistry.sol", href: `${ZK}/contracts/src/InheritanceRegistry.sol` },
    },
    {
      evidence: "assumed",
      claim: "The veto committee acts honestly, and whoever executes the will has the full will data.",
      source: { label: "InheritanceRegistry.sol", href: `${ZK}/contracts/src/InheritanceRegistry.sol` },
    },
    {
      evidence: "assumed",
      claim: "Proof of personhood (Self) is mocked on every EVM testnet deployment.",
      source: { label: "DeployTestnet.s.sol", href: `${ZK}/contracts/script/DeployTestnet.s.sol` },
    },
  ],
  status: {
    done: [
      "Hardened circuit with real on-chain UltraHonk verification (the hackathon version's ZK checks were placeholders)",
      "Registry with real ETH and USDC distribution and claims, per-will configuration",
      "Frontend wired to real proofs; deployed to Ethereum Sepolia and Base Sepolia",
    ],
    limits: [
      "Totals are public from registration; each claim reveals that heir's address and amounts",
      "Uses the non-zero-knowledge UltraHonk target because bb.js's ZK target wasn't compatible",
      "NFTs aren't supported yet; no fuzz tests; not audited",
      "Open Sepolia issues: starting the grace period hits the gas cap, and a claim bug from a missing address",
    ],
    next: [
      "Fix the open Sepolia issues and finish the deployment checklist",
      "Write the threat model",
      "Phase 2: private execution on Aztec",
    ],
  },
  sources: [
    { label: "README", href: `${ZK}/README.md` },
    { label: "will circuit", href: `${ZK}/noir/will/src/main.nr` },
    { label: "InheritanceRegistry.sol", href: `${ZK}/contracts/src/InheritanceRegistry.sol` },
    { label: "rebuild plan", href: `${ZK}/newplan.md` },
    { label: "known issues", href: `${ZK}/Issues.md` },
    { label: "prototype notes", href: `${ZK}/context.md` },
  ],
};

const PX = "https://github.com/AshiqAhamed17/Parallax/blob/main";

const parallax: DeepDive = {
  slug: "parallax",
  summary:
    "A Rust engine that follows Manifold Markets' live bet stream, keeps a probability and features per market, and flags logical-constraint violations across related markets. Profiled with samply, fixed twice, and measured at every stage: 70K → 194K events/s and an 84 ms → 3.1 ms worst case.",
  problem: [
    "Related prediction markets have to agree with each other. If one market asks whether someone wins the general election and another whether they win the primary, P(general) can never exceed P(primary). When live prices break an ordering like that, it's a signal worth seeing quickly.",
    "Parallax watches Manifold's WebSocket stream (play money), keeps state for every market, checks hand-curated constraint groups after costs, and compares against Polymarket. It never trades. The code itself calls a violation an informational signal, not free money.",
  ],
  howItWorks: [
    { title: "Ingest", text: "A Tokio WebSocket client with exponential-backoff reconnect and keep-alive pings decodes Manifold's bet stream." },
    { title: "State", text: "probability-engine keeps the current probability per market in a fixed window of copyable bet samples (no per-event clones after v2)." },
    { title: "Features", text: "feature-engine computes velocity, arrival rate and realized volatility over the window, using partition_point instead of rescans." },
    { title: "Signal", text: "Constraint groups declare orderings like P(lhs) ≤ P(rhs). A breach minus two legs of cost (2% each by default) that stays positive is flagged." },
    {
      title: "Store",
      text: "A bounded channel feeds the writer: SQLite with cached prepared statements and one transaction per record, plus an hourly Hive-partitioned Parquet archive written with Polars.",
    },
    {
      title: "Research",
      text: "Python reads the same SQLite file for backfill, a calibrated probability model (scored by Brier), a replay backtester and a FastAPI + Next.js dashboard.",
    },
  ],
  design: [
    {
      title: "what profiling found",
      text: "samply at 2000 Hz on 700K unpaced events: malloc took 32.8% of CPU, kernel memory calls 18.5%, memmove/memset 11.6%. The pipeline was allocation-bound: a String cloned on every bet, the whole 512-event window cloned per snapshot, and four uncached SQL statements per record.",
    },
    {
      title: "v2: stop allocating",
      text: "Copyable bet samples, a plain-data window, no map-key clones and partition_point windowing. compute_snapshot went from 9,244 ns to 570 ns and throughput rose 56%.",
    },
    {
      title: "v3: stop re-preparing SQL",
      text: "prepare_cached plus one unchecked transaction per record. Throughput reached 194K events/s and the worst case dropped from 4.6 ms to 3.1 ms. Cross-record batching was considered and left out.",
    },
  ],
  measurements: {
    caption: "Synthetic WS-shaped load (seed 42, 16 markets) through the real ingest and writer loops; HDRHistogram, Apple Silicon, release build, in-memory SQLite",
    columns: ["metric", "v1", "v2", "v3"],
    rows: [
      ["throughput, unpaced (events/s)", "70,586", "110,297", "194,444"],
      ["latency p50, paced 5K/s", "270.6 µs", "38.3 µs", "94.2 µs"],
      ["latency p99, paced 5K/s", "6,111 µs", "715 µs", "1,500 µs"],
      ["latency max, paced 5K/s", "84.3 ms", "4.6 ms", "3.1 ms"],
      ["compute_snapshot (Criterion median)", "9,244 ns", "570 ns", "—"],
    ],
    source: { label: "latency report", href: `${PX}/benchmarks/latency-report.md` },
  },
  claims: [
    {
      evidence: "measured",
      claim: "Throughput rose from 70,586 to 194,444 events/s (+175%) across two profiling-driven fixes.",
      source: { label: "latency-report.md", href: `${PX}/benchmarks/latency-report.md` },
    },
    {
      evidence: "measured",
      claim: "The worst-case end-to-end latency at a paced 5K events/s fell from 84.3 ms to 3.1 ms (about 27×). That's the maximum, not a percentile.",
      source: { label: "v3-results.md", href: `${PX}/benchmarks/v3-results.md` },
    },
    {
      evidence: "measured",
      claim: "The WebSocket → state → features path runs in under 10 µs per event. End to end including storage, the v3 median is 94 µs.",
      source: { label: "latency-report.md", href: `${PX}/benchmarks/latency-report.md` },
    },
    {
      evidence: "measured",
      claim: "v3 traded some median and p99 latency for throughput and a lower worst case; the repo attributes this to Tokio scheduling.",
      source: { label: "v3-results.md", href: `${PX}/benchmarks/v3-results.md` },
    },
    {
      evidence: "tested",
      claim: "A differential property test runs random bet sequences through the optimised MarketState and a naive fold-from-scratch reference and requires identical probability state after every event: 10,000 cases locally, the proptest default of 256 in CI.",
      source: { label: "differential.rs", href: `${PX}/crates/probability-engine/src/differential.rs` },
    },
    {
      evidence: "tested",
      claim: "92 Rust tests (including a WebSocket fixture replay), 185 Python tests and 4 Playwright tests.",
      source: { label: "tests", href: "https://github.com/AshiqAhamed17/Parallax" },
    },
    {
      evidence: "assumed",
      claim: "The benchmark uses synthetic load and in-memory SQLite, so the storage stage measures the code path, not disk. Live Manifold runs at about 1–2 bets per second, so 194K/s is headroom, not load.",
      source: { label: "v1-baseline.md", href: `${PX}/benchmarks/v1-baseline.md` },
    },
    {
      evidence: "assumed",
      claim: "Backtest fills use the CPMM invariant on a pool reconstructed from the stored probability with an assumed liquidity, not the real reserves.",
      source: { label: "fill.py", href: `${PX}/research/src/parallax_research/backtester/fill.py` },
    },
  ],
  status: {
    done: [
      "Rust collector with per-stage latency instrumentation and three benchmarked versions",
      "Look-ahead-safe replay backtester with CPMM fills and latency-aware execution",
      "Calibrated probability model, logical-constraint detector and dashboard",
    ],
    limits: [
      "The differential test covers probability state, not the feature calculations",
      "Live calibration: the model's Brier score (0.1482) is still worse than the market's (0.1438)",
      "The one real logical-constraint backtest (10 trades, +73% ROI) is luck, not evidence of edge",
      "Market metadata isn't backfilled; a restart re-exports some Parquet rows",
    ],
    next: ["Deployment and docs polish", "Curated production constraint groups", "An on-disk end-to-end benchmark"],
  },
  sources: [
    { label: "README", href: `${PX}/README.md` },
    { label: "latency report", href: `${PX}/benchmarks/latency-report.md` },
    { label: "v1 profile notes", href: `${PX}/benchmarks/v1-profile-notes.md` },
    { label: "differential test", href: `${PX}/crates/probability-engine/src/differential.rs` },
    { label: "backtester", href: "https://github.com/AshiqAhamed17/Parallax/tree/main/research/src/parallax_research/backtester" },
  ],
};

export const deepDives: DeepDive[] = [quietodds, parallax, zkAfterlife];

export const getDeepDive = (slug: string) => deepDives.find((d) => d.slug === slug) ?? null;
