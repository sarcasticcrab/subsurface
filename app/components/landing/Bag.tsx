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

// the bag at rest, side on like it's caught in a current: body billowing down and to the right,
// one handle stretched out to the left, the other standing up
const BODY: Pt[] = ([
  [-5, -7], [1, -9], [6, -11], [11, -7.5], [15, -2], [16.5, 5], [15, 11], [11.5, 15], [6, 14.5], [1, 16],
  [-3.5, 18.5], [-8, 15], [-10.5, 8], [-11, 1.5], [-9, -3],
] as Pt[]).map(([x, y]) => [x * 1.25, y * 1.2] as Pt);

type Pose = { body: string; handles: string[]; folds: string[]; shines: string[] };

const SHAPES: Pose[] = (() => {
  const r = rng(11);
  const wob = BODY.map(() => ({ ax: 0.5 + r() * 1.1, ay: 0.5 + r() * 1.1, px: r() * 6.28, py: r() * 6.28 }));
  return Array.from({ length: POSES }, (_, i) => {
    const ph = (i / POSES) * Math.PI * 2;
    // it fills with water and empties again
    const sx = 1 + 0.1 * Math.sin(ph);
    const sy = 1 - 0.07 * Math.sin(ph);
    const b: Pt[] = BODY.map(([x, y], j) => [
      x * sx + wob[j].ax * Math.sin(ph + wob[j].px),
      y * sy + wob[j].ay * Math.cos(ph + wob[j].py),
    ]);
    const f = (k: number, a = 1) => (a * Math.sin(ph + k)).toFixed(2);
    const n = (v: number) => v.toFixed(2);
    // handles are flat bands of plastic, drawn as wide see-through loops
    const handles = [
      `M${n(b[13][0] + 1)} ${n(b[13][1])} C${n(-17 + +f(1, 1.5))} ${n(-0.5 + +f(2))} ${n(-26 + +f(3, 2))} ${n(-4 + +f(4, 1.5))} ${n(-27 + +f(2, 2))} ${n(-8 + +f(5))} C${n(-28 + +f(1, 2))} ${n(-11.5 + +f(3))} ${n(-21 + +f(4))} ${n(-11 + +f(0))} ${n(-15)} ${n(-8 + +f(2, 0.6))} C${n(-11)} ${n(-6.5)} ${n(b[0][0] - 2)} ${n(b[0][1])} ${n(b[0][0])} ${n(b[0][1])}`,
      `M${n(b[1][0])} ${n(b[1][1])} C${n(0 + +f(2))} ${n(-16 + +f(1))} ${n(2 + +f(3, 1.5))} ${n(-23 + +f(0, 1.5))} ${n(6.5 + +f(4))} ${n(-24 + +f(5))} C${n(11 + +f(1, 1.5))} ${n(-25 + +f(2))} ${n(12.5 + +f(3))} ${n(-18 + +f(4))} ${n(b[3][0] - 1)} ${n(b[3][1] - 1)}`,
    ];
    // grey creases where the plastic folds, and white edges where it catches the light
    const folds = [
      `M${n(b[1][0])} ${n(b[1][1] + 2)} C${n(3 + +f(1))} ${n(-1)} ${n(6 + +f(2))} ${n(6 + +f(0))} ${n(b[7][0] - 1)} ${n(b[7][1] - 2)}`,
      `M${n(b[14][0] + 2)} ${n(b[14][1] + 1)} C${n(-4 + +f(3))} ${n(4 + +f(1))} ${n(-3 + +f(5))} ${n(11)} ${n(b[10][0] + 1)} ${n(b[10][1] - 3)}`,
      `M${n(b[4][0] - 2)} ${n(b[4][1])} Q${n(9 + +f(2))} ${n(5 + +f(4))} ${n(b[6][0] - 2)} ${n(b[6][1])}`,
    ];
    const shines = [
      `M${n(b[2][0] - 1)} ${n(b[2][1] + 2)} C${n(9 + +f(0))} ${n(-4)} ${n(12 + +f(2))} ${n(2 + +f(1))} ${n(b[5][0] - 2)} ${n(b[5][1])}`,
      `M${n(b[12][0] + 2)} ${n(b[12][1])} Q${n(-6 + +f(3))} ${n(12 + +f(2))} ${n(b[9][0] - 1)} ${n(b[9][1] - 2)}`,
    ];
    return { body: smooth(b), handles, folds, shines };
  });
})();

export function CarrierBag() {
  const ms = Math.max(0, useClock(true)); // the first frame can land a moment before the clock starts
  // everything moves on the stop-motion beat
  const beat = Math.floor((ms / 1000) * FPS);
  const t = beat / FPS;
  const pose = SHAPES[beat % POSES];
  // drifts right to left, then waits off-screen for a few seconds before coming round again
  const x = 352 - ((t * 13 + 70) % 500);
  const y = 103 + 6 * Math.sin(t * 0.33) + 2.5 * Math.sin(t * 1.15);
  // slow tumble, handles trailing behind
  const rot = -6 + 12 * Math.sin(t * 0.42) + 4 * Math.sin((beat % POSES) * 1.05);
  if (x < -30) return null;
  return (
    <g filter="url(#crayon3)" transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${rot.toFixed(1)}) scale(0.85)`} aria-hidden="true">
      {/* handles first, so the body sits over where they join */}
      {pose.handles.map((h, i) => (
        <g key={i}>
          <path d={h} stroke="#eef3ef" strokeOpacity=".55" strokeWidth="3.4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <path d={h} stroke="#ffffff" strokeOpacity=".7" strokeWidth=".7" fill="none" strokeLinecap="round" />
        </g>
      ))}
      {/* see-through white plastic */}
      <path d={pose.body} fill="#eef3ef" fillOpacity=".6" stroke="#ffffff" strokeOpacity=".65" strokeWidth=".7" strokeLinejoin="round" />
      {pose.folds.map((c, i) => (
        <path key={i} d={c} stroke="#8ea59d" strokeOpacity=".7" strokeWidth="2.6" fill="none" strokeLinecap="round" />
      ))}
      {pose.shines.map((c, i) => (
        <path key={i} d={c} stroke="#ffffff" strokeOpacity=".75" strokeWidth="1.3" fill="none" strokeLinecap="round" />
      ))}
    </g>
  );
}
