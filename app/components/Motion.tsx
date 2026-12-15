"use client";

import { useEffect, useId, useRef, useState } from "react";

/*
  Comfort settings: a small panel in the nav where anyone can make the site easier on them.
    - Animation: off stops everything that moves (and the landing page becomes still, stacked slides)
    - Calm colours: softer colours, and no crayon grain on the drawings
    - Larger text: everything a step bigger, with more space between lines
    - Easy-read font: swaps every typeface for Atkinson Hyperlegible, designed to be easy to tell letters apart
  Each choice is remembered on this device and put on <html> as a data attribute (data-motion, data-calm, data-text,
  data-font) so the CSS can apply it straight away. Until someone picks, animation follows their device's own
  "reduce motion" setting. The layout runs the same logic before the page paints, so there's no flash.
*/

type Setting = { key: string; attr: string; on: string; off: string; label: string; hint: string };

const SETTINGS: Setting[] = [
  { key: "ss-motion", attr: "motion", on: "off", off: "on", label: "Stop animation", hint: "No moving pictures, and the home page becomes still slides" },
  { key: "ss-calm", attr: "calm", on: "on", off: "off", label: "Calm colours", hint: "Softer colours and smoother drawings" },
  { key: "ss-text", attr: "text", on: "large", off: "normal", label: "Larger text", hint: "Bigger words with more space between lines" },
  { key: "ss-font", attr: "font", on: "readable", off: "normal", label: "Easy-read font", hint: "A typeface designed to keep letters distinct" },
];

const read = (key: string) => {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
};

/** Whether a setting is switched on right now (animation falls back to the device's own setting). */
function isOn(s: Setting) {
  const v = read(s.key);
  if (s.attr === "motion") return v ? v === "off" : window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  return v === s.on;
}

function apply(s: Setting, on: boolean) {
  try {
    localStorage.setItem(s.key, on ? s.on : s.off);
  } catch {
    // private browsing: it works for this visit but won't be remembered
  }
  document.documentElement.dataset[s.attr] = on ? s.on : s.off;
  window.dispatchEvent(new Event("ss-comfort"));
}

/** True when animation should be off: switched off here, or the device asks for less motion. */
export function useMotionOff() {
  const [off, setOff] = useState(false);
  useEffect(() => {
    const m = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setOff(isOn(SETTINGS[0]));
    update();
    m.addEventListener("change", update);
    window.addEventListener("ss-comfort", update);
    return () => {
      m.removeEventListener("change", update);
      window.removeEventListener("ss-comfort", update);
    };
  }, []);
  return off;
}

/** The "Comfort" button in the nav, and the panel of switches it opens. */
export function MotionToggle() {
  const [open, setOpen] = useState(false);
  const [state, setState] = useState<boolean[]>(SETTINGS.map(() => false));
  const wrap = useRef<HTMLDivElement>(null);
  const first = useRef<HTMLButtonElement>(null);
  const id = useId();

  useEffect(() => {
    const update = () => setState(SETTINGS.map(isOn));
    update();
    window.addEventListener("ss-comfort", update);
    return () => window.removeEventListener("ss-comfort", update);
  }, []);

  // closes on Escape or a click outside, and puts focus on the first switch when it opens
  useEffect(() => {
    if (!open) return;
    first.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onDown = (e: PointerEvent) => wrap.current && !wrap.current.contains(e.target as Node) && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [open]);

  const anyOn = state.some(Boolean);

  return (
    <div className="comfort" ref={wrap}>
      <button
        type="button"
        className={`motion-toggle${anyOn ? " is-set" : ""}`}
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((o) => !o)}
      >
        <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
          <path d="M2 4.5h7M12 4.5h2M2 11.5h2M7 11.5h7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          <circle cx="10.5" cy="4.5" r="1.7" fill="none" stroke="currentColor" strokeWidth="1.6" />
          <circle cx="5.5" cy="11.5" r="1.7" fill="none" stroke="currentColor" strokeWidth="1.6" />
        </svg>
        <span className="motion-toggle__text">Comfort</span>
      </button>
      {open && (
        <div className="comfort__panel" id={id} role="group" aria-label="Comfort settings">
          <p className="comfort__title">Make this site easier on you</p>
          {SETTINGS.map((s, i) => (
            <button
              key={s.key}
              ref={i === 0 ? first : undefined}
              type="button"
              role="switch"
              aria-checked={state[i]}
              className="comfort__row"
              onClick={() => apply(s, !state[i])}
            >
              <span className="comfort__text">
                <span className="comfort__label">{s.label}</span>
                <span className="comfort__hint">{s.hint}</span>
              </span>
              <span className="comfort__switch" aria-hidden="true"><span /></span>
            </button>
          ))}
          <p className="comfort__note">Your choices are saved on this device.</p>
        </div>
      )}
    </div>
  );
}
