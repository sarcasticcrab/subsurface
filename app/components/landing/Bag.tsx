"use client";

import { useClock } from "./Water";

/*
  A plastic carrier bag drifting right to left through the water behind the frogs.
  It's stop motion on purpose: the bag swaps between six hand-shaped poses about
  eight times a second, and its position only updates on those same beats, so it
  moves in little steps like the rest of the drawings rather than gliding.
  The poses loop smoothly, so the bag looks like it's slowly filling and emptying
  with water as it tumbles along.
*/

const POSES = 6;
const FPS = 8;

type Pt = [number, number];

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

/** Closed smooth curve through the points (Catmull-Rom turned into Béziers). */
function smooth(pts: Pt[]) {
  const n = pts.length;
  const at = (i: number) => pts[(i + n) % n];
  let d = `M${pts[0][0].toFixed(2)} ${pts[0][1].toFixed(2)}`;
  for (let i = 0; i < n; i++) {
    const [p0, p1, p2, p3] = [at(i - 1), at(i), at(i + 1), at(i + 2)];
    const c1: Pt = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2: Pt = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C${c1[0].toFixed(2)} ${c1[1].toFixed(2)} ${c2[0].toFixed(2)} ${c2[1].toFixed(2)} ${p2[0].toFixed(2)} ${p2[1].toFixed(2)}`;
  }
  return d + " Z";
}

// the bag at rest: opening and handles at the top, bottom seam at the bottom
const BODY: Pt[] = [
  [-9, -11], [-11, -4], [-11.5, 3], [-10, 9], [-5, 12.5], [1, 13], [6.5, 12], [10.5, 8], [11.5, 1], [10.5, -5], [9, -11],
  [5, -8.5], [0, -11.5], [-5, -8.5],
];

type Pose = { body: string; handles: string[]; crinkles: string[]; fold: string };

const SHAPES: Pose[] = (() => {
  const r = rng(11);
  const wob = BODY.map(() => ({ ax: 0.8 + r() * 1.8, ay: 0.8 + r() * 1.8, px: r() * 6.28, py: r() * 6.28 }));
  return Array.from({ length: POSES }, (_, i) => {
    const ph = (i / POSES) * Math.PI * 2;
    // it fills with water and empties again
    const sx = 1 + 0.13 * Math.sin(ph);
    const sy = 1 - 0.09 * Math.sin(ph);
    const body: Pt[] = BODY.map(([x, y], j) => [
      x * sx + wob[j].ax * Math.sin(ph + wob[j].px),
      y * sy + wob[j].ay * Math.cos(ph + wob[j].py),
    ]);
    const [tl, tr] = [body[0], body[10]];
    const f = (k: number) => Math.sin(ph + k);
    const handles = [
      // left handle loop, flapping
      `M${tl[0].toFixed(2)} ${tl[1].toFixed(2)} C${(tl[0] - 4 + 2 * f(1)).toFixed(2)} ${(tl[1] - 12 + 2 * f(2)).toFixed(2)} ${(tl[0] + 6 + 2 * f(3)).toFixed(2)} ${(tl[1] - 13 + 1.5 * f(4)).toFixed(2)} ${(tl[0] + 5).toFixed(2)} ${(tl[1] + 1.5).toFixed(2)}`,
      // right handle loop, a beat behind
      `M${(tr[0] - 5).toFixed(2)} ${(tr[1] + 1.5).toFixed(2)} C${(tr[0] - 6 + 2 * f(2.5)).toFixed(2)} ${(tr[1] - 11 + 2 * f(1.5)).toFixed(2)} ${(tr[0] + 5 + 2 * f(0.5)).toFixed(2)} ${(tr[1] - 12 + 2 * f(3.5)).toFixed(2)} ${tr[0].toFixed(2)} ${tr[1].toFixed(2)}`,
    ];
    // creases in the plastic shift as it moves
    const crinkles = [
      `M${-6 + f(0)} ${-2 + f(1)} q${3 + f(2)} ${2 + f(3)} ${5} ${0.5 + f(4)}`,
      `M${1 + f(2)} ${3 + f(0)} q${2 + f(1)} ${-2 + f(4)} ${5 + f(3)} ${-1}`,
      `M${-3 + f(5)} ${8 + f(2)} q${3} ${1.5 + f(1)} ${6 + f(0)} ${-0.5}`,
      `M${-8 + f(3)} ${5 + f(5)} l${2 + f(2)} ${3}`,
    ];
    const fold = `M${(body[2][0] + 2).toFixed(2)} ${body[2][1].toFixed(2)} Q${(body[3][0] + 5).toFixed(2)} ${(body[3][1] + 1).toFixed(2)} ${(body[4][0] + 3).toFixed(2)} ${(body[4][1] - 2).toFixed(2)}`;
    return { body: smooth(body), handles, crinkles, fold };
  });
})();

export function CarrierBag() {
  const ms = useClock(true);
  // everything moves on the stop-motion beat
  const beat = Math.floor((ms / 1000) * FPS);
  const t = beat / FPS;
  const pose = SHAPES[beat % POSES];
  // drifts right to left, then waits off-screen for a few seconds before coming round again
  const x = 352 - ((t * 13 + 70) % 500);
  const y = 103 + 6 * Math.sin(t * 0.33) + 2.5 * Math.sin(t * 1.15);
  // slow tumble, handles trailing behind
  const rot = -18 + 16 * Math.sin(t * 0.42) + 4 * Math.sin((beat % POSES) * 1.05);
  if (x < -30) return null;
  return (
    <g filter="url(#crayon3)" transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${rot.toFixed(1)}) scale(0.95)`} aria-hidden="true">
      {/* see-through white plastic */}
      <path d={pose.body} fill="#eef3ee" fillOpacity=".38" stroke="#f4f8f4" strokeOpacity=".8" strokeWidth=".8" strokeLinejoin="round" />
      {/* a faded shop logo printed on the side */}
      <ellipse cx="0.5" cy="2" rx="4.2" ry="3" fill="#e8434f" fillOpacity=".22" />
      <path d={pose.fold} stroke="#8fa79e" strokeOpacity=".55" strokeWidth="1.1" fill="none" strokeLinecap="round" />
      {pose.crinkles.map((c, i) => (
        <path key={i} d={c} stroke="#ffffff" strokeOpacity=".55" strokeWidth=".6" fill="none" strokeLinecap="round" />
      ))}
      {pose.handles.map((h, i) => (
        <path key={i} d={h} stroke="#f4f8f4" strokeOpacity=".8" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      ))}
    </g>
  );
}
