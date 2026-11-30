"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import SiteNav from "../SiteNav";
import { CrayonDefs, Frame } from "./Frame";
import { LensWater, Underwater, useClock } from "./Water";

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
  splash: 0.46, under: 0.75, surfaced: 1.2, introEnd: 1.5,
  camIn: 1.2, sceneIn: 1.5, camDropEnd: 1.8, textIn: 1.75, camHold: 2.05, camOut: 3.0,
  partsIn: 3.0, partsHold: 3.6, partsOut: 4.9,
  guideIn: 4.9, guideHold: 5.6, leap: 6.5, guideOut: 6.9,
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

/** A hand-drawn dashed line that draws itself as `t` goes 0 → 1 (viewBox 0 0 320 200). */
function DrawLine({ id, d, t, color, arrow }: { id: string; d: string; t: number; color: string; arrow?: [number, number, number] }) {
  return (
    <svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" className="ss-fill" aria-hidden="true">
      <defs>
        <mask id={`m-${id}`} maskUnits="userSpaceOnUse" x="-20" y="-20" width="360" height="240">
          <path d={d} pathLength={1} stroke="#fff" strokeWidth="8" fill="none" strokeDasharray="1" strokeDashoffset={1 - t} />
        </mask>
      </defs>
      <g filter="url(#crayon3)">
        {/* invisible box so a perfectly straight line still gets the crayon filter */}
        <rect width="320" height="200" fill="none" />
        <path d={d} mask={`url(#m-${id})`} stroke={color} strokeWidth="2.2" strokeDasharray="7 6" fill="none" strokeLinecap="round" />
        {arrow && t > 0.97 && (
          <path d="M-6 -5 L0 0 L-6 5" transform={`translate(${arrow[0]} ${arrow[1]}) rotate(${arrow[2]})`} stroke={color} strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        )}
      </g>
    </svg>
  );
}

function FrogFace({ size = 0.9 }: { size?: number }) {
  return (
    <svg width={`${size * 1.33}em`} height={`${size}em`} viewBox="0 0 40 30" aria-hidden="true" style={{ flex: "none" }}>
      <ellipse cx="20" cy="19" rx="17" ry="10" fill="#99C555" />
      <circle cx="10" cy="9" r="7" fill="#99C555" />
      <circle cx="30" cy="9" r="7" fill="#99C555" />
      <circle cx="10" cy="9" r="4" fill="#e8a04a" />
      <circle cx="30" cy="9" r="4" fill="#e8a04a" />
      <circle cx="10" cy="9" r="2" fill={INK} />
      <circle cx="30" cy="9" r="2" fill={INK} />
      <path d="M12 21 Q20 25 28 21" stroke={INK} strokeWidth="1.6" fill="none" />
    </svg>
  );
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
  const raf = useRef(0);

  useEffect(() => {
    if (reduced) return;
    const onScroll = () => {
      cancelAnimationFrame(raf.current);
      raf.current = requestAnimationFrame(() => setU(window.scrollY / window.innerHeight));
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
  // once the water has had its moment, scrolling raises a waterline up the screen
  const rise = splashing && splashMs >= SPLASH_MIN ? ramp(u, T.under, T.surfaced) : 0;
  const underMs = useClock(rise > 0);

  if (reduced) return <StillLanding />;

  const skipIntro = () => window.scrollTo({ top: T.camHold * window.innerHeight, behavior: "auto" });

  // ---------- intro ----------
  const iframe = !splashing ? pick(INTRO, u) : pick(SPLASH, splashMs);
  const zoom = 1 + 0.25 * ease(ramp(u, 0.27, T.splash));
  const introVis = u < T.sceneIn + 0.01; // stays put until the camera scene has scrolled over it
  const headFade = 1 - ramp(u, 0.2, 0.28);

  // ---------- camera slide ----------
  const camVis = u > T.camIn - 0.01 && u < T.partsHold + 0.01;
  const camX = -100 * ease(ramp(u, T.partsIn, T.partsHold));
  // the scene scrolls up with the frog already sat there, then the camera drops in, then the words slide in
  const sceneY = 100 * (1 - ease(ramp(u, T.camIn, T.sceneIn)));
  const camDropY = -110 * (1 - ease(ramp(u, T.sceneIn, T.camDropEnd)));
  const camTextX = -130 * (1 - ease(ramp(u, T.textIn, T.camHold)));
  const camLine = ramp(u, T.camHold, T.camHold + 0.55);

  // ---------- parts & guide share a background that fades pink → brown ----------
  const pgVis = u > T.partsIn && u < T.bandHold + 0.01;
  const partsX = 100 * (1 - ease(ramp(u, T.partsIn, T.partsHold))) - 100 * ease(ramp(u, T.partsOut, T.guideHold));
  const guideX = 100 * (1 - ease(ramp(u, T.guideIn, T.guideHold)));
  const pgBg = mix(PARTS_BG, GUIDE_BG, ramp(u, T.partsOut, T.guideHold));
  const partsLine = ramp(u, T.partsHold, T.partsHold + 0.55);
  const guideLine = ramp(u, T.guideHold, T.guideHold + 0.6);
  const guideDown = ramp(u, T.guideOut - 0.4, T.guideOut);
  const mini = u < T.leap ? "mf_sit" : u < T.leap + 0.12 ? "mf_jump1" : u < T.leap + 0.24 ? "mf_jump2" : null;

  // ---------- train board ----------
  const bandVis = u > T.bandIn && u < T.friendsHold + 0.01;
  const bandY = 100 * (1 - ease(ramp(u, T.bandIn, T.bandHold)));
  const toFriends = ramp(u, T.friendsIn, T.friendsHold); // banner scrolls up, friends scroll in under it

  // ---------- frog friends ----------
  const friendsVis = u > T.friendsIn && u < T.mapHold;
  const friendsOpacity = 1 - ramp(u, T.mapIn, T.mapHold);
  const camDrop = ease(ramp(u, T.friendsHold, T.friendsHold + 0.45));

  // ---------- map ----------
  const mapOpacity = ramp(u, T.mapIn, T.mapHold);
  const mapLine = ramp(u, T.mapHold, T.mapHold + 0.55);

  const navDark = u > T.partsIn + 0.4 && u < T.partsOut + 0.4;
  const recOn = active === "intro" || active === "cam" || active === "friends";

  return (
    <main className="ss-root">
      <CrayonDefs />
      <SiteNav tone={navDark ? "dark" : "light"} noTagline />
      <div className="ss-progress" aria-hidden="true">
        <span style={{ width: `${clamp(u / T.end) * 100}%`, background: navDark ? "rgba(27,31,26,.55)" : "rgba(220,255,199,.6)" }} />
      </div>
      <div className="ss-rec" style={{ opacity: recOn ? 1 : 0 }} aria-hidden="true">● REC</div>

      <div style={{ height: `${TOTAL * 100}vh`, position: "relative" }}>
        <div className="ss-stage">
          {/* ===== intro: stop-motion hop, leap, splash, sink ===== */}
          {introVis && (
            <Layer label="What's in our rivers?">
              <div className="ss-fill" style={{ transform: `scale(${zoom})`, transformOrigin: "58% 80%" }}>
                <Frame name={iframe} />
              </div>
              {iframe === "i_bang3" && rise < 1 && <LensWater ms={lensMs} />}
              {rise > 0 && <Underwater rise={rise} ms={underMs} />}
              {headFade > 0 && (
                <Headline style={{ top: "17%", left: 0, right: 0, textAlign: "center", opacity: headFade }}>
                  What&apos;s in our <i>rivers?</i>
                </Headline>
              )}
              <div className="ss-intro-actions" style={{ opacity: 1 - ramp(u, 0, 0.06), pointerEvents: u > 0.05 ? "none" : "auto" }}>
                <span className="btn btn-primary" aria-hidden="true">scroll ↓</span>
                <button type="button" className="btn btn-skip" onClick={skipIntro}>skip intro</button>
              </div>
            </Layer>
          )}

          {/* ===== slide 1: build your own underwater camera ===== */}
          {camVis && (
            <Layer style={{ transform: `translate(${camX}%, ${sceneY}%)` }} label="Build your own underwater camera">
              <Frame name="cam_scene" />
              <div className="ss-fill ss-blink" key={k("cam") + "b"}><Frame name="cam_scene_blink" /></div>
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

          {/* ===== slides 2 and 3: four parts, then the build guide ===== */}
          {pgVis && (
            <Layer style={{ background: pgBg, transform: `translateY(${-100 * ease(ramp(u, T.bandIn, T.bandHold))}%)` }} label="Build it using just four parts">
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
                  <DrawLine id="parts" d="M-4 120 C20 150 40 186 84 186 L322 186" t={partsLine} color={CORAL} arrow={[316, 186, 0]} />
                </div>
              )}
              {guideX < 100 && (
                <div className="ss-fill" style={{ transform: `translateX(${guideX}%)` }}>
                  <div className="ss-fill" style={{ transform: "translateX(7%)" }}>
                    <Frame name="guide" noBg />
                    <div className="ss-fill ss-blink" key={k("guide")}><Frame name="guide_blink" noBg /></div>
                    {mini && <Frame name={mini} />}
                  </div>
                  <Headline tone="cream" style={{ top: "11%", left: "5%", fontSize: "clamp(44px, 5.6vw, 130px)" }}>
                    <span className="nowrap">Follow the</span><br /><i className="nowrap">step-by-step guide</i>
                  </Headline>
                  <a className="btn btn-skip btn-skip--cream" href="/build" style={{ position: "absolute", left: "5%", top: "40%" }}>skip to the build →</a>
                  <DrawLine id="guide" d="M-4 186 L286 186" t={guideLine} color={PINK_LINE} />
                  <DrawLine id="guide-down" d="M286 186 C302 186 312 194 316 212" t={guideDown} color={PINK_LINE} arrow={[316, 206, 82]} />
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
              <svg viewBox="0 0 320 200" preserveAspectRatio="none" className="ss-fill" aria-hidden="true">
                <path d="M306 -4 L306 40" stroke={PINK_LINE} strokeWidth="2.2" strokeDasharray="7 6" fill="none" vectorEffect="non-scaling-stroke" />
                <path d="M306 40 L306 160" stroke={GUIDE_BG} strokeWidth="2.2" strokeDasharray="7 6" fill="none" vectorEffect="non-scaling-stroke" />
                <path d="M306 160 L306 200" stroke={PINK_LINE} strokeWidth="2.2" strokeDasharray="7 6" fill="none" vectorEffect="non-scaling-stroke" />
              </svg>
            </Layer>
          )}

          {/* ===== slide 5: frog friends ===== */}
          {friendsVis && (
            <Layer style={{ opacity: friendsOpacity, transform: `translateY(${100 * (1 - toFriends)}%)` }} label="Take photos and videos of your favourite frog friends">
              <Frame name="friends" />
              <div className="ss-fill" style={{ transform: `translateY(${-110 * (1 - camDrop)}%)` }}><Frame name="friends_cam" /></div>
              <Headline style={{ top: "11%", left: "5%", fontSize: "clamp(38px, 4.5vw, 110px)" }}>
                Take photos<br />and videos<br />of your<br /><i className="nowrap">favourite frog friends</i>
              </Headline>
              <DrawLine id="friends" d="M314 -4 C316 70 316 150 312 196" t={ramp(u, T.friendsHold, T.friendsHold + 0.75)} color={PINK_LINE} arrow={[312, 192, 96]} />
            </Layer>
          )}

          {/* ===== slide 6: upload and map ===== */}
          {mapOpacity > 0 && (
            <Layer style={{ opacity: mapOpacity }} label="Upload and map what you find">
              <Frame name="desk" />
              <div className="ss-fill ss-flash" key={k("map")}><Frame name="desk_flash" /></div>
              <Headline tone="cream" style={{ top: "12%", left: "5%", right: "12%" }}>
                Upload and map <i style={{ color: "#e8a04a" }}>what you find</i>
              </Headline>
              <DrawLine id="map" d="M314 -4 C318 56 300 96 256 100" t={mapLine} color={PINK_LINE} arrow={[256, 100, 178]} />
              <a href="/build" className="btn btn-cta ss-hop" key={k("map") + "c"} style={{ position: "absolute", left: "63.75%", bottom: "7%", transform: "translateX(-50%)" }}>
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
      {slide("friends", "Take photos and videos of your favourite frog friends", (
        <>
          <Frame name="friends_cam" />
          <Headline style={{ top: "9%", left: "5%", width: "46%" }}>Take photos and videos of your <i>favourite frog friends</i></Headline>
        </>
      ))}
      {slide("desk", "Upload and map what you find", (
        <>
          <Frame name="desk_flash" />
          <Headline tone="cream" style={{ top: "8%", left: "5%", right: "12%" }}>Upload and map <i style={{ color: "#e8a04a" }}>what you find</i></Headline>
          <a href="/build" className="btn btn-cta" style={{ position: "absolute", left: "63.75%", bottom: "7%", transform: "translateX(-50%)" }}>Let&apos;s hop to it →</a>
        </>
      ))}
    </main>
  );
}
