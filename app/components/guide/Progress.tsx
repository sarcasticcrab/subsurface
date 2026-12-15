"use client";

import { useEffect, useRef, useState } from "react";

/*
  Ticking off steps in the build guide. Each step has a "Done" tick that's remembered on this device, and a bar at
  the top of the guide shows how far you've got and takes you straight to the next step you haven't done, so you
  can stop halfway through and pick up where you left off another day.
  Steps belong to a guide by sitting inside an element with data-steps="lite" (or "xl"), so the two versions of the
  build guide keep separate progress.
*/

const keyFor = (scope: string, id: string) => `ss-step:${scope}:${id}`;
const isDone = (scope: string, id: string) => {
  try {
    return localStorage.getItem(keyFor(scope, id)) === "1";
  } catch {
    return false;
  }
};
const changed = () => window.dispatchEvent(new Event("ss-steps"));

/** The tick button on each step. `id` is the step's element id. */
export function StepDone({ id, title }: { id: string; title: string }) {
  const ref = useRef<HTMLButtonElement>(null);
  const [scope, setScope] = useState("");
  const [done, setDone] = useState(false);

  useEffect(() => {
    const s = ref.current?.closest<HTMLElement>("[data-steps]")?.dataset.steps ?? "guide";
    const update = () => {
      setScope(s);
      setDone(isDone(s, id));
    };
    update();
    window.addEventListener("ss-steps", update);
    return () => window.removeEventListener("ss-steps", update);
  }, [id]);

  const toggle = () => {
    try {
      if (done) localStorage.removeItem(keyFor(scope, id));
      else localStorage.setItem(keyFor(scope, id), "1");
    } catch {
      // private browsing: the tick shows for this visit only
    }
    changed();
  };

  return (
    <button ref={ref} type="button" className={`g-done${done ? " is-done" : ""}`} aria-pressed={done} onClick={toggle}>
      <span className="g-done__box" aria-hidden="true">{done ? "✓" : ""}</span>
      {done ? "Done" : "Mark as done"}
      <span className="sr-only">: {title}</span>
    </button>
  );
}

/** The progress bar at the top of a guide: how many steps are done, and a link to the next one. */
export function StepProgress({ scope }: { scope: string }) {
  const [steps, setSteps] = useState<{ id: string; title: string; done: boolean }[]>([]);

  useEffect(() => {
    const update = () => {
      const els = document.querySelectorAll<HTMLElement>(`[data-steps="${scope}"] .g-step[id]`);
      setSteps([...els].map((el) => ({ id: el.id, title: el.dataset.title ?? "", done: isDone(scope, el.id) })));
    };
    update();
    window.addEventListener("ss-steps", update);
    return () => window.removeEventListener("ss-steps", update);
  }, [scope]);

  // the bar sticks just under the nav, wherever the nav ends (it grows with the larger-text setting and differs on phones)
  useEffect(() => {
    const nav = document.querySelector(".site-nav");
    if (!nav) return;
    const set = () => document.documentElement.style.setProperty("--nav-h", `${Math.ceil(nav.getBoundingClientRect().height)}px`);
    set();
    const ro = new ResizeObserver(set);
    ro.observe(nav);
    return () => ro.disconnect();
  }, []);

  if (!steps.length) return null;
  const doneCount = steps.filter((s) => s.done).length;
  const next = steps.find((s) => !s.done);
  const started = doneCount > 0;

  const reset = () => {
    try {
      for (const s of steps) localStorage.removeItem(keyFor(scope, s.id));
    } catch {}
    changed();
  };

  return (
    <div className="g-progress" role="region" aria-label="Your progress">
      <div className="g-progress__bar" aria-hidden="true">
        <span style={{ width: `${(doneCount / steps.length) * 100}%` }} />
      </div>
      <p className="g-progress__count" aria-live="polite">
        {doneCount} of {steps.length} steps done
      </p>
      {next ? (
        <a className="g-progress__next" href={`#${next.id}`}>
          {started ? "Pick up where you left off:" : "Start with"} {next.title} →
        </a>
      ) : (
        <p className="g-progress__next">All done. Time to leak-test it and get it in the water.</p>
      )}
      {started && (
        <button type="button" className="g-progress__reset" onClick={reset}>
          Start again
        </button>
      )}
    </div>
  );
}
