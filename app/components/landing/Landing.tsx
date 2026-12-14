"use client";

import { useEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from "react";
import SiteNav from "../SiteNav";
import { ArtImage, CrayonDefs, Frame } from "./Frame";
import { LensWater, RiverBubbles, Waterline, useClock, waveClip, wavePoints } from "./Water";
import { DESK, artSrc } from "./art";
import { CarrierBag } from "./Bag";

/*
  Scroll-led landing page, built from the storyboard (v3).
  The page is one tall scroll with a pinned stage. Scroll position (in screen heights, `u`)
  picks the stop-motion frame, slides panels in and out, and draws the dashed line.
  Looping details (blinks, bobbing, the hopping button) play three times, then stop,
  and restart whenever a slide becomes active again. Reduced-motion users get a still,
  stacked version instead.
*/

// ---- timeline, in screen heights ----
const T = {
  splash: 0.46, under: 0.75, surfaced: 1.25, introEnd: 1.25,
  camIn: 1.25, camDropEnd: 1.55, textIn: 1.5, camHold: 1.8, camOut: 3.0,
  partsIn: 3.0, partsHold: 3.6, partsOut: 4.9,
  guideIn: 4.9, guideHold: 5.6, guideOut: 6.9,
  bandIn: 6.9, bandHold: 7.3, bandOut: 8.0,
  friendsIn: 8.0, friendsHold: 8.35, friendsOut: 9.3,
  mapIn: 9.3, mapHold: 9.65,
  end: 10.5,
};
const TOTAL = T.end + 1; // container height in screens (stage is one screen)

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ramp = (u: number, a: number, b: number) => clamp((u - a) / (b - a));
const ease = (t: number) => t * t * (3 - 2 * t);
const mix = (a: string, b: string, t: number) => {
  const pa = a.match(/\w\w/g)!.map((h) => parseInt(h, 16));
  const pb = b.match(/\w\w/g)!.map((h) => parseInt(h, 16));
  return "#" + pa.map((v, i) => Math.round(v + (pb[i] - v) * t).toString(16).padStart(2, "0")).join("");
};

const INK = "#1b1f1a";
const LIGHT = "#DCFFC7";
const PINK_LINE = "#f2a7c3";
const CORAL = "#d9604f";
const PARTS_BG = "#efb0ca";
const GUIDE_BG = "#2b1b12";

// stop-motion intro, by scroll position (screens), up to the moment it hits the water
const INTRO: [number, string][] = [
  [0, "i_sit"], [0.06, "i_crouch"], [0.1, "i_hop"], [0.16, "i_land"], [0.22, "i_crouch"],
  [0.27, "i_leap1"], [0.36, "i_leap2"],
];
// the splash itself plays on the clock once it starts, so it always lands in one go
const SPLASH: [number, string][] = [[0, "i_bang0"], [70, "i_bang1"], [150, "i_bang2"], [250, "i_bang3"]];
const SPLASH_MIN = 900; // ms of water-on-the-lens before we can go under
function pick(table: [number, string][], v: number) {
  let name = table[0][1];
  for (const [at, n] of table) if (v >= at) name = n;
  return name;
}

function useReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const m = window.matchMedia("(prefers-reduced-motion: reduce)");
    const on = () => setReduced(m.matches);
    on();
    m.addEventListener("change", on);
    return () => m.removeEventListener("change", on);
  }, []);
  return reduced;
}

/** The guide floor bending down into the banner slide (frame units). The banner slide repeats it, moved up a screen. */
const BEND = "M214 178 C232 178 240 186 240 206 L240 260";

/** The frog on the iMac screen, softly pulsing orange: an orange copy of it fades in and out over the drawing. */
function ScreenGlow({ still = false }: { still?: boolean }) {
  if (still) return null;
  return (
    <svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" className="ss-fill ss-glow" aria-hidden="true">
      <ArtImage p={{ art: "screen-frog-glow", ...DESK }} breathe={false} />
    </svg>
  );
}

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
function riceDashes(d: string, single = false): string[] {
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
  }
  return out;
}

/** A dashed line of rice-shaped dashes. `t` (0 → 1) says how much of it is showing: whole dashes only, one after another. */
function RiceLine({ d, t = 1, fill, single = false }: { d: string; t?: number; fill: string; single?: boolean }) {
  const dashes = useMemo(() => riceDashes(d, single), [d, single]);
  const shown = Math.floor(t * dashes.length + 1e-6);
  return <path d={dashes.slice(0, shown).join(" ")} fill={fill} />;
}

/** A hand-drawn dashed line that draws itself, a dash at a time, as `t` goes 0 → 1 (viewBox 0 0 320 200). */
function DrawLine({ d, t, color, arrow }: { id?: string; d: string; t: number; color: string; arrow?: [number, number, number] }) {
  return (
    <svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" className="ss-fill" aria-hidden="true">
      <RiceLine d={d} t={t} fill={color} />
      {arrow && t > 0.97 && (
        <g transform={`translate(${arrow[0]} ${arrow[1]}) rotate(${arrow[2]})`}>
          <RiceLine d="M-5.5 -4.2 L0 0" fill={color} single />
          <RiceLine d="M-5.5 4.2 L0 0" fill={color} single />
        </g>
      )}
    </svg>
  );
}

function FrogFace({ size = 0.9 }: { size?: number }) {
  return <img src={artSrc("frog-head")} alt="" aria-hidden="true" style={{ height: `${size * 1.1}em`, width: "auto", flex: "none" }} />;
}

function Headline({ children, style, tone = "light" }: { children: ReactNode; style?: CSSProperties; tone?: "light" | "dark" | "cream" }) {
  return <h2 className={`ss-head ss-head--${tone}`} style={style}>{children}</h2>;
}

function Layer({ children, style, label }: { children: ReactNode; style?: CSSProperties; label?: string }) {
  return (
    <section className="ss-layer" style={style} aria-label={label}>
      {children}
    </section>
  );
}

export default function Landing() {
  const reduced = useReducedMotion();
  const [u, setU] = useState(0);
  const [vp, setVp] = useState({ w: 1440, h: 900 });
  const raf = useRef(0);

  useEffect(() => {
    if (reduced) return;
    const onScroll = () => {
      cancelAnimationFrame(raf.current);
      raf.current = requestAnimationFrame(() => {
        setU(window.scrollY / window.innerHeight);
        setVp((v) => (v.w === window.innerWidth && v.h === window.innerHeight ? v : { w: window.innerWidth, h: window.innerHeight }));
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf.current);
    };
  }, [reduced]);

  // which slide is "active", so loops can restart when you come back to it
  const active =
    u < T.introEnd ? "intro" : u < T.camOut ? "cam" : u < T.partsOut ? "parts" : u < T.guideOut ? "guide" : u < T.bandOut ? "band" : u < T.friendsOut ? "friends" : "map";
  const visits = useRef<Record<string, number>>({});
  const last = useRef("");
  if (last.current !== active) {
    visits.current[active] = (visits.current[active] || 0) + 1;
    last.current = active;
  }
  const k = (name: string) => `${name}-${visits.current[name] || 0}`;

  // clocks for the splash and for the bubbles, which run in real time
  const splashing = !reduced && u >= T.splash && u < T.introEnd + 0.2;
  const splashMs = useClock(splashing);
  const lensMs = Math.max(0, splashMs - 250);
  // once the water has had its moment, scrolling raises a waterline up the screen,
  // and the river with our frog in it is what's underneath
  const rise = u >= T.surfaced ? 1 : splashing && splashMs >= SPLASH_MIN ? ramp(u, T.under, T.surfaced) : 0;
  const riverOn = rise > 0 && u < T.partsHold;
  const underMs = useClock(riverOn);

  if (reduced) return <StillLanding />;

  const skipIntro = () => window.scrollTo({ top: T.camHold * window.innerHeight, behavior: "auto" });

  // ---------- intro ----------
  const iframe = !splashing ? pick(INTRO, u) : pick(SPLASH, splashMs);
  const zoom = 1 + 0.25 * ease(ramp(u, 0.27, T.splash));
  const introVis = rise < 1;
  const wave = rise > 0 && rise < 1 ? wavePoints(rise, underMs, vp.w, vp.h) : null;
  const headFade = 1 - ramp(u, 0.2, 0.28);

  // ---------- camera slide ----------
  const camVis = riverOn;
  const camX = -100 * ease(ramp(u, T.partsIn, T.partsHold));
  // the frog's already sat there under the water, then the camera drops in, then the words slide in
  const camDropY = -110 * (1 - ease(ramp(u, T.camIn, T.camDropEnd)));
  const camTextX = -130 * (1 - ease(ramp(u, T.textIn, T.camHold)));
  const camLine = ramp(u, T.camHold, T.camHold + 0.55);

  // ---------- parts & guide share a background that fades pink → brown ----------
  const pgVis = u > T.partsIn && u < T.bandHold + 0.01;
  // the whole pink slide, background and all, swipes in from the right as the camera slide leaves left
  const pgInX = 100 * (1 - ease(ramp(u, T.partsIn, T.partsHold)));
  const partsX = -100 * ease(ramp(u, T.partsOut, T.guideHold));
  const guideX = 100 * (1 - ease(ramp(u, T.guideIn, T.guideHold)));
  const pgBg = PARTS_BG; // the guide brings its own brown background in with it
  const partsLine = ramp(u, T.partsHold, T.partsHold + 0.55);
  const guideLine = ramp(u, T.guideHold, T.guideHold + 0.6);
  const guideDown = ramp(u, T.guideOut - 0.4, T.guideOut);
  const hopP = ramp(u, T.guideHold - 0.25, T.guideOut - 0.05); // little frog hops left → right across the floor

  // ---------- train board ----------
  const bandVis = u > T.bandIn && u < T.friendsHold + 0.01;
  const bandY = 100 * (1 - ease(ramp(u, T.bandIn, T.bandHold)));
  const toFriends = ramp(u, T.friendsIn, T.friendsHold); // banner scrolls up, the river scene scrolls in under it

  // ---------- film what's really going on ----------
  const friendsVis = u > T.friendsIn && u < T.mapHold + 0.01;
  const toMap = ramp(u, T.mapIn, T.mapHold); // the river scene scrolls up and away, the desk scrolls in under it
  const camDrop = ease(ramp(u, T.friendsHold, T.friendsHold + 0.45));

  // ---------- map ----------
  const mapVis = u > T.mapIn;
  const mapLine = ramp(u, T.mapIn + 0.15, T.mapHold + 0.5);

  // each slide shows the middle of the 320x200 picture, trimmed to fit the screen: halfH is half the height you can see.
  // the bend from the guide floor runs off the bottom of that slide, and the banner slide below starts with the same
  // curve moved up by one screen height, so the two halves meet exactly at the join whatever shape the screen is
  const halfH = Math.min(100, (160 * vp.h) / vp.w);
  const shift = 2 * halfH;
  const a = 192 - shift; // where the shared bend finishes turning, on the banner slide
  const bot = 100 + halfH + 6;
  const bandPath = `M214 ${a - 14} C232 ${a - 14} 240 ${a - 6} 240 ${a + 14} C240 ${a + 14 + (bot - a) * 0.3} 244 ${a + (bot - a) * 0.45} 241 ${a + (bot - a) * 0.6} C238 ${a + (bot - a) * 0.75} 240 ${bot - 12} 240 ${bot}`;

  const navDark = u > T.partsIn + 0.4 && u < T.partsOut + 0.4;
  const recOn = active === "intro" || active === "cam" || active === "friends";

  return (
    <main className="ss-root">
      <CrayonDefs />
      <SiteNav tone={navDark ? "dark" : "light"} noTagline />
      <div className="ss-progress" aria-hidden="true">
        <span style={{ width: `${clamp(u / T.end) * 100}%`, background: navDark ? "rgba(27,31,26,.55)" : "rgba(220,255,199,.6)" }} />
      </div>
      <div className="ss-rec" style={{ opacity: recOn ? 1 : 0 }} aria-hidden="true"><span className="ss-rec__blink">● REC</span></div>

      <div style={{ height: `${TOTAL * 100}vh`, position: "relative" }}>
        <div className="ss-stage">
          {/* ===== intro: stop-motion hop, leap, splash, sink ===== */}
          {introVis && (
            <Layer label="What's in our rivers?">
              <div className="ss-fill" style={{ transform: `scale(${zoom})`, transformOrigin: "58% 80%" }}>
                <Frame name={iframe} />
              </div>
              {iframe === "i_bang3" && rise < 1 && <LensWater ms={lensMs} />}
              {headFade > 0 && (
                <Headline style={{ top: "17%", left: 0, right: 0, textAlign: "center", opacity: headFade }}>
                  What&apos;s in our <i>rivers?</i>
                </Headline>
              )}
              {headFade > 0 && <p className="ss-scroll-hint" style={{ top: "33%", opacity: 0.75 * headFade }}>Scroll to find out</p>}
              <div className="ss-intro-actions" style={{ opacity: 1 - ramp(u, 0, 0.06), pointerEvents: u > 0.05 ? "none" : "auto" }}>
                <button type="button" className="btn btn-skip" onClick={skipIntro} style={{ marginLeft: "auto" }}>skip intro</button>
              </div>
            </Layer>
          )}

          {/* ===== slide 1: build your own underwater camera ===== */}
          {camVis && (
            <Layer style={{ transform: `translateX(${camX}%)`, clipPath: wave ? waveClip(wave, vp.w, vp.h) : undefined }} label="Build your own underwater camera">
              <Frame name="cam_scene" />
              <RiverBubbles ms={underMs} />
              <div className="ss-fill" style={{ transform: `translateY(${camDropY}%)` }}>
                <div className="ss-fill ss-bob" key={k("cam")}><Frame name="cam_only" /></div>
              </div>
              <Headline style={{ top: "13%", left: "5%", transform: `translateX(${camTextX}%)` }}>
                Build<br />your own<br /><i className="nowrap">underwater camera</i>
              </Headline>
              <DrawLine id="cam" d="M16 112 C50 109 90 114 120 112" t={camLine} color={PINK_LINE} arrow={[120, 112, -3]} />
              <span className="btn btn-text" style={{ position: "absolute", left: "5%", top: "61%", opacity: camLine }}>keep scrolling ↓</span>
            </Layer>
          )}

          {/* the waterline itself, riding up over everything */}
          {wave && <Waterline pts={wave} w={vp.w} h={vp.h} />}

          {/* ===== slides 2 and 3: four parts, then the build guide ===== */}
          {pgVis && (
            <Layer style={{ background: pgBg, transform: `translate(${pgInX}%, ${-100 * ease(ramp(u, T.bandIn, T.bandHold))}%)` }} label="Build it using just four parts">
              {partsX > -100 && (
                <div className="ss-fill" style={{ transform: `translateX(${partsX}%)` }}>
                  <Frame name="parts" noBg className="ss-parts" />
                  <div className="ss-fill" key={k("parts")}>
                    <div className="ss-fill ss-alt-a"><Frame name="mini_hold" /></div>
                    <div className="ss-fill ss-alt-b"><Frame name="mini_lift" /></div>
                  </div>
                  <div className="ss-center-head" style={{ top: "7%" }}>
                    <i className="ss-serif" style={{ color: INK }}>build it using just</i>
                    <h2 className="ss-head ss-head--dark" style={{ position: "static" }}>Four parts</h2>
                    <a className="btn btn-skip btn-skip--dark" href="/build">skip to the build →</a>
                  </div>
                  <DrawLine id="parts" d="M-4 120 C20 150 40 177 84 178 C140 180 200 175 250 178 C270 179 286 177 298 178" t={partsLine} color={CORAL} arrow={[298, 178, 0]} />
                </div>
              )}
              {guideX < 100 && (
                <div className="ss-fill" style={{ transform: `translateX(${guideX}%)`, background: GUIDE_BG, overflow: "hidden" }}>
                  <div className="ss-fill" style={{ transform: "translateX(7%)" }}>
                    <Frame name="guide" noBg />
                    <MiniHop p={hopP} />
                  </div>
                  <Headline tone="cream" style={{ top: "11%", left: "5%", fontSize: "clamp(44px, 5.6vw, 130px)" }}>
                    <span className="nowrap">Follow the</span><br /><i className="nowrap">step-by-step guide</i>
                  </Headline>
                  <a className="btn btn-skip btn-skip--cream" href="/build" style={{ position: "absolute", left: "5%", top: "40%" }}>skip to the build →</a>
                  <DrawLine id="guide" d="M-4 177 C40 180 90 175 140 178 C170 180 194 176 214 178" t={guideLine} color={PINK_LINE} />
                  <DrawLine id="guide-down" d={BEND} t={guideDown} color={PINK_LINE} />
                </div>
              )}
            </Layer>
          )}

          {/* ===== train board ===== */}
          {bandVis && (
            <Layer style={{ transform: `translateY(${bandY - 100 * toFriends}%)`, background: "linear-gradient(#2b1b12 0 20%, #efb0ca 20% 80%, #24443d 80%)" }} label="Build from as little as 15 quid. Suitable from ages 10 and up.">
              <div className="ss-board" aria-hidden="true">
                <div className="ss-board__row ss-marquee">
                  {Array.from({ length: 6 }).map((_, i) => (<span key={i}><FrogFace /> Build from as little as 15 quid</span>))}
                </div>
                <div className="ss-board__row ss-board__row--outline ss-marquee ss-marquee--rev">
                  {Array.from({ length: 8 }).map((_, i) => (<span key={i}>Suitable from ages 10+ <FrogFace /></span>))}
                </div>
              </div>
              <p className="sr-only">Build from as little as 15 quid. Suitable from ages 10 and up.</p>
              <svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" className="ss-fill" aria-hidden="true">
                <defs>
                  {/* pink over the dark bands, dark over the pink, same as the line it carries on from */}
                  <linearGradient id="band-line" x1="0" x2="0" y1={100 - halfH} y2={100 + halfH} gradientUnits="userSpaceOnUse">
                    <stop offset=".2" stopColor={PINK_LINE} /><stop offset=".2" stopColor={GUIDE_BG} />
                    <stop offset=".8" stopColor={GUIDE_BG} /><stop offset=".8" stopColor={PINK_LINE} />
                  </linearGradient>
                </defs>
                <RiceLine d={bandPath} fill="url(#band-line)" />
              </svg>
            </Layer>
          )}

          {/* ===== slide 5: film what's really going on ===== */}
          {friendsVis && (
            <Layer style={{ transform: `translateY(${100 * (1 - toFriends) - 100 * toMap}%)` }} label="Film what's really going on under the surface">
              {/* a carrier bag drifts through the water behind the frogs */}
              <Frame name="friends" under={<CarrierBag />} />
              {/* the line runs behind the camera */}
              <DrawLine id="friends" d="M240 -4 C240 30 239 50 230 62 C220 76 210 84 198 87 C178 90 160 94 136 92 C112 90 100 95 88 94 C58 95 40 108 32 128 C26 144 24 160 24 178" t={ramp(u, T.friendsHold + 0.3, T.friendsOut - 0.05)} color={PINK_LINE} arrow={[24, 178, 90]} />
              <div className="ss-fill" style={{ transform: `translateY(${-110 * (1 - camDrop)}%)` }}><Frame name="friends_cam" /></div>
              <Headline style={{ top: "11%", left: "5%", fontSize: "clamp(38px, 4.4vw, 110px)" }}>
                Film what&apos;s<br />really going<br />on <i className="nowrap">under the surface</i>
              </Headline>
            </Layer>
          )}

          {/* ===== slide 6: upload and map ===== */}
          {mapVis && (
            <Layer style={{ transform: `translateY(${100 * (1 - toMap)}%)` }} label="Upload and map what you find">
              <Frame name="desk" />
              <ScreenGlow />
              <Headline tone="cream" style={{ top: "12%", left: "11%", right: "10%" }}>
                Upload and map <i style={{ color: "#e8a04a" }}>what you find</i>
              </Headline>
              {/* carries on down the left from the slide above, then along the floor to the button */}
              <DrawLine id="map" d="M24 26 C21 60 27 100 24 140 C22 164 38 173 62 171 C90 169 115 174 142 172" t={mapLine} color={PINK_LINE} arrow={[142, 172, 0]} />
              {/* centred between the table legs: the desk drawing is centred on x 178 of the 320-wide frame */}
              <a href="/build" className="btn btn-cta ss-hop" key={k("map") + "c"} style={{ position: "absolute", left: "calc(50% + 18 * max(100vw / 320, 100vh / 200))", top: "calc(50% + 72 * max(100vw / 320, 100vh / 200))", transform: "translate(-50%, -50%)" }}>
                Let&apos;s hop to it →
              </a>
            </Layer>
          )}
        </div>
      </div>

      <footer className="ss-footer">
        <a href="/build">Build</a>
        <a href="/deploy">Deploy</a>
        <a href="/map">Map</a>
        <a href="/terms">Terms</a>
      </footer>
    </main>
  );
}

/**
 * The little frog on the build guide slide, hopping left to right across the floor as you scroll.
 * Between hops it sits (and breathes); in the air it tilts up on the way up and down on the way down.
 */
// where it lands, in screen units (the guide drawing is nudged right by 7%, so 22.4 units)
// gaps between the parts on the floor, with a big leap over the jar and battery
const HOP_SPOTS = [-24, 22, 66, 106, 186, 241, 296, 350].map((x) => x - 22.4);
function MiniHop({ p }: { p: number }) {
  const n = HOP_SPOTS.length - 1;
  const k = Math.min(p * n, n - 0.0001);
  const i = Math.floor(k);
  const t = k - i;
  const xa = HOP_SPOTS[i];
  const xb = HOP_SPOTS[i + 1];
  const air = t > 0.22 && t < 0.88;
  // the realistic frog from the intro, side on and facing right
  const sit = (x: number) => <ArtImage p={{ art: "frog-side-sit", cx: x, by: 179, h: 13, flip: true, breathe: "b" }} />;
  let body: ReactNode;
  if (p >= 1) body = null;
  else if (!air) body = sit(t <= 0.22 ? xa : xb);
  else {
    const a = (t - 0.22) / 0.66;
    const x = xa + (xb - xa) * a;
    const y = 168 - Math.sin(Math.PI * a) * (12 + (xb - xa) * 0.3); // longer hops go a bit higher
    const tilt = -22 + 44 * a; // nose up into the jump, nose down to land
    // stretched out in the air, using the intro's leaping frog
    body = <ArtImage p={{ art: "frog-leap", cx: x, by: y + 5, h: 10, rot: tilt }} breathe={false} />;
  }
  return (
    // overflow visible: the svg sits 7% in from the left, and the frog hops in from past that edge
    <svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" className="ss-fill" aria-hidden="true" style={{ overflow: "visible" }}>
      {body}
    </svg>
  );
}

/** Reduced-motion version: the six readable slides as still, stacked screens. */
function StillLanding() {
  const slide = (frame: string, label: string, children: ReactNode, bg?: string) => (
    <section className="ss-still" aria-label={label} style={{ background: bg }}>
      <Frame name={frame} />
      {children}
    </section>
  );
  return (
    <main className="ss-root">
      <CrayonDefs />
      <SiteNav noTagline fixed={false} />
      {slide("i_sit", "What's in our rivers?", (
        <Headline style={{ top: "17%", left: 0, right: 0, textAlign: "center" }}>What&apos;s in our <i>rivers?</i></Headline>
      ))}
      {slide("cam_scene", "Build your own underwater camera", (
        <>
          <Frame name="cam_only" />
          <Headline style={{ top: "21%", left: "5%", width: "46%" }}>Build your own <i>underwater camera</i></Headline>
        </>
      ))}
      {slide("parts", "Build it using just four parts", (
        <>
          <Frame name="mini_hold" />
          <div className="ss-center-head" style={{ top: "7%" }}>
            <i className="ss-serif" style={{ color: INK }}>build it using just</i>
            <h2 className="ss-head ss-head--dark" style={{ position: "static" }}>Four parts</h2>
            <a className="btn btn-skip btn-skip--dark" href="/build">skip to the build →</a>
          </div>
        </>
      ))}
      {slide("guide", "Follow the step-by-step guide", (
        <>
          <Frame name="mf_sit" />
          <Headline tone="cream" style={{ top: "9%", left: "5%", width: "42%" }}>Follow the <i>step-by-step guide</i></Headline>
        </>
      ))}
      <section className="ss-still ss-still--band" aria-label="Price and age">
        <p className="ss-board__row" style={{ justifyContent: "center" }}><span><FrogFace /> Build from as little as 15 quid</span></p>
        <p className="ss-board__row ss-board__row--outline" style={{ justifyContent: "center" }}><span>Suitable from ages 10+ <FrogFace /></span></p>
      </section>
      {slide("friends", "Film what's really going on under the surface", (
        <>
          <Frame name="friends_cam" />
          <Headline style={{ top: "11%", left: "5%", fontSize: "clamp(38px, 4.4vw, 110px)" }}>Film what&apos;s<br />really going<br />on <i className="nowrap">under the surface</i></Headline>
        </>
      ))}
      {slide("desk", "Upload and map what you find", (
        <>
          <ScreenGlow still />
          <Headline tone="cream" style={{ top: "8%", left: "5%", right: "12%" }}>Upload and map <i style={{ color: "#e8a04a" }}>what you find</i></Headline>
          <a href="/build" className="btn btn-cta" style={{ position: "absolute", left: "calc(50% + 18 * max(100vw / 320, 100vh / 200))", top: "calc(50% + 72 * max(100vw / 320, 100vh / 200))", transform: "translate(-50%, -50%)" }}>Let&apos;s hop to it →</a>
        </>
      ))}
    </main>
  );
}
