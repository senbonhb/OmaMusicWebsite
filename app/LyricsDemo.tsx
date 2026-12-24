"use client";

/* Now Playing's lyrics, working: the line being sung stays in the middle and any line can be
   clicked. The words are made up, and the demonstration runs faster than the song. */

import { useEffect, useRef, useState } from "react";

const LINES = [
  "I set a mark in the morning stone",
  "and walked the ridge until it shone",
  "Every distance that I drew",
  "was measured from the thought of you",
  "Hold the line, hold it level",
  "over the water, over the gravel",
  "What the fog takes, the noon returns",
  "a narrow road, a lamp that burns",
  "I count my paces, count them again",
  "from where I stood to where I've been",
  "Hold the line, hold it level",
  "over the water, over the gravel",
];
const PACE = 2400;

export default function LyricsDemo() {
  const root = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLOListElement>(null);
  const [line, setLine] = useState(4);
  const [playing, setPlaying] = useState(false);
  const [offset, setOffset] = useState(0);

  // Starts by itself the first time it is seen, unless motion is unwanted.
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || !root.current) return;
    const seen = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setPlaying(true);
      seen.disconnect();
    }, { threshold: 0.6 });
    seen.observe(root.current);
    return () => seen.disconnect();
  }, []);

  useEffect(() => {
    if (!playing) return;
    const timer = setTimeout(() => setLine((line + 1) % LINES.length), PACE);
    return () => clearTimeout(timer);
  }, [playing, line]);

  // Moves the words, not the page, so the current line sits in the middle.
  useEffect(() => {
    const centre = () => {
      const item = list.current?.children[line] as HTMLElement | undefined;
      const box = list.current?.parentElement;
      if (item && box) setOffset(box.clientHeight / 2 - item.offsetTop - item.offsetHeight / 2);
    };
    centre();
    addEventListener("resize", centre);
    return () => removeEventListener("resize", centre);
  }, [line]);

  return (
    <div className="lyrics" ref={root}>
      <div className="words">
        <ol ref={list} style={{ transform: `translateY(${offset}px)` }}>
          {LINES.map((text, i) => (
            <li key={i}>
              <button type="button" aria-current={i === line ? "true" : undefined}
                onClick={() => setLine(i)}
                // Tabbing to a line that is out of view brings it to the middle.
                onFocus={(e) => { if (e.target.matches(":focus-visible")) { setPlaying(false); setLine(i); } }}
              >
                {text}
              </button>
            </li>
          ))}
        </ol>
      </div>
      <div className="transport">
        <button type="button" className="button" onClick={() => setPlaying(!playing)}>
          {playing ? "Pause" : "Play"}
        </button>
        <span>Click any line to jump to it</span>
      </div>
    </div>
  );
}
