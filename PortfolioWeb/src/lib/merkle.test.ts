/// <reference types="bun" />
import { describe, expect, test } from "bun:test";
import { createHash } from "node:crypto";
import { buildTree, hashLeaf, merkleRoot, proofFor, toHex, verifyProof, type Day } from "./merkle";

const days = (n: number): Day[] =>
  Array.from({ length: n }, (_, i) => ({
    date: new Date(Date.UTC(2026, 0, 1 + i)).toISOString().slice(0, 10),
    count: (i * 7) % 13,
  }));

const nodeSha = (buf: Buffer) => createHash("sha256").update(buf).digest();

describe("merkle", () => {
  test("leaf hash is sha256 of 'date:count'", async () => {
    const leaf = await hashLeaf({ date: "2026-12-01", count: 5 });
    expect(toHex(leaf)).toBe(nodeSha(Buffer.from("2026-12-01:5")).toString("hex"));
  });

  test("root matches an independent node:crypto implementation", async () => {
    const input = days(8);
    let level: Buffer[] = input.map((d) => nodeSha(Buffer.from(`${d.date}:${d.count}`)));
    while (level.length > 1) {
      const next: Buffer[] = [];
      for (let i = 0; i < level.length; i += 2) next.push(nodeSha(Buffer.concat([level[i], level[i + 1]])));
      level = next;
    }
    expect(await merkleRoot(input)).toBe(level[0].toString("hex"));
  });

  test("every leaf of a 256-day tree verifies against the root", async () => {
    const input = days(256);
    const levels = await buildTree(input);
    const root = toHex(levels[levels.length - 1][0]);
    expect(levels).toHaveLength(9); // depth 8
    for (const i of [0, 1, 127, 128, 254, 255]) {
      const proof = proofFor(levels, i);
      expect(proof).toHaveLength(8);
      expect((await verifyProof(input[i], proof, root)).ok).toBe(true);
    }
  });

  test("a tampered count fails verification", async () => {
    const input = days(256);
    const levels = await buildTree(input);
    const root = toHex(levels[levels.length - 1][0]);
    const forged = { ...input[42], count: input[42].count + 1 };
    expect((await verifyProof(forged, proofFor(levels, 42), root)).ok).toBe(false);
  });

  test("onStep reports each depth on the way up", async () => {
    const input = days(16);
    const levels = await buildTree(input);
    const depths: number[] = [];
    await verifyProof(input[5], proofFor(levels, 5), toHex(levels[4][0]), (d) => {
      depths.push(d);
    });
    expect(depths).toEqual([0, 1, 2, 3]);
  });

  test("rejects a non power-of-two leaf count", async () => {
    expect(buildTree(days(10))).rejects.toThrow("power-of-two");
  });
});
