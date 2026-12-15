"use client";

import { useEffect, useState } from "react";

/*
  One switch for all the movement on the site. A visitor can turn animation off (or back on) with the button in
  the nav; until they choose, we follow their device's "reduce motion" setting. The choice is remembered on this
  device, and it's put on <html data-motion="off"> so the CSS can stop every looping animation straight away.
*/

const KEY = "ss-motion";

function stored(): "on" | "off" | null {
  try {
    const v = localStorage.getItem(KEY);
    return v === "on" || v === "off" ? v : null;
  } catch {
    return null;
  }
}

/** True when animation should be off: the visitor turned it off here, or their device asks for less motion. */
export function useMotionOff() {
  const [off, setOff] = useState(false);
  useEffect(() => {
    const m = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => {
      const s = stored();
      setOff(s ? s === "off" : m.matches);
    };
    update();
    m.addEventListener("change", update);
    window.addEventListener("ss-motion", update);
    return () => {
      m.removeEventListener("change", update);
      window.removeEventListener("ss-motion", update);
    };
  }, []);
  return off;
}

function setMotion(off: boolean) {
  try {
    localStorage.setItem(KEY, off ? "off" : "on");
  } catch {
    // private browsing: the choice just won't be remembered
  }
  document.documentElement.dataset.motion = off ? "off" : "on";
  window.dispatchEvent(new Event("ss-motion"));
}

/** The pause / play button in the nav. */
export function MotionToggle() {
  const off = useMotionOff();
  const label = off ? "Turn animation on" : "Turn animation off";
  return (
    <button
      type="button"
      className="motion-toggle"
      onClick={() => setMotion(!off)}
      aria-pressed={off}
      aria-label={label}
      title={label}
    >
      {off ? (
        <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="M5 3.5 L12.5 8 L5 12.5 Z" fill="currentColor" /></svg>
      ) : (
        <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><rect x="4" y="3.5" width="2.6" height="9" rx="0.8" fill="currentColor" /><rect x="9.4" y="3.5" width="2.6" height="9" rx="0.8" fill="currentColor" /></svg>
      )}
      <span className="motion-toggle__text">{off ? "Animation off" : "Animation on"}</span>
    </button>
  );
}

