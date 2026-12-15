"use client";

import { useMemo, type Ref } from "react";

/* Hand-drawn dashed lines: thin, rice-shaped dashes that appear one at a time. Shared by the desktop and phone layouts. */

type Pt = [number, number];

/** Points along a path made of M, L and C commands, about every half a unit (frame units). */
function samplePath(d: string): Pt[] {
  const tok = d.match(/[MLC]|-?\d*\.?\d+/g) ?? [];
  const pts: Pt[] = [];
  let cmd = "M";
  let cur: Pt = [0, 0];
  let k = 0;
  const num = () => parseFloat(tok[k++]);
  while (k < tok.length) {
    if (/[MLC]/.test(tok[k])) cmd = tok[k++];
    if (cmd === "M") { cur = [num(), num()]; pts.push(cur); cmd = "L"; }
    else if (cmd === "L") {
      const p: Pt = [num(), num()];
      const n = Math.max(1, Math.ceil(Math.hypot(p[0] - cur[0], p[1] - cur[1]) * 2));
      for (let s = 1; s <= n; s++) pts.push([cur[0] + ((p[0] - cur[0]) * s) / n, cur[1] + ((p[1] - cur[1]) * s) / n]);
      cur = p;
    } else {
      const a: Pt = [num(), num()], b: Pt = [num(), num()], p: Pt = [num(), num()];
      const n = Math.max(4, Math.ceil((Math.hypot(a[0] - cur[0], a[1] - cur[1]) + Math.hypot(b[0] - a[0], b[1] - a[1]) + Math.hypot(p[0] - b[0], p[1] - b[1])) * 2));
      for (let s = 1; s <= n; s++) {
        const u = s / n, v = 1 - u;
        pts.push([v * v * v * cur[0] + 3 * v * v * u * a[0] + 3 * v * u * u * b[0] + u * u * u * p[0], v * v * v * cur[1] + 3 * v * v * u * a[1] + 3 * v * u * u * b[1] + u * u * u * p[1]]);
      }
      cur = p;
    }
  }
  return pts;
}

/**
 * Cuts a path into rice-shaped dashes, like a hand-drawn dotted line: thin, pointed at both ends,
 * and each one a little different in length, thickness and where it's fattest. Same path, same dashes, every time.
 */
export function riceDashes(d: string, single = false, trim = false): string[] {
  const pts = samplePath(d);
  const acc = [0];
  for (let i = 1; i < pts.length; i++) acc.push(acc[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
  const total = acc[acc.length - 1];
  let seed = 0;
  for (const c of d) seed = (seed * 31 + c.charCodeAt(0)) >>> 0;
  const rnd = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296);
  const at = (s: number): [Pt, Pt] => {
    let i = 1;
    while (i < acc.length - 1 && acc[i] < s) i++;
    const f = (s - acc[i - 1]) / (acc[i] - acc[i - 1] || 1);
    const p: Pt = [pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * f, pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * f];
    const L = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]) || 1;
    return [p, [-(pts[i][1] - pts[i - 1][1]) / L, (pts[i][0] - pts[i - 1][0]) / L]];
  };
  const out: string[] = [];
  let s = 0.5;
  let lastLen = Infinity;
  while (s < total) {
    const len = single ? total - 2 * s : Math.min(3.2 + rnd() * 1.6, total - s);
    const w = 0.32 + rnd() * 0.16; // half the thickness at its fattest
    const peak = 0.38 + rnd() * 0.24; // where along the dash it's fattest
    const side: Pt[] = [], other: Pt[] = [];
    const n = 8;
    for (let j = 0; j <= n; j++) {
      const q = j / n;
      const shape = q < peak ? Math.sin((q / peak) * Math.PI / 2) : Math.cos(((q - peak) / (1 - peak)) * Math.PI / 2);
      const [p, nr] = at(s + q * len);
      const h = w * Math.pow(shape, 0.7);
      side.push([p[0] + nr[0] * h, p[1] + nr[1] * h]);
      other.unshift([p[0] - nr[0] * h, p[1] - nr[1] * h]);
    }
    out.push("M" + [...side, ...other].map(([x, y]) => `${x.toFixed(2)} ${y.toFixed(2)}`).join(" L") + " Z");
    s += len + 2.2 + rnd() * 0.8;
    if (single) break;
    lastLen = len;
  }
  // for a line ending in an arrow, a stub left over at the very end reads as a gap before the arrowhead, so the
  // line stops at the last whole dash instead
  if (trim && !single && out.length > 1 && lastLen < 2.2) out.pop();
  return out;
}

/** A dashed line of rice-shaped dashes. `t` (0 → 1) says how much of it is showing: whole dashes only, one after another. */
export function RiceLine({ d, t = 1, fill, single = false, trim = false }: { d: string; t?: number; fill: string; single?: boolean; trim?: boolean }) {
  const dashes = useMemo(() => riceDashes(d, single, trim), [d, single, trim]);
  const shown = Math.floor(t * dashes.length + 1e-6);
  return <path d={dashes.slice(0, shown).join(" ")} fill={fill} />;
}


/** Where a line's last dash actually ends (dashes don't always reach the very end of the path). */
export function dashTip(d: string): [number, number] {
  const dashes = riceDashes(d, false, true);
  const nums = (dashes[dashes.length - 1].match(/-?\d*\.?\d+/g) ?? []).map(Number);
  // each dash is drawn down one side and back up the other; its 9th point is the far tip
  return [nums[16], nums[17]];
}

/**
 * The arrowhead used everywhere on the landing page: one thin pen stroke, slightly uneven, opening at about a right
 * angle, the same thickness as the dashes. Its point sits at (x, y) and it points along `rot` degrees (0 = right).
 */
export function ArrowHead({ x, y, rot, color }: { x: number; y: number; rot: number; color: string }) {
  return (
    <path
      d="M-1.75 1.97 Q-0.95 0.97 0 0 Q-0.9 -0.93 -1.85 -1.98"
      transform={`translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${rot})`}
      fill="none" stroke={color} strokeWidth={0.6} strokeLinecap="round" strokeLinejoin="round"
    />
  );
}

/** A dashed line with the arrowhead on the end, its point touching the last dash. */
export function ArrowLine({ d, t = 1, fill, rot }: { d: string; t?: number; fill: string; rot: number }) {
  const tip = useMemo(() => dashTip(d), [d]);
  return (
    <>
      {/* the last few dashes and the arrowhead land together, so the arrow never sits apart from its line */}
      <RiceLine d={d} t={t > 0.97 ? 1 : t} fill={fill} trim />
      {t > 0.97 && <ArrowHead x={tip[0]} y={tip[1]} rot={rot} color={fill} />}
    </>
  );
}

// a short, slightly wobbly line straight down, in the same rice dashes as the rest of the site
const CUE_PATH = "M2 0.5 C2.4 5 1.6 10 2 14 C2.3 16.5 1.8 18.2 2 20.2";
const CUE_DASHES = riceDashes(CUE_PATH, false, true);
export const CUE_TIP = dashTip(CUE_PATH);

/**
 * A nudge to scroll on the first screen: a few dashes appear one at a time going down, then clear from the top,
 * every few seconds, like the start of the line that runs through the whole story. It fades with the headline as
 * you scroll and is back when you return to the top, and with animation turned off it's simply a still dashed line.
 */
export function ScrollCue({ color = "#f2a7c3", height = 100, still = false, svgRef }: { color?: string; height?: number; still?: boolean; svgRef?: Ref<SVGSVGElement> }) {
  // once the reader starts scrolling, the arrow is shown whole and stays put, so the line can carry on from its tip
  return (
    <svg ref={svgRef} className={still ? "ss-cue ss-cue--still" : "ss-cue"} viewBox="-1 0 6 25" style={{ height, width: (height * 6) / 25 }} aria-hidden="true">
      {CUE_DASHES.map((d, i) => (
        <path key={i} d={d} fill={color} style={{ animationDelay: `${0.3 * i}s` }} />
      ))}
      <g style={{ animationDelay: `${0.3 * CUE_DASHES.length}s` }}><ArrowHead x={CUE_TIP[0]} y={CUE_TIP[1] + 0.1} rot={90} color={color} /></g>
    </svg>
  );
}
