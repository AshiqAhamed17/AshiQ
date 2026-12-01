/**
 * A real SHA-256 Merkle tree over daily GitHub contributions.
 *
 *   leaf  = sha256(utf8("YYYY-MM-DD:<count>"))
 *   node  = sha256(left ‖ right)            (raw 32-byte digests concatenated)
 *
 * Uses the Web Crypto API, which exists in Node, the Edge runtime and every
 * browser, so the server computes the root and the visitor's browser can
 * re-verify any inclusion proof against it with the exact same code.
 */

export interface Day {
  date: string; // YYYY-MM-DD
  count: number;
}

export interface ProofStep {
  /** Sibling digest at this depth. */
  sibling: Uint8Array;
  /** Which side the sibling sits on when hashing up. */
  side: "left" | "right";
}

const encoder = new TextEncoder();

async function sha256(data: Uint8Array): Promise<Uint8Array> {
  return new Uint8Array(await crypto.subtle.digest("SHA-256", data as BufferSource));
}

export function toHex(bytes: Uint8Array): string {
  let out = "";
  for (const b of bytes) out += b.toString(16).padStart(2, "0");
  return out;
}

export function hashLeaf(day: Day): Promise<Uint8Array> {
  return sha256(encoder.encode(`${day.date}:${day.count}`));
}

export function hashPair(left: Uint8Array, right: Uint8Array): Promise<Uint8Array> {
  const buf = new Uint8Array(left.length + right.length);
  buf.set(left, 0);
  buf.set(right, left.length);
  return sha256(buf);
}

const isPowerOfTwo = (n: number) => n > 0 && (n & (n - 1)) === 0;

/**
 * All levels of the tree: levels[0] are the leaves, levels[depth] is [root].
 * The leaf count must be a power of two (the site uses 256 days).
 */
export async function buildTree(days: Day[]): Promise<Uint8Array[][]> {
  if (!isPowerOfTwo(days.length)) {
    throw new Error(`Merkle tree needs a power-of-two leaf count, got ${days.length}`);
  }
  const levels: Uint8Array[][] = [await Promise.all(days.map(hashLeaf))];
  while (levels[levels.length - 1].length > 1) {
    const prev = levels[levels.length - 1];
    const next: Promise<Uint8Array>[] = [];
    for (let i = 0; i < prev.length; i += 2) next.push(hashPair(prev[i], prev[i + 1]));
    levels.push(await Promise.all(next));
  }
  return levels;
}

export async function merkleRoot(days: Day[]): Promise<string> {
  const levels = await buildTree(days);
  return toHex(levels[levels.length - 1][0]);
}

/** Sibling path for the leaf at `index`, ordered leaf → root. */
export function proofFor(levels: Uint8Array[][], index: number): ProofStep[] {
  const proof: ProofStep[] = [];
  let i = index;
  for (let lv = 0; lv < levels.length - 1; lv++) {
    const isRight = (i & 1) === 1;
    proof.push({ sibling: levels[lv][isRight ? i - 1 : i + 1], side: isRight ? "left" : "right" });
    i >>= 1;
  }
  return proof;
}

/**
 * Recomputes the root from a leaf and its proof. `onStep` fires after each
 * hash (depth, digest) so the UI can animate the climb.
 */
export async function verifyProof(
  day: Day,
  proof: ProofStep[],
  expectedRootHex: string,
  onStep?: (depth: number, digest: Uint8Array) => void | Promise<void>,
): Promise<{ ok: boolean; rootHex: string }> {
  let h = await hashLeaf(day);
  for (let d = 0; d < proof.length; d++) {
    const { sibling, side } = proof[d];
    h = side === "left" ? await hashPair(sibling, h) : await hashPair(h, sibling);
    await onStep?.(d, h);
  }
  const rootHex = toHex(h);
  return { ok: rootHex === expectedRootHex, rootHex };
}
