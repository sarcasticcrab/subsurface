"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import SiteNav from "../SiteNav";
import { ArtImage, ArtLayer, CrayonDefs, Fg } from "./Frame";
import { FRAMES } from "./frames";
import { ART, artSrc, preloadIntro, type Placement } from "./art";
import { ArrowLine, CUE_TIP, RiceLine, ScrollCue } from "./Lines";
import { RiverBubbles } from "./Water";

/*
  Phone version of the landing page (portrait screens).
  Instead of one wide stage, the story is a stack of full-screen panels. Each one is pinned while you
  read it, then the next pushes it up and away. Words sit at the top, the drawing fills the rest,
  the objects softly pulse, and a dashed line draws itself a dash at a time while each panel is pinned.
  The intro keeps its stop-motion hop into the river, played by scrolling.
*/

const INK = "#1b1f1a";
const PINK_LINE = "#f2a7c3";
const CORAL = "#d9604f";
const PARTS_BG = "#efb0ca";
const GUIDE_BG = "#2b1b12";
const RIVER_BG = "#24443d";

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ramp = (v: number, a: number, b: number) => clamp((v - a) / (b - a));
const ease = (t: number) => t * t * (3 - 2 * t);

/** True on phones and other portrait screens up to tablet width; null until we know. */
export function useIsPhone() {
  const [phone, setPhone] = useState<boolean | null>(null);
  useEffect(() => {
    const m = window.matchMedia("(max-width: 900px) and (orientation: portrait)");
    const on = () => setPhone(m.matches);
    on();
    m.addEventListener("change", on);
    return () => m.removeEventListener("change", on);
  }, []);
  return phone;
}

// how tall each panel's scroll space is, in screen heights. The intro (the frog hops), the camera and the guide stay
// put for a moment; every other panel just pushes the one before it up and away, with no pause in between
const PANELS = [
  { key: "intro", h: 1, tone: "light" },
  { key: "cam", h: 1.45, tone: "light" },
  { key: "parts", h: 1, tone: "dark" },
  { key: "guide", h: 1.5, tone: "light" },
  { key: "band", h: 1, tone: "dark" },
  { key: "friends", h: 1, tone: "light" },
  { key: "map", h: 1.0, tone: "light" },
] as const;
type Key = (typeof PANELS)[number]["key"];
// arrive: 0 → 1 as the panel slides up into place. stay: 0 → 1 while it's pinned, or (for panels that don't pin)
// while it's being pushed up and away by the next one.
type Prog = { arrive: number; stay: number };

// the stop-motion intro, by how far through the intro you've scrolled
// (on phones the page never stops. The frog holds his place on the screen while the water of the next screen rises
// towards him, then crouches and leaps off to the right, out of its way)
const HOP: [number, string][] = [
  [0, "i_sit"], [0.22, "i_crouch"], [0.33, "i_leap1"],
];
const pick = (v: number) => HOP.reduce((n, [at, name]) => (v >= at ? name : n), HOP[0][1]);

/** One frame's layers (background, crayon foreground, drawings), in frame units, for use inside an svg. */
function Layers({ name, noBg, under }: { name: string; noBg?: boolean; under?: ReactNode }) {
  const f = FRAMES[name];
  if (!f) return null;
  return (
    <>
      {f.bg && !noBg && <rect x="-200" y="-200" width="720" height="600" fill={f.bg} />}
      {f.back && <g dangerouslySetInnerHTML={{ __html: f.back }} />}
      {under}
      <Fg name={name} />
      <ArtLayer name={name} breathe={false} />
      {f.top && <g dangerouslySetInnerHTML={{ __html: f.top }} />}
    </>
  );
}

/** A drawing that softly swells and settles, like it's breathing. */
function Pulse({ children, delay = 0, top = false }: { children: ReactNode; delay?: number; top?: boolean }) {
  return (
    <g className={top ? "m-pulse m-pulse--top" : "m-pulse"} style={{ animationDelay: `${-delay}s` }}>
      {children}
    </g>
  );
}

/** The drawing under the words. Words and drawing sit together as one group in the middle of the screen. */
function Art({ view, children, fade = false, over, bleed = false }: { view: string; children: ReactNode; fade?: boolean; over?: ReactNode; bleed?: boolean }) {
  // bleed: the drawing carries on past the top of its frame, up behind the words to the top of the panel, so a rope
  // or a beam of light runs off the screen the way it does on desktop instead of stopping in a line
  return (
    <div className={`m-art${fade ? " m-art--fade" : ""}${bleed ? " m-art--bleed" : ""}`}>
      <svg viewBox={view} preserveAspectRatio="xMidYMid meet" aria-hidden="true">
        {children}
      </svg>
      {over && (
        <svg className="m-art__over" viewBox={view} preserveAspectRatio="xMidYMid meet" aria-hidden="true">
          {over}
        </svg>
      )}
    </div>
  );
}

/**
  The dashed line, in panel units (0–100 across, 0–200 down), drawn a dash at a time. It's one line down the whole
  page: each panel's part leaves through the bottom where the next panel's part comes in at the top (x 91, in the
  right-hand margin beside the words), so they join up as one panel pushes the next. It sits behind the drawings.
*/
function Line({ d, t, color = PINK_LINE, arrow }: { d: string; t: number; color?: string; arrow?: [number, number, number] }) {
  // the paths are written for a 0–100 by 0–200 panel; phones come in different shapes, so the path is stretched to
  // this panel's real shape before it's cut into dashes. That keeps the dashes in shape and the joins in line.
  const ref = useRef<SVGSVGElement>(null);
  const [H, setH] = useState(200);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(() => {
      const r = el.getBoundingClientRect();
      if (r.width) setH(Math.round((100 * r.height) / r.width));
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const fit = (x: number, y: number) => [((x - 4) / 0.92).toFixed(2), ((y * H) / 200).toFixed(2)];
  const nums = d.match(/-?\d*\.?\d+/g) ?? [];
  let k = 0;
  const shaped = d.replace(/-?\d*\.?\d+\s+-?\d*\.?\d+/g, () => {
    const [x, y] = fit(parseFloat(nums[k]), parseFloat(nums[k + 1]));
    k += 2;
    return `${x} ${y}`;
  });
  return (
    <svg ref={ref} className="m-line" viewBox={`0 0 100 ${H}`} preserveAspectRatio="none" aria-hidden="true">
      {arrow ? <ArrowLine d={shaped} t={t} fill={color} rot={arrow[2]} /> : <RiceLine d={shaped} t={t} fill={color} />}
    </svg>
  );
}


/*
  The drawings never change while you scroll, so each one is built once, here, and React can skip it on every
  scroll update. Only the words and the dashed lines change as you scroll. Pulsing is kept to the plain
  drawings (parts, table): the crayon-textured ones (water, cameras) are slow for a phone to redraw every frame.
*/
// the river's bubbles, frozen in place (still pictures are cheap for a phone; moving ones weren't)
const STILL_BUBBLES = <RiverBubbles ms={5200} />;
const CAM_BACK = FRAMES.cam_scene.back.replace(/^<rect[^>]*><\/rect>/, "");
const CAM_ART = (
  <Art view="90 0 230 200" bleed>
    {/* the frog moved in from the edge on phones, so he sits inside the picture rather than against its frame */}
    {/* no solid backdrop (the panel is already river green), so the dashed line shows through behind the drawing */}
    <g dangerouslySetInnerHTML={{ __html: CAM_BACK }} />
    <polygon points="70,0 100,0 40,-200" fill="#DCFFC7" opacity=".06" />
    <Fg name="cam_scene" />
    <ArtImage p={{ ...ART.cam_scene[0], cx: 150 }} breathe={false} />
    <Fg name="cam_only" />
    <ArtLayer name="cam_only" breathe={false} />
  </Art>
);
const PARTS_ART = (
  <Art view="6 34 150 136">
    {([
      ["part-jar", 42, 74, 34, "Food jar"],
      ["part-battery", 118, 74, 44, "LiPo battery"],
      ["part-esp32", 42, 152, 38, "ESP32-CAM"],
      ["part-cord", 118, 152, 36, "Paracord"],
    ] as const).map(([art, cx, by, h, label], i) => (
      <g key={art}>
        <Pulse><ArtImage p={{ art, cx, by, h } as Placement} /></Pulse>
        <text x={cx} y={by + 12} textAnchor="middle" className="m-label">{label}</text>
      </g>
    ))}
  </Art>
);
const GUIDE_DRAWING = (
  <>
    <ArtImage p={{ ...ART.guide[0], cx: 128 }} breathe={false} />
    <ArtImage p={ART.guide[1]} breathe={false} />
  </>
);
// laid out like a photograph: the trolley further back on the left, the frog in the middle, the crisp packet in front
// and the bottle further back on the right, so the riverbed is filled from side to side
const FRIENDS_FG = FRAMES.friends.fg
  .replace("translate(80 170) rotate(-10) scale(0.95)", "translate(123 166) rotate(-10) scale(0.55)")
  .replace("translate(198 180)", "translate(198 184)")
  .replace("translate(258 168) rotate(-8) scale(0.85)", "translate(238 170) rotate(-8) scale(0.72)");
const FRIENDS_ART = (
  <Art view="92 24 170 176" bleed>
    <g dangerouslySetInnerHTML={{ __html: FRAMES.friends.back }} />
    {/* the beam of light carries on up past the frame, narrowing towards the surface */}
    <polygon points="150,0 176,0 144,-118" fill="#DCFFC7" opacity=".06" />
    <g filter="url(#crayon3)" dangerouslySetInnerHTML={{ __html: FRIENDS_FG }} />
    <ArtImage p={{ ...ART.friends[0], cx: 164 }} breathe={false} />
    {/* the ropes carry on straight up to the top of the screen, so they hang from the surface on any phone */}
    <g transform="translate(176 92) scale(0.7)" fill="none" strokeWidth="4">
      <path d="M-2 -900 L-2 -219" stroke="#2f6fd6" />
      <path d="M2 -900 L2 -219" stroke="#e8434f" />
    </g>
    <Fg name="friends_cam" />
    <ArtLayer name="friends_cam" breathe={false} />
  </Art>
);
const MAP_ART = (
  <Art view="84 50 188 162" fade>
    <Layers name="desk" />
  </Art>
);

function FrogFace() {
  return <img src={artSrc("frog-head")} alt="" aria-hidden="true" style={{ height: "1em", width: "auto", flex: "none" }} />;
}

export default function MobileLanding({ reduced }: { reduced: boolean }) {
  useEffect(preloadIntro, []);
  const wraps = useRef<Partial<Record<Key, HTMLDivElement | null>>>({});
  const [prog, setProg] = useState<Record<string, Prog>>({});
  const raf = useRef(0);

  useEffect(() => {
    const measure = () => {
      cancelAnimationFrame(raf.current);
      raf.current = requestAnimationFrame(() => {
        const vh = window.innerHeight;
        const next: Record<string, Prog> = {};
        for (const p of PANELS) {
          const el = wraps.current[p.key];
          if (!el) continue;
          const r = el.getBoundingClientRect();
          // a panel is 100lvh tall: on iPhones that is taller than the window while the toolbar shows, so it is measured,
          // not taken from the window height, or a panel that never pins would race through its stay in a few pixels
          const ph = (el.firstElementChild as HTMLElement | null)?.offsetHeight || vh;
          const pin = Math.max(1, r.height - ph);
          next[p.key] = { arrive: clamp(1 - r.top / vh), stay: r.height - ph < 2 ? clamp(-r.top / ph) : clamp(-r.top / pin) };
        }
        // only re-render when something has moved by a visible amount
        for (const k in next) next[k] = { arrive: Math.round(next[k].arrive * 200) / 200, stay: Math.round(next[k].stay * 200) / 200 };
        setProg((prev) => (JSON.stringify(prev) === JSON.stringify(next) ? prev : next));
      });
    };
    measure();
    window.addEventListener("scroll", measure, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      window.removeEventListener("scroll", measure);
      window.removeEventListener("resize", measure);
      cancelAnimationFrame(raf.current);
    };
  }, []);

  const P = (k: Key): Prog => (reduced ? { arrive: 1, stay: 1 } : prog[k] ?? { arrive: k === "intro" ? 1 : 0, stay: 0 });
  // words rise into place as the panel arrives
  const rise = (k: Key, delay = 0): CSSProperties => {
    const a = ease(ramp(P(k).arrive, 0.55 + delay, 1));
    return { opacity: a, transform: `translateY(${(1 - a) * 28}px)` };
  };
  // each panel's dashed line draws while it's pinned
  const draw = (k: Key) => ramp(P(k).arrive + P(k).stay, 0.5, 1.1);
  // the lines that come in from the panel above draw from the top down, keeping just ahead of the bottom of the screen,
  // so the line is always joined up across the seam between two panels. `end` is how far down the panel the line goes.
  const flow = (k: Key, end = 204) => clamp(((P(k).arrive - 0.12 + P(k).stay) * 200 + 4) / (end + 4));
  // the nav goes dark over the pink panels
  const current = [...PANELS].reverse().find((p) => P(p.key).arrive > 0.92)?.key ?? "intro";
  const tone = PANELS.find((p) => p.key === current)?.tone ?? "light";

  // ---------- intro ----------
  const iv = reduced ? 0 : P("intro").stay;
  const iframe = pick(iv);
  // then one leap off to the right, in a low arc, clean off the side of the screen
  const away = ease(ramp(iv, 0.33, 0.56));
  const headFade = 1; // the question stays and scrolls away with its screen, so there is never an empty screen
  // the river panel comes straight in as the frog jumps. While it slides up, its top edge is a long soft fade, so the
  // dark opening screen melts into the water colour (and the rope fades out) instead of meeting it in a hard line
  const camIn = P("cam").arrive;
  const edge = camIn < 0.999 ? 16 : 0;
  const camEdge: CSSProperties = edge
    ? { WebkitMaskImage: `linear-gradient(to bottom, transparent 0, #000 ${edge.toFixed(1)}svh)`, maskImage: `linear-gradient(to bottom, transparent 0, #000 ${edge.toFixed(1)}svh)` }
    : {};
  // the intro line starts exactly where the "scroll to find out" arrow ends, measured on this phone
  const panelRef = useRef<HTMLElement | null>(null);
  const cueRef = useRef<SVGSVGElement>(null);
  const [cueAt, setCueAt] = useState<[number, number]>([50, 97]);
  useEffect(() => {
    const place = () => {
      const c = cueRef.current, p = panelRef.current;
      if (!c || !p) return;
      const cr = c.getBoundingClientRect(), pr = p.getBoundingClientRect();
      if (!pr.width || !pr.height) return;
      const s = cr.height / 25; // the cue's viewBox is 6 by 25, starting at x -1
      const tx = cr.left + (CUE_TIP[0] + 1) * s - pr.left;
      const ty = cr.top + (CUE_TIP[1] + 0.1) * s - pr.top + 5; // a dash-gap below the arrow's point
      setCueAt([4 + (92 * tx) / pr.width, (200 * ty) / pr.height]);
    };
    place();
    const ro = new ResizeObserver(place);
    if (panelRef.current) ro.observe(panelRef.current);
    if (cueRef.current) ro.observe(cueRef.current);
    return () => ro.disconnect();
  }, []);
  const [cx0, cy0] = cueAt;
  const introLine = `M${cx0.toFixed(2)} ${cy0.toFixed(2)} C${cx0.toFixed(2)} ${(cy0 + 11).toFixed(2)} ${(cx0 + 6).toFixed(2)} ${(cy0 + 19).toFixed(2)} ${(cx0 + 14).toFixed(2)} ${(cy0 + 29).toFixed(2)} C${(cx0 + 28).toFixed(2)} ${(cy0 + 47).toFixed(2)} 91 ${Math.max(cy0 + 60, 168).toFixed(2)} 91 204`;
  const moving = iv > 0.004;
  const frog = (fixed: boolean) => (
    <svg className="m-fill" viewBox="100 10 140 190" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <g transform="translate(5.5 -31) translate(186 160) scale(0.85) translate(-186 -160)">
        {away > 0 ? (
          <ArtImage p={{ art: "frog-leap", cx: 173 + 115 * away, by: 129 - 34 * Math.sin(Math.PI * Math.min(1, away * 1.1)), h: 23, rot: -14 + 10 * away }} breathe={false} />
        ) : (
          <Layers name={iframe} noBg={fixed} />
        )}
      </g>
    </svg>
  );
  const skipIntro = () => {
    const el = wraps.current.cam;
    if (el) window.scrollTo({ top: el.offsetTop + 2, behavior: "auto" });
  };

  const wrap = (k: Key, h: number, children: ReactNode, style?: CSSProperties, label?: string) => (
    <div ref={(el) => { wraps.current[k] = el; }} className="m-wrap" style={{ height: reduced ? "100lvh" : `${h * 100}lvh` }}>
      <section ref={k === "intro" ? (el) => { panelRef.current = el; } : undefined} className="m-panel" style={style} aria-label={label}>
        {children}
      </section>
    </div>
  );

  return (
    <main className={reduced ? "m-root m-root--still" : "m-root"}>
      <CrayonDefs />
      <SiteNav tone={tone} />

      {/* ===== intro: the frog hops, then leaps off the top of the screen as you scroll ===== */}
      {wrap("intro", PANELS[0].h, (
        <>
          {/* the frog lives in his own layer pinned to the screen (below), so the water comes to him. Only one is ever drawn */}
          {reduced ? frog(false) : null}
          {/* the dashed line starts from the "scroll to find out" arrow and leads the way down to the next screen */}
          <Line d={introLine} t={ramp(iv, 0.02, 0.3)} />
          <div className="m-text m-text--center" style={{ opacity: headFade }}>
            <h1 className="ss-head m-head">What&apos;s in our <i>rivers?</i></h1>
            <p className="m-hint">Scroll to find out<ScrollCue height={80} still={moving} svgRef={cueRef} /></p>
          </div>
          <div className="m-intro-actions" style={{ opacity: 1 - ramp(iv, 0, 0.08), pointerEvents: iv > 0.06 ? "none" : "auto" }}>
            <button type="button" className="btn btn-skip" onClick={skipIntro}>skip intro</button>
          </div>
        </>
      ), { background: "#2C3328", justifyContent: "flex-start", padding: 0 }, "What's in our rivers?")}

      {!reduced && away < 1 ? <div className="m-frog-fix" aria-hidden="true">{frog(true)}</div> : null}

      {/* ===== build your own underwater camera ===== */}
      {wrap("cam", PANELS[1].h, (
        <>
          {STILL_BUBBLES}
          <div className="m-text" style={rise("cam")}>
            <h2 className="ss-head m-head m-head--halo">Build your own <i>underwater camera</i></h2>
          </div>
          {/* the line carries on from the opening screen, down the right-hand margin past the camera */}
          <Line d="M91 -4 C92 30 90 70 91 104 C95 116 91 140 91 160 C93 182 92 194 91 204" t={flow("cam")} />
          {CAM_ART}
        </>
      ), { background: RIVER_BG, ...camEdge }, "Build your own underwater camera")}

      {/* ===== four parts ===== */}
      {wrap("parts", PANELS[2].h, (
        <>
          <div className="m-text" style={rise("parts")}>
            <i className="ss-serif m-serif" style={{ color: INK }}>build it using just</i>
            <h2 className="ss-head ss-head--dark m-head">Four parts</h2>
            <div className="m-actions"><a className="btn btn-skip btn-skip--dark" href="/build">skip to the build →</a></div>
          </div>
          <Line d="M91 -4 C93 24 91 50 91 72 C93 98 90 124 91 150 C93 174 92 192 91 204" t={flow("parts")} color={CORAL} />
          {PARTS_ART}
        </>
      ), { background: PARTS_BG }, "Build it using just four parts")}

      {/* ===== step-by-step guide ===== */}
      {wrap("guide", PANELS[3].h, (
        <>
          <div className="m-text" style={rise("guide")}>
            <h2 className="ss-head ss-head--cream m-head">Follow the <i>step-by-step guide</i></h2>
            <div className="m-actions"><a className="btn btn-skip btn-skip--cream" href="/build">skip to the build →</a></div>
          </div>
          <Line d="M91 -4 C93 26 91 52 91 78 C93 106 90 134 91 162 C93 184 92 196 91 204" t={flow("guide")} />
          <Art view="74 40 168 146">
            {GUIDE_DRAWING}
          </Art>
        </>
      ), { background: GUIDE_BG }, "Follow the step-by-step guide")}

      {/* ===== price and age, on the train board ===== */}
      {wrap("band", PANELS[4].h, (
        <>
        <Line d="M91 -4 C94 40 90 80 91 120 C94 160 91 188 91 204" t={flow("band")} color={INK} />
        <div className="m-board" aria-hidden="true">
          {[0, 1, 2, 3, 4, 5].map((r) => (
            <div key={r} className={`ss-board__row m-board__row ss-marquee${r % 2 ? " ss-board__row--outline ss-marquee--rev" : ""}`}>
              {Array.from({ length: 6 }).map((_, i) =>
                r % 2 ? <span key={i}>Suitable from ages 10+ <FrogFace /></span> : <span key={i}><FrogFace /> Build from as little as 15 quid</span>
              )}
            </div>
          ))}
          <p className="sr-only">Build from as little as 15 quid. Suitable from ages 10 and up.</p>
        </div>
        </>
      ), { background: PARTS_BG, padding: 0 }, "Build from as little as 15 quid. Suitable from ages 10 and up.")}

      {/* ===== film what's really going on ===== */}
      {wrap("friends", PANELS[5].h, (
        <>
          <div className="m-text" style={rise("friends")}>
            <h2 className="ss-head m-head m-head--halo">Film what&apos;s really going on <i>under the surface</i></h2>
          </div>
          {FRIENDS_ART}
          {/* over the river picture (it has its own water behind it), threading between the crisp packet and the bottle */}
          <Line d="M91 -4 C93 40 90 80 91 108 C92 128 76 136 71 148 C67 158 70 170 74 180 C78 190 88 196 91 204" t={flow("friends")} />
        </>
      ), { background: RIVER_BG }, "Film what's really going on under the surface")}

      {/* ===== upload and map ===== */}
      {wrap("map", PANELS[6].h, (
        <>
          <div className="m-text" style={rise("map")}>
            <h2 className="ss-head ss-head--cream m-head">Upload and map <i style={{ color: "#e8a04a" }}>what you find</i></h2>
            <div className="m-actions"><a href="/build" className="btn btn-cta ss-hop">Let&apos;s hop to it →</a></div>
          </div>
          {/* the line's last stretch comes in from the top and points at the button */}
          <Line d="M91 -4 C93 16 92 36 88 48 C84 58 78 64 70 66" t={flow("map", 66)} arrow={[70, 66, 180]} />
          {MAP_ART}
        </>
      ), { background: "#2C3328" }, "Upload and map what you find")}

      <footer className="ss-footer">
        <a href="/build">Build</a>
        <a href="/deploy">Deploy</a>
        <a href="/map">Map</a>
        <a href="/terms">Terms</a>
      </footer>
    </main>
  );
}
