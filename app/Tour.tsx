"use client";

import { useRef, useState } from "react";
import Shot from "./Shot";

export type Stop = { shot: string; name: string; alt: string; text: string };

/** The window page by page, chosen like the app's own sidebar. */
export default function Tour({ stops }: { stops: Stop[] }) {
  const [at, setAt] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  function onKeyDown(event: React.KeyboardEvent) {
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[event.key];
    if (!step) return;
    event.preventDefault();
    const next = (at + step + stops.length) % stops.length;
    setAt(next);
    tabs.current[next]?.focus();
  }

  return (
    <div className="tour">
      <div className="tabs" role="tablist" aria-label="Pages of the window" onKeyDown={onKeyDown}>
        {stops.map((stop, i) => (
          <button
            key={stop.shot}
            ref={(el) => { tabs.current[i] = el; }}
            type="button"
            role="tab"
            id={`tab-${stop.shot}`}
            aria-selected={i === at}
            aria-controls={`panel-${stop.shot}`}
            tabIndex={i === at ? 0 : -1}
            onClick={() => setAt(i)}
          >
            {stop.name}
          </button>
        ))}
      </div>
      <div className="panels">
        {stops.map((stop, i) => (
          <div key={stop.shot} role="tabpanel" id={`panel-${stop.shot}`} aria-labelledby={`tab-${stop.shot}`} className={i === at ? "on" : undefined}>
            <Shot name={stop.shot} alt={stop.alt} />
            <p className="fine">{stop.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
