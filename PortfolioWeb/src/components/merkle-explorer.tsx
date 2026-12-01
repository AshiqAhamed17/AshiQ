"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { buildTree, proofFor, toHex, verifyProof, type Day, type ProofStep } from "@/lib/merkle";
import { useSkin } from "@/components/skin-picker";
import { EVENTS, on } from "@/lib/site-events";

interface Props {
  days: Day[];
  /** Root computed on the server; the browser re-derives it and must match. */
  root: string;
  source: "github" | "unavailable";
}

type Verify =
  | { state: "idle" }
  | { state: "running"; depth: number; digest: string }
  | { state: "done"; ok: boolean; rootHex: string };

const BAR = 34; // commit-bar zone under the leaves, px
const STEP_MS = 170;

const css = (name: string) => getComputedStyle(document.documentElement).getPropertyValue(name).trim();

function rgba(hex: string, a: number) {
  if (/^#[0-9a-f]{6}$/i.test(hex)) {
    const n = parseInt(hex.slice(1), 16);
    return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`;
  }
  return hex;
}

const reducedMotion = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export default function MerkleExplorer({ days, root, source }: Props) {
  const skin = useSkin();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [levels, setLevels] = useState<Uint8Array[][] | null>(null);
  const [pin, setPin] = useState(-1);
  const [verify, setVerify] = useState<Verify>({ state: "idle" });

  // Drawing state lives in refs so the animation loop never re-renders React.
  const hoverRef = useRef(-1);
  const pinRef = useRef(-1);
  const verifyDepthRef = useRef(-1); // -1 idle, 0..depth while climbing, depth+1 done
  const skinRef = useRef(skin);
  const sizeRef = useRef({ w: 0, h: 0 });
  const posRef = useRef<[number, number][][]>([]);
  const bornRef = useRef(0);
  const pulsesRef = useRef<{ leaf: number; t: number }[]>([]);

  const n = days.length;
  const depth = Math.log2(n);
  const maxCount = Math.max(1, ...days.map((d) => d.count));

  useEffect(() => {
    skinRef.current = skin;
  }, [skin]);

  // Build the real SHA-256 tree in the browser.
  useEffect(() => {
    let alive = true;
    buildTree(days).then((lv) => alive && setLevels(lv));
    return () => {
      alive = false;
    };
  }, [days]);

  const clientRoot = levels ? toHex(levels[levels.length - 1][0]) : null;

  const layout = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    if (!rect.width) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    sizeRef.current = { w: rect.width, h: rect.height };
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    canvas.getContext("2d")?.setTransform(dpr, 0, 0, dpr, 0, 0);

    const { w, h } = sizeRef.current;
    const top = 48; // headroom for the root label above the f1 flag / jarvis rings
    const leafY = h - BAR - 14;
    const pos: [number, number][][] = [];
    for (let lv = 0; lv <= depth; lv++) {
      const count = n >> lv;
      const y = leafY - Math.pow(lv / depth, 0.8) * (leafY - top);
      pos.push(Array.from({ length: count }, (_, i) => [10 + ((i + 0.5) / count) * (w - 20), y]));
    }
    posRef.current = pos;
  }, [depth, n]);

  // Animation loop.
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    bornRef.current = performance.now();
    const reduce = reducedMotion();
    let raf = 0;

    const pathOf = (i: number) => {
      const p: number[] = [];
      for (let lv = 0; lv <= depth; lv++) {
        p.push(i);
        i >>= 1;
      }
      return p;
    };

    const curve = (a: [number, number], b: [number, number]) => {
      ctx.beginPath();
      ctx.moveTo(a[0], a[1]);
      const my = (a[1] + b[1]) / 2;
      ctx.bezierCurveTo(a[0], my, b[0], my, b[0], b[1]);
      ctx.stroke();
    };

    const draw = (now: number) => {
      const { w, h } = sizeRef.current;
      const pos = posRef.current;
      if (!w || pos.length === 0) return;
      const s = skinRef.current;
      const fg = css("--tree");
      const pr = s === "f1" ? css("--purple") : css("--proven");
      const pu = css("--public");
      const dim = css("--dim");
      const mute = css("--mute");
      const text = css("--fg");

      ctx.clearRect(0, 0, w, h);
      const grow = reduce ? 1 : Math.min(1, (now - bornRef.current) / 1600);
      const focus = pinRef.current >= 0 ? pinRef.current : hoverRef.current;
      const path = focus >= 0 ? pathOf(focus) : null;
      const vd = verifyDepthRef.current;
      const climbed = (lv: number) => vd < 0 || lv < vd;

      // edges
      for (let lv = 0; lv < depth; lv++) {
        if (lv / depth > grow) break;
        const alpha = 0.08 + (lv / depth) * 0.22;
        for (let i = 0; i < pos[lv].length; i++) {
          const on = path && path[lv] === i;
          const sib = path && (path[lv] ^ 1) === i;
          ctx.lineWidth = on ? 1.8 : 1;
          ctx.strokeStyle = on ? (climbed(lv) ? pr : rgba(pr, 0.35)) : sib ? rgba(pu, 0.9) : rgba(fg, path ? alpha * 0.6 : alpha);
          curve(pos[lv][i], pos[lv + 1][i >> 1]);
        }
      }

      // idle pulses climbing to the root
      if (!reduce && !path) {
        for (const p of pulsesRef.current) {
          const lv = Math.floor(p.t);
          const f = p.t - lv;
          if (lv >= depth) continue;
          const i = p.leaf >> lv;
          const a = pos[lv][i];
          const b = pos[lv + 1][i >> 1];
          const my = (a[1] + b[1]) / 2;
          const u = 1 - f;
          const x = u * u * u * a[0] + 3 * u * u * f * a[0] + 3 * u * f * f * b[0] + f * f * f * b[0];
          const y = u * u * u * a[1] + 3 * u * u * f * my + 3 * u * f * f * my + f * f * f * b[1];
          ctx.fillStyle = pr;
          ctx.beginPath();
          ctx.arc(x, y, 1.8, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // commit bars under the leaves
      const leafY = pos[0][0][1];
      const bw = Math.max(1, (w - 20) / n - 0.6);
      days.forEach((d, i) => {
        const [x] = pos[0][i];
        // √ scale: one huge day would otherwise flatten every other bar.
        const k = Math.sqrt(d.count / maxCount);
        const sib = path && (path[0] ^ 1) === i;
        ctx.fillStyle = i === focus ? pr : sib ? pu : rgba(fg, d.count ? 0.25 + 0.6 * k : 0.08);
        ctx.fillRect(x - bw / 2, leafY + 8, bw, d.count ? 2 + k * (BAR - 4) : 1);
      });

      // month ticks
      ctx.font = '10px "JetBrains Mono", ui-monospace, monospace';
      ctx.textAlign = "left";
      ctx.fillStyle = dim;
      days.forEach((d, i) => {
        if (d.date.endsWith("-01")) {
          const [x] = pos[0][i];
          const month = new Date(`${d.date}T00:00:00Z`).toLocaleString("en", { month: "short", timeZone: "UTC" }).toLowerCase();
          ctx.fillText(month, x + 2, h - 2);
          ctx.fillRect(x, leafY + 6, 1, BAR + 2);
        }
      });

      // path + sibling nodes
      if (path) {
        path.forEach((i, lv) => {
          const [x, y] = pos[lv][i];
          ctx.fillStyle = vd < 0 || lv <= vd ? pr : rgba(pr, 0.35);
          ctx.beginPath();
          ctx.arc(x, y, lv === 0 ? 3.5 : 2.6, 0, Math.PI * 2);
          ctx.fill();
        });
        path.slice(0, depth).forEach((i, lv) => {
          const [x, y] = pos[lv][i ^ 1];
          ctx.strokeStyle = pu;
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.arc(x, y, 2.6, 0, Math.PI * 2);
          ctx.stroke();
        });
      }

      // root, plus skin flourishes
      if (grow >= 1) {
        const [x, y] = pos[depth][0];
        ctx.fillStyle = vd > depth ? pr : fg;
        ctx.beginPath();
        ctx.arc(x, y, 4.5, 0, Math.PI * 2);
        ctx.fill();

        if (s === "f1") {
          const sq = 4;
          ctx.fillStyle = fg;
          ctx.fillRect(x, y - 26, 1.5, 26);
          for (let r = 0; r < 3; r++)
            for (let c = 0; c < 5; c++) {
              ctx.fillStyle = (r + c) % 2 ? css("--bg") : "#fff";
              ctx.fillRect(x + 2 + c * sq, y - 26 + r * sq, sq, sq);
            }
        }
        if (s === "jarvis") {
          const t = now / 1000;
          (
            [
              [11, 1.6, 0.9],
              [17, -1.1, 0.6],
              [23, 0.7, 0.35],
            ] as const
          ).forEach(([r, sp, a], j) => {
            ctx.strokeStyle = rgba(fg, a);
            ctx.lineWidth = j === 0 ? 2 : 1;
            for (let q = 0; q < 3; q++) {
              const st = t * sp + q * 2.094;
              ctx.beginPath();
              ctx.arc(x, y, r, st, st + 1.3);
              ctx.stroke();
            }
          });
        }

        ctx.fillStyle = mute;
        ctx.textAlign = "center";
        ctx.font = '11px "JetBrains Mono", ui-monospace, monospace';
        ctx.fillText(`root 0x${root.slice(0, 8)}`, x, y - (s === "jarvis" ? 28 : s === "f1" ? 30 : 10));

        if (focus >= 0) {
          const d = days[focus];
          const [lx, ly] = pos[0][focus];
          ctx.textAlign = lx > w - 120 ? "right" : lx < 120 ? "left" : "center";
          ctx.fillStyle = text;
          ctx.fillText(`${d.date} · ${d.count}`, lx, ly - 8);
        }
      }
    };

    const loop = (now: number) => {
      if (!reduce) {
        if (Math.random() < 0.025 && pulsesRef.current.length < 6) {
          pulsesRef.current.push({ leaf: Math.floor(Math.random() * n), t: 0 });
        }
        pulsesRef.current.forEach((p) => (p.t += 0.035));
        pulsesRef.current = pulsesRef.current.filter((p) => p.t < depth);
      }
      draw(now);
      raf = requestAnimationFrame(loop);
    };

    layout();
    raf = requestAnimationFrame(loop);
    const ro = new ResizeObserver(layout);
    ro.observe(canvas);
    document.fonts?.ready.then(layout);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, [days, depth, layout, maxCount, n, root]);

  const leafAt = (clientX: number) => {
    const rect = canvasRef.current!.getBoundingClientRect();
    const i = Math.round(((clientX - rect.left - 10) / (rect.width - 20)) * n - 0.5);
    return Math.max(0, Math.min(n - 1, i));
  };

  const select = (i: number) => {
    pinRef.current = i;
    verifyDepthRef.current = -1;
    setPin(i);
    setVerify({ state: "idle" });
  };

  const runVerify = async () => {
    if (pin < 0 || !levels) return;
    const reduce = reducedMotion();
    verifyDepthRef.current = 0;
    const result = await verifyProof(days[pin], proofFor(levels, pin), root, async (d, digest) => {
      verifyDepthRef.current = d + 1;
      setVerify({ state: "running", depth: d, digest: toHex(digest) });
      if (!reduce) await new Promise((r) => setTimeout(r, STEP_MS));
    });
    verifyDepthRef.current = depth + 1;
    setVerify({ state: "done", ...result });
  };

  // "prove latest day" from the command palette.
  const rootRef = useRef<HTMLDivElement>(null);
  useEffect(
    () =>
      on<number>(EVENTS.merklePin, (i) => {
        select(i < 0 ? n - 1 : i);
        rootRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
        canvasRef.current?.focus({ preventScroll: true });
      }),
    [n],
  );

  const proof: ProofStep[] | null = pin >= 0 && levels ? proofFor(levels, pin) : null;
  const doneDepth = verify.state === "running" ? verify.depth : verify.state === "done" ? depth : -1;

  return (
    <div ref={rootRef}>
      <p className="mb-4 flex justify-between gap-2.5 text-xs text-dim">
        <span>
          merkle(github contributions) · {n} days · depth {depth}
        </span>
        <span>{source === "github" ? "sha-256 · live" : "github unavailable"}</span>
      </p>

      <div className="relative h-[230px] md:h-[300px]">
        <canvas
          ref={canvasRef}
          tabIndex={0}
          aria-label="Merkle tree of daily GitHub contributions. Click a day, or use the arrow keys, to build its inclusion proof; Enter verifies it."
          className="block h-full w-full cursor-crosshair touch-none"
          onPointerMove={(e) => (hoverRef.current = leafAt(e.clientX))}
          onPointerLeave={() => (hoverRef.current = -1)}
          onClick={(e) => select(leafAt(e.clientX))}
          onKeyDown={(e) => {
            if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
              e.preventDefault();
              const base = pin < 0 ? n - 1 : pin;
              select(Math.max(0, Math.min(n - 1, base + (e.key === "ArrowRight" ? 1 : -1))));
            }
            if (e.key === "Enter") runVerify();
          }}
        />
      </div>

      <div className="mt-2 flex flex-wrap gap-4 text-[11.5px] text-dim">
        <span>
          <i className="mr-1.5 inline-block h-0.5 w-3.5 bg-proven align-middle" />
          path to root
        </span>
        <span>
          <i className="mr-1.5 inline-block h-0.5 w-3.5 bg-public align-middle" />
          sibling hashes (the proof)
        </span>
        <span>bar height ∝ √ contributions per day</span>
      </div>

      <div className="mt-3.5 min-h-[150px] border-t border-dashed border-line pt-3 text-xs tabular-nums" aria-live="polite">
        {pin < 0 || !proof ? (
          <p className="text-dim">› click any day to build its inclusion proof, then verify it against the root.</p>
        ) : (
          <>
            <div className="mb-2 flex flex-wrap items-center justify-between gap-2.5">
              <b className="font-medium">
                proof · {days[pin].date} · {days[pin].count} contributions · leaf 0x{toHex(levels![0][pin]).slice(0, 10)}
              </b>
              <span className="flex gap-2">
                <button type="button" onClick={runVerify} disabled={verify.state === "running"} className="border border-line px-2.5 py-1 hover:border-foreground disabled:opacity-50">
                  verify ▸
                </button>
                <button type="button" onClick={() => select(-1)} className="border border-line px-2.5 py-1 hover:border-foreground">
                  clear
                </button>
              </span>
            </div>
            <ol className="grid grid-cols-1 gap-x-4.5 gap-y-0.5 md:grid-cols-2">
              {proof.map((step, d) => (
                <li key={d} className={`truncate transition-colors ${d <= doneDepth ? "text-proven" : "text-public"}`}>
                  d{d} {step.side === "left" ? "L" : "R"} 0x{toHex(step.sibling).slice(0, 16)}
                </li>
              ))}
            </ol>
            <p className={`mt-2 ${verify.state === "done" ? (verify.ok ? "text-proven" : "text-sev") : "text-mute"}`}>
              {verify.state === "idle" &&
                `${depth} sibling hashes. That's all a verifier needs, not the other ${n - 1} leaves.`}
              {verify.state === "running" && `sha256 at d${verify.depth} → 0x${verify.digest.slice(0, 16)}`}
              {verify.state === "done" &&
                (verify.ok
                  ? `✓ your browser recomputed root 0x${verify.rootHex.slice(0, 16)}, matching the server. ${days[pin].date} is in the tree.`
                  : `✗ recomputed 0x${verify.rootHex.slice(0, 16)}, server root is 0x${root.slice(0, 16)}`)}
            </p>
          </>
        )}
        {clientRoot && clientRoot !== root && (
          <p className="mt-2 text-sev">browser root 0x{clientRoot.slice(0, 16)} does not match the server root.</p>
        )}
      </div>
    </div>
  );
}
