/// <reference types="bun" />
import { describe, expect, test } from "bun:test";
import { marqueeFor, type MarqueeData } from "./marquee";

const data: MarqueeData = {
  source: "github",
  root: "4ee8a2fa0123456789abcdef",
  lifetime: 1397,
  streak: 5,
  findings: { high: 13, reports: 6 },
  ethglobal: 3,
};

const text = (skin: Parameters<typeof marqueeFor>[0], d: MarqueeData) =>
  marqueeFor(skin, d)!
    .items.map((i) => `${i.key} ${i.delta ?? ""} ${i.value}`)
    .join(" | ");

describe("marquee", () => {
  test("dark and light have no marquee", () => {
    expect(marqueeFor("dark", data)).toBeNull();
    expect(marqueeFor("light", data)).toBeNull();
  });

  test("themed marquees carry the live numbers", () => {
    for (const skin of ["wolf", "f1", "jarvis"] as const) {
      const t = text(skin, data);
      expect(t).toContain("0x4ee8a2fa");
      expect(t).toContain("1,397");
    }
    expect(text("wolf", data)).toContain("HIGHS ▲ 13");
    expect(text("f1", data)).toContain("5 DAYS NO PIT STOP");
  });

  test("numbers move when the data moves", () => {
    const next = { ...data, lifetime: 1400, root: "deadbeef00", findings: { high: 14, reports: 7 } };
    const t = text("wolf", next);
    expect(t).toContain("1,400");
    expect(t).toContain("0xdeadbeef");
    expect(t).not.toContain("1,397");
  });

  test("no fake numbers when GitHub is unavailable", () => {
    const off = { ...data, source: "unavailable" as const, lifetime: null, streak: 0 };
    expect(text("f1", off)).toContain("TIMING UNAVAILABLE");
    expect(text("jarvis", off)).toContain("TELEMETRY OFFLINE");
    expect(text("wolf", off)).toContain("CONTRIBS  —");
  });

  test("project facts come from site config", () => {
    expect(text("wolf", data)).toContain("194K ev/s");
    expect(text("f1", data)).toContain("QUIETODDS 177 TESTS");
  });
});
