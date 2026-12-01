import type { CSSProperties, ReactNode } from "react";
import { CRAYON_DEFS, FRAMES } from "./frames";

type FrameProps = {
  name: string;
  className?: string;
  style?: CSSProperties;
  /** Skip the frame's own background colour (when a shared colour layer sits behind it). */
  noBg?: boolean;
  /** "slice" fills the screen like the storyboard; "meet" keeps the whole drawing visible. */
  fit?: "slice" | "meet";
  /** Frogs breathe by default: if the drawing has a "_b" breath pose, the two alternate forever. */
  breathe?: boolean;
  /** Extra drawing slotted in behind the foreground (frogs etc.) but in front of the background. */
  under?: ReactNode;
};

/** The crayon foreground, with the breath pose stacked on top when there is one. */
function Fg({ name, breathe = true }: { name: string; breathe?: boolean }) {
  const f = FRAMES[name];
  const b = breathe ? FRAMES[`${name}_b`] : undefined;
  if (!b) return <g filter="url(#crayon3)" dangerouslySetInnerHTML={{ __html: f.fg }} />;
  return (
    <>
      <g filter="url(#crayon3)" className="ss-breath-a" dangerouslySetInnerHTML={{ __html: f.fg }} />
      <g filter="url(#crayon3)" className="ss-breath-b" dangerouslySetInnerHTML={{ __html: b.fg }} />
    </>
  );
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
      <Fg name={name} breathe={breathe} />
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
      <Fg name={name} breathe={breathe} />
      {f.top && <g dangerouslySetInnerHTML={{ __html: f.top }} />}
    </svg>
  );
}
