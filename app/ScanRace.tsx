"use client";

/* The first scan of 50,000 songs, before and after (CHANGELOG, 3.0.0), drawn to scale and
   played 100 times faster than it happened. The page is served with both bars full, so it
   reads the same with no script or no motion. */

import { useEffect, useRef, useState } from "react";

const RUNS = [
  { name: "3.0", seconds: 16, label: "16 seconds" },
  { name: "Before", seconds: 390, label: "6 min 30 s" },
];
const SPEED = 100;

export default function ScanRace() {
  const root = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<"done" | "ready" | "running">("done");

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || !root.current) return;
    let waiting = false;
    const seen = new IntersectionObserver(([entry]) => {
      // Emptied only while still out of sight, so full bars never vanish in front of anyone.
      if (!entry.isIntersecting) {
        setState("ready");
        waiting = true;
      } else if (entry.intersectionRatio >= 0.6 && waiting) {
        setState("running");
        seen.disconnect();
      }
    }, { threshold: [0, 0.6] });
    seen.observe(root.current);
    return () => seen.disconnect();
  }, []);

  function replay() {
    setState("ready");
    requestAnimationFrame(() => requestAnimationFrame(() => setState("running")));
  }

  return (
    <div className="race" ref={root} data-state={state}>
      <h3>First scan of 50,000 songs</h3>
      <dl>
        {RUNS.map((run) => (
          <div key={run.name}>
            <dt>{run.name}</dt>
            <dd>
              <span className="track">
                <span style={{ width: `${(run.seconds / 390) * 100}%`, transitionDuration: `${run.seconds / SPEED}s` }} />
              </span>
              <strong>{run.label}</strong>
            </dd>
          </div>
        ))}
      </dl>
      <p>
        Shown 100 times faster than life.
        <button type="button" className="quiet" onClick={replay}>Run it again</button>
      </p>
    </div>
  );
}
