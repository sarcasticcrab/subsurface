"use client";

import { useEffect, useRef, useState } from "react";

/*
  Water on the lens after the splash, and bubbles once we're under.
  Both run on the clock rather than the scroll, so they move naturally
  whether you scroll fast, slowly or not at all. Everything is seeded so
  the layout is irregular but the same on every visit.
*/

const LIGHT = "#DCFFC7";
const WATER = "#bfe9e2";

function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const gauss = (r: () => number) => (r() + r() + r() + r() - 2) / 2; // roughly -1..1, bunched in the middle
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));

/** Milliseconds since `running` last became true, updated every frame while running. */
export function useClock(running: boolean) {
  const [ms, setMs] = useState(0);
  const start = useRef(0);
  useEffect(() => {
    if (!running) {
      setMs(0);
      return;
    }
    start.current = performance.now();
    let id = 0;
    const tick = (now: number) => {
      setMs(now - start.current);
      id = requestAnimationFrame(tick);
    };
    id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  }, [running]);
  return ms;
}

/* ───────────── droplets on the lens ───────────── */

type Drop = { x: number; y: number; r: number; sx: number; sy: number; delay: number };

const DROPS: Drop[] = (() => {
  const r = rng(7);
  const out: Drop[] = [];
  // splashes land in clumps, with a scatter of strays
  const clumps = Array.from({ length: 7 }, () => ({ x: 15 + r() * 290, y: 10 + r() * 180, s: 10 + r() * 22 }));
  let tries = 0;
  while (out.length < 95 && tries < 4000) {
    tries++;
    const stray = r() < 0.3;
    const c = clumps[Math.floor(r() * clumps.length)];
    const x = stray ? r() * 320 : c.x + gauss(r) * c.s * 1.6;
    const y = stray ? r() * 200 : c.y + gauss(r) * c.s;
    // mostly tiny, a few big
    const rad = 0.45 + Math.pow(r(), 3.2) * 6.2;
    if (x < -4 || x > 324 || y < -4 || y > 204) continue;
    if (out.some((d) => Math.hypot(d.x - x, d.y - y) < d.r + rad + 0.6)) continue;
    out.push({ x, y, r: rad, sx: 1 + (r() - 0.5) * 0.22, sy: 1 + (r() - 0.5) * 0.18, delay: r() * 180 });
  }
  return out;
})();

type Run = { x: number; y0: number; len: number; w: number; dur: number; surges: number; phase: number; delay: number };

const RUNS: Run[] = [
  { x: 70, y0: 34, len: 104, w: 2.6, dur: 2600, surges: 3, phase: 0.4, delay: 260 },
  { x: 141, y0: 8, len: 150, w: 3.4, dur: 2300, surges: 4, phase: 1.7, delay: 120 },
  { x: 221, y0: 40, len: 118, w: 2.9, dur: 3000, surges: 3, phase: 2.9, delay: 420 },
];

/** Where a running drip's trail sits at height y. Fixed in space, so the trail never moves. */
const trailX = (run: Run, y: number) => run.x + 1.4 * Math.sin(y * 0.06 + run.phase) + 0.6 * Math.sin(y * 0.17 + run.phase * 2);

function DropShape({ d, k }: { d: Drop; k: number }) {
  const r = d.r * k;
  if (r < 0.05) return null;
  return (
    <g transform={`translate(${d.x} ${d.y}) scale(${d.sx} ${d.sy})`}>
      {/* faint shadow just below, where the drop sits on the glass */}
      <ellipse cx={0.25 * r} cy={0.35 * r} rx={r} ry={r} fill="#0d201c" fillOpacity=".18" />
      {/* the body of the drop: mostly see-through */}
      <circle r={r} fill={WATER} fillOpacity=".16" />
      {/* light gathers at the bottom of a drop, the opposite side to the highlight */}
      <ellipse cx={0} cy={0.38 * r} rx={0.68 * r} ry={0.4 * r} fill="#e9fff8" fillOpacity=".28" />
      {/* darker refracted edge round the top */}
      <path d={`M ${-r * 0.92} ${-r * 0.2} A ${r} ${r} 0 0 1 ${r * 0.92} ${-r * 0.2}`} stroke="#0d201c" strokeOpacity=".35" strokeWidth={Math.max(0.25, r * 0.16)} fill="none" />
      {r > 1 && <circle cx={-0.36 * r} cy={-0.42 * r} r={Math.max(0.25, 0.2 * r)} fill="#fff" fillOpacity=".9" />}
    </g>
  );
}

/** Water left on the camera glass after the splash. `ms` is time since the splash hit. */
export function LensWater({ ms }: { ms: number }) {
  return (
    <svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" className="ss-fill" aria-hidden="true">
      <g filter="url(#crayon3)">
        <rect width="320" height="200" fill="none" />
        {DROPS.map((d, i) => {
          // each drop splats on with a tiny overshoot
          const t = clamp((ms - d.delay) / 160);
          const k = t < 1 ? t * (1.18 - 0.18 * t) : 1;
          return <DropShape key={i} d={d} k={k} />;
        })}
        {RUNS.map((run, i) => {
          const t = clamp((ms - run.delay) / run.dur);
          // stick-slip: the drip hangs, surges, hangs again, never goes backwards
          const f = t - Math.sin(2 * Math.PI * run.surges * t) / (2 * Math.PI * run.surges);
          const head = run.y0 + run.len * f;
          const pts: string[] = [];
          for (let y = run.y0; y <= head; y += 2) pts.push(`${trailX(run, y).toFixed(2)},${y.toFixed(2)}`);
          const hx = trailX(run, head);
          const grow = clamp((ms - run.delay + 200) / 200);
          const hr = run.w * (0.75 + 0.25 * grow);
          return (
            <g key={i}>
              {pts.length > 1 && (
                <>
                  <polyline points={pts.join(" ")} stroke={WATER} strokeOpacity=".26" strokeWidth={run.w * 0.95} fill="none" strokeLinecap="round" strokeLinejoin="round" />
                  <polyline points={pts.join(" ")} stroke="#fff" strokeOpacity=".22" strokeWidth={run.w * 0.22} fill="none" strokeLinecap="round" transform="translate(-0.5 0)" />
                </>
              )}
              {/* the bead at the front of the run, a little fatter than its trail */}
              <g transform={`translate(${hx} ${head})`}>
                <ellipse cx={0.3} cy={0.5} rx={hr} ry={hr * 1.15} fill="#0d201c" fillOpacity=".18" />
                <path d={`M 0 ${-hr * 2.1} C ${hr * 0.45} ${-hr * 1.2} ${hr} ${-hr * 0.5} ${hr} 0 A ${hr} ${hr * 1.1} 0 0 1 ${-hr} 0 C ${-hr} ${-hr * 0.5} ${-hr * 0.45} ${-hr * 1.2} 0 ${-hr * 2.1} Z`} fill={WATER} fillOpacity=".3" />
                <ellipse cx={0} cy={hr * 0.4} rx={hr * 0.65} ry={hr * 0.4} fill="#e9fff8" fillOpacity=".3" />
                <circle cx={-hr * 0.35} cy={-hr * 0.35} r={Math.max(0.3, hr * 0.22)} fill="#fff" fillOpacity=".9" />
              </g>
            </g>
          );
        })}
      </g>
    </svg>
  );
}

/* ───────────── bubbles under the surface ───────────── */

type Bubble = { x0: number; r: number; speed: number; off: number; amp: number; freq: number; phase: number };

const BUBBLES: Bubble[] = (() => {
  const r = rng(21);
  // bubbles come up in loose streams from a few spots, plus some loners
  const vents = Array.from({ length: 6 }, () => ({ x: 10 + r() * 300, spread: 3 + r() * 9 }));
  return Array.from({ length: 70 }, () => {
    const loner = r() < 0.35;
    const v = vents[Math.floor(r() * vents.length)];
    const rad = 0.35 + Math.pow(r(), 2.6) * 5.2;
    return {
      x0: loner ? r() * 320 : v.x + gauss(r) * v.spread,
      r: rad,
      // bigger bubbles rise faster, with plenty of variation
      speed: 18 + rad * 11 + r() * 22,
      off: r() * 400,
      // small ones zig-zag, big ones rock gently
      amp: rad < 1.5 ? 1.5 + r() * 2.5 : 0.6 + r() * 1.4,
      freq: 1.5 + r() * 3.5,
      phase: r() * Math.PI * 2,
    };
  });
})();

/** The bubbles themselves, as an SVG group in the 320×200 drawing space. */
function BubbleField({ ms }: { ms: number }) {
  const s = ms / 1000;
  return (
    <g filter="url(#crayon3)">
      <rect width="320" height="200" fill="none" />
      {BUBBLES.map((b, i) => {
        const travel = 240;
        const y = 215 - ((b.off + s * b.speed) % travel);
        const x = b.x0 + b.amp * Math.sin(s * b.freq + b.phase) + 0.15 * (215 - y) * Math.sin(b.phase);
        // big bubbles flatten and wobble as they rise
        const wob = b.r > 2.4 ? 1 + 0.08 * Math.sin(s * 9 + b.phase) : 1;
        return (
          <g key={i} transform={`translate(${x.toFixed(2)} ${y.toFixed(2)}) scale(${wob} ${2 - wob})`}>
            <circle r={b.r} fill={LIGHT} fillOpacity=".05" stroke={LIGHT} strokeOpacity={b.r < 1 ? 0.55 : 0.75} strokeWidth={Math.max(0.3, b.r * 0.16)} />
            {b.r > 1.2 && <path d={`M ${-b.r * 0.55} ${-b.r * 0.2} A ${b.r * 0.6} ${b.r * 0.6} 0 0 1 ${-b.r * 0.1} ${-b.r * 0.62}`} stroke="#fff" strokeOpacity=".85" strokeWidth={Math.max(0.25, b.r * 0.12)} fill="none" strokeLinecap="round" />}
          </g>
        );
      })}
    </g>
  );
}

/**
 * Going under: a wavy waterline rises up the screen, wiping the drops off the lens.
 * Below the line it's the river, with bubbles; above it, whatever was there before.
 * `rise` goes 0 (line below the screen) → 1 (line above it); `ms` drives the waves and bubbles.
 */
export function Underwater({ rise, ms }: { rise: number; ms: number }) {
  const s = ms / 1000;
  const level = 214 - rise * 236;
  const pts: [number, number][] = [];
  for (let x = -30; x <= 350; x += 6) {
    pts.push([x, level + 2.4 * Math.sin(x * 0.045 + s * 2.1) + 1.1 * Math.sin(x * 0.12 - s * 3.3)]);
  }
  const line = pts.map(([x, y], i) => `${i ? "L" : "M"}${x} ${y.toFixed(2)}`).join(" ");
  return (
    <svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" className="ss-fill" aria-hidden="true">
      <defs>
        <clipPath id="uw-clip">
          <path d={`${line} L350 260 L-30 260 Z`} />
        </clipPath>
        <linearGradient id="uw-sheen" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#bfe9e2" stopOpacity=".28" />
          <stop offset="1" stopColor="#bfe9e2" stopOpacity="0" />
        </linearGradient>
      </defs>
      <g clipPath="url(#uw-clip)">
        <rect x="-40" y="-60" width="400" height="320" fill="#1f3b35" />
        {/* light coming down through the surface, just under the line */}
        <rect x="-40" y={level - 4} width="400" height="34" fill="url(#uw-sheen)" />
        <BubbleField ms={ms} />
      </g>
      <g filter="url(#crayon3)">
        <rect width="320" height="200" fill="none" />
        <path d={line} stroke="#bfe9e2" strokeWidth="2.6" fill="none" strokeLinecap="round" />
        <path d={line} stroke={LIGHT} strokeOpacity=".5" strokeWidth="1" fill="none" transform="translate(0 3.5)" strokeDasharray="10 7" />
      </g>
    </svg>
  );
}
