"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { CrayonDefs, FrameInline } from "./landing/Frame";

/**
 * The little stop-motion frog from the landing page, hopping in place.
 * It hops three times when it scrolls into view, then sits still, and
 * hops again if you scroll away and come back.
 */
export default function HopFrog({ width = 180, style, label = "A small frog hopping" }: { width?: number; style?: CSSProperties; label?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [run, setRun] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) setRun((r) => r + 1);
    }, { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const vb = "128 96 86 60";
  const h = (width * 60) / 86;
  return (
    <div ref={ref} role="img" aria-label={label} style={{ width, height: h, ...style }}>
      <CrayonDefs />
      <div key={run} className={`hop-frog${run ? " is-playing" : ""}`} style={{ width, height: h }}>
        {["i_sit", "i_crouch", "i_hop", "i_land"].map((n) => (
          <FrameInline key={n} name={n} viewBox={vb} className="hop-frog__pose" style={{ width: "100%", height: "100%" }} />
        ))}
      </div>
    </div>
  );
}

/** A still crayon character from the storyboard, cropped to a region of its 320×200 drawing. */
export function CrayonArt({ name, viewBox, width, label, style }: { name: string; viewBox: string; width: number; label: string; style?: CSSProperties }) {
  const [, , w, h] = viewBox.split(" ").map(Number);
  return (
    <div style={{ width, height: (width * h) / w, ...style }}>
      <CrayonDefs />
      <FrameInline name={name} viewBox={viewBox} title={label} style={{ width: "100%", height: "100%", display: "block" }} />
    </div>
  );
}
