import type { CSSProperties, ReactNode } from "react";
import { CRAYON_DEFS, FRAMES } from "./frames";
import { ART, artSrc, box, type Placement } from "./art";

type FrameProps = {
  name: string;
  className?: string;
  style?: CSSProperties;
  /** Skip the frame's own background colour (when a shared colour layer sits behind it). */
  noBg?: boolean;
  /** "slice" fills the screen like the storyboard; "meet" keeps the whole drawing visible. */
  fit?: "slice" | "meet";
  /** Frogs breathe by default: their drawings swap between two poses forever. */
  breathe?: boolean;
  /** Extra drawing slotted in behind the foreground (frogs etc.) but in front of the background. */
  under?: ReactNode;
};

/** The crayon foreground (water, ground, plants, rubbish and so on). */
export function Fg({ name }: { name: string }) {
  const f = FRAMES[name];
  if (!f.fg) return null;
  return <g filter="url(#crayon3)" dangerouslySetInnerHTML={{ __html: f.fg }} />;
}

/** One hand-drawn image, placed in frame units. Breathing swaps between two poses (a slight in-breath) forever. */
export function ArtImage({ p, breathe = true }: { p: Placement; breathe?: boolean }) {
  const b = box(p);
  const cx = b.x + b.w / 2;
  const cy = b.y + b.h / 2;
  const t = [
    p.rot ? `rotate(${p.rot} ${cx} ${cy})` : "",
    p.flip ? `translate(${cx * 2} 0) scale(-1 1)` : "",
  ].filter(Boolean).join(" ");
  const img = (
    <image
      href={artSrc(p.art)}
      x={b.x}
      y={b.y}
      width={b.w}
      height={b.h}
      preserveAspectRatio="xMidYMax meet"
      className={breathe && p.breathe ? `ss-img-breathe ss-img-breathe--${p.breathe}` : undefined}
    />
  );
  const body = p.pulse === undefined ? img : <g className="m-pulse" style={{ animationDelay: `${-p.pulse}s` }}>{img}</g>;
  return <g transform={t || undefined} className={p.part ? "ss-part" : undefined}>{body}</g>;
}

export function ArtLayer({ name, breathe }: { name: string; breathe: boolean }) {
  const list = ART[name];
  if (!list) return null;
  // keyed by drawing and direction, so swapping frames makes a fresh image rather than changing the old one's
  // picture and flip separately (which could show the old frog flipped the wrong way for a moment)
  return <>{list.map((p, i) => <ArtImage key={`${i}-${p.art}-${p.flip ? "f" : ""}`} p={p} breathe={breathe} />)}</>;
}

/** One storyboard drawing: flat background, crayon foreground, then crisp top details (labels, paper). */
export function Frame({ name, className, style, noBg, fit = "slice", breathe = true, under }: FrameProps) {
  const f = FRAMES[name];
  if (!f) return null;
  return (
    <svg
      viewBox="0 0 320 200"
      preserveAspectRatio={fit === "slice" ? "xMidYMid slice" : "xMidYMid meet"}
      className={className}
      style={{ position: "absolute", inset: 0, width: "100%", height: "100%", ...style }}
      aria-hidden="true"
    >
      {f.bg && !noBg && <rect width="320" height="200" fill={f.bg} />}
      {f.back && <g dangerouslySetInnerHTML={{ __html: f.back }} />}
      {under}
      <Fg name={name} />
      <ArtLayer name={name} breathe={breathe} />
      {f.top && <g dangerouslySetInnerHTML={{ __html: f.top }} />}
    </svg>
  );
}

/** Shared SVG filter and gradients. Render once per page. */
export function CrayonDefs() {
  return (
    <svg
      width="0"
      height="0"
      style={{ position: "absolute" }}
      aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: CRAYON_DEFS }}
    />
  );
}

/** A small, standalone crayon drawing (used on the build, deploy and map pages). */
export function FrameInline({ name, viewBox, style, className, title, breathe = true }: { name: string; viewBox: string; style?: CSSProperties; className?: string; title?: string; breathe?: boolean }) {
  const f = FRAMES[name];
  if (!f) return null;
  return (
    <svg viewBox={viewBox} style={style} className={className} role={title ? "img" : undefined} aria-label={title} aria-hidden={title ? undefined : true}>
      {f.back && <g dangerouslySetInnerHTML={{ __html: f.back }} />}
      <Fg name={name} />
      <ArtLayer name={name} breathe={breathe} />
      {f.top && <g dangerouslySetInnerHTML={{ __html: f.top }} />}
    </svg>
  );
}
