"use client";

/* The app's own opening (gui/src/intro.rs), played over the screenshot: a wall of blocks
   cracks, breaks from the middle and the logo comes out. It never covers the words or the
   buttons, a click skips it, and reduced motion never sees it. */

import { useEffect, useRef, useState } from "react";

const LOGO = [
  ".....kkkkkkkkkkkkkkkkkkkkkk.....",
  "...kkkkkkkkkkkkkkkkkkkkkkkkkk...",
  "..kkkkkkkkkkkkkkkkkkkkkkkkkkkk..",
  ".kkkkkkkkkkkkkkkkkkkkkkkkkkkkkk.",
  ".kkkkkykkkkkkkkkkkkkkkkkkkkkkkk.",
  "kkkkkkykkkkkkkkkkkkkkkkkkkkkkkkk",
  "kkkkyyyyykkkkkkkkkkkkwwwkkkkkkkk",
  "kkkkkkykkkkkkkkkkwwwwwwwokkkkkkk",
  "kkkkkkykkkkkkwwwwwwwwwwwopkkkkkk",
  "kkkkkkkkkkwwwwwwwwwwwwwwopkkkkkk",
  "kkkkkkkkkkwwwwwwwwwwwowwopkkkkkk",
  "kkkkkkkkkkwwwwwwwooooowwopkkkkkk",
  "kkkkkkkkkkwwwoooooppppwwopkkkkkk",
  "kkkkkkkkkkwwoopppppkkkwwopkkkkkk",
  "kkkkkkkkkkwwoppkkkkkkkwwopkkkkkk",
  "kkkkkkkkkkwwopkkkkkkkkwwopkkkkkk",
  "kkkkkkkkkkwwopkkkkkkkkwwopkkkkkk",
  "kkkkkkkkkkwwopkkkkkkkkwwopkkkkkk",
  "kkkkkkkkkkwwopkkkkkwwwwwopkkkkkk",
  "kkkkkkkkkkwwopkkkkwwwwwwopkkkkkk",
  "kkkkkkkkkkwwopkkkwwwwwwwopkkkkkk",
  "kkkkkkkwwwwwopkkkwwwwwwoopkkkkkk",
  "kkkkkkwwwwwwopkkkkwwwwooppkkkkkk",
  "kkkkkwwwwwwwopkkkkkooooppkkkkkkk",
  "kkkkkwwwwwwoopkkkkkkkppppkkkkkkk",
  "kkkkkkwwwwooppkkkkkkkkkkkkkckkkk",
  "kkkkkkkooooppkkkkkkkkkkkkkccckkk",
  ".kkkkkkkppppkkkkkkkkkkkkkkkckkk.",
  ".kkkkkkkkkkkkkkkkkkkkkkkkkkkkkk.",
  "..kkkkkkkkkkkkkkkkkkkkkkkkkkkk..",
  "...kkkkkkkkkkkkkkkkkkkkkkkkkk...",
  ".....kkkkkkkkkkkkkkkkkkkkkk.....",
];

/** How far from the centre the wall gives way, in blocks. */
const HOLE = 3.6;
/* Milliseconds: the first block breaks, the logo starts forward and arrives, the wall fades. */
const BREAK = 420;
const RISE = 850;
const ARRIVE = 1450;
const END = 1850;
const LEAVE = 420;

/** Repeatable noise: the wall always breaks the same way. */
const noise = (n: number) => Math.abs(Math.sin(n * 12.9898) * 43758.547) % 1;

function paint(ctx: CanvasRenderingContext2D, width: number, height: number, time: number, middle: number, token: (name: string) => string) {
  const block = Math.max(24, Math.min(48, width / 22));
  const grain = block / 8;
  const centre = { x: width / 2, y: middle };
  const square = (x: number, y: number, side: number, colour: string) => {
    ctx.fillStyle = colour;
    ctx.fillRect(Math.round(centre.x + x), Math.round(centre.y + y), side, side);
  };

  ctx.clearRect(0, 0, width, height);
  ctx.fillStyle = token("--bg");
  ctx.fillRect(0, 0, width, height);
  const light = Math.min(1, Math.max(0, (time - BREAK) / 700));
  const glow = ctx.createRadialGradient(centre.x, centre.y, 0, centre.x, centre.y, HOLE * block);
  glow.addColorStop(0, `rgb(255 77 0 / ${0.4 * light})`);
  glow.addColorStop(1, "rgb(255 77 0 / 0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, width, height);

  const columns = Math.ceil(width / 2 / block) + 1;
  const rows = Math.ceil(Math.max(middle, height - middle) / block) + 1;
  const wall = [];
  for (let row = -rows; row < rows; row++) {
    for (let column = -columns; column < columns; column++) {
      const seed = (row + 50) * 101 + column + 50;
      // Ragged, so the hole is not a circle.
      const distance = Math.hypot(column + 0.5, row + 0.5) + (noise(seed) - 0.5) * 1.4;
      const breaks = distance < HOLE ? BREAK + (distance / HOLE) * 620 : null;
      wall.push({ x: column * block, y: row * block, seed, distance, breaks });
    }
  }

  for (const b of wall) {
    if (b.breaks !== null && time >= b.breaks) continue;
    square(b.x, b.y, block + 0.5, "#000");
    for (let i = 0; i < 9; i++) {
      const at = Math.floor(noise(b.seed + i) * 64);
      square(b.x + (at % 8) * grain, b.y + Math.floor(at / 8) * grain, grain, i < 6 ? "#0b0b0d" : "#141417");
    }
    // Cracks wander out from the middle of the blocks near the centre until they give way.
    if (b.distance >= HOLE + 1) continue;
    const due = b.breaks ?? BREAK + 900;
    const steps = Math.floor(Math.min(1, Math.max(0, (time - due + 420) / 420)) * (b.breaks !== null ? 9 : 4));
    for (let arm = 0; arm < 3; arm++) {
      let x = 3;
      let y = 4;
      for (let step = 0; step < steps; step++) {
        square(b.x + x * grain, b.y + y * grain, grain, "#35353c");
        const turn = noise(b.seed + arm * 31 + step);
        if (turn < 0.5) x += arm === 0 ? -1 : 1;
        if (turn > 0.3) y += arm === 2 ? -1 : 1;
        if (x < 0 || x > 7 || y < 0 || y > 7) break;
      }
    }
  }

  // The logo comes forward out of the gap, overshooting a little.
  if (time > RISE) {
    const t = Math.min(1, (time - RISE) / (ARRIVE - RISE));
    const scale = 0.2 + 0.8 * (1 + 2.7 * (t - 1) ** 3 + 1.7 * (t - 1) ** 2);
    const cell = (block / 8) * scale;
    const corner = (-LOGO.length * cell) / 2;
    const colours: Record<string, string> = {
      k: token("--raised"), w: token("--text"), o: token("--accent"),
      p: token("--pink"), c: token("--cyan"), y: token("--yellow"),
    };
    ctx.globalAlpha = Math.min(1, t * 4);
    LOGO.forEach((line, row) => {
      [...line].forEach((key, column) => {
        // A hair over, so no seams open between scaled pixels.
        if (colours[key]) square(corner + column * cell, corner + row * cell, cell + 0.8, colours[key]);
      });
    });
    ctx.globalAlpha = 1;
  }

  // Chips from broken blocks fly out and fall, in front of everything.
  for (const b of wall) {
    if (b.breaks === null) continue;
    const age = (time - b.breaks) / 1000;
    if (age < 0 || age > 0.6) continue;
    const gone = 1 - (1 - age / 0.6) ** 3;
    ctx.globalAlpha = 1 - gone ** 4;
    for (let i = 0; i < 7; i++) {
      const a = noise(b.seed + i * 7);
      const c = noise(b.seed + i * 13);
      const x = b.x + a * block + (b.x + block / 2) * a * age * 2;
      const y = b.y + c * block + (c * 260 - 220) * age + 900 * age * age;
      square(x, y, i < 3 ? grain * 2 : grain, ["#000000", "#1b1b1f", "#2c2c32"][i % 3]);
    }
    ctx.globalAlpha = 1;
  }
}

export default function Opening({ children }: { children: React.ReactNode }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [run, setRun] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [still, setStill] = useState(false);

  useEffect(() => {
    const el = canvas.current;
    const ctx = el?.getContext("2d");
    if (!el || !ctx || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setStill(true);
      setPlaying(false);
      return;
    }
    const style = getComputedStyle(document.documentElement);
    const token = (name: string) => style.getPropertyValue(name).trim();
    const { width, height, top } = el.getBoundingClientRect();
    // The wall gives way in the middle of what is on screen, so the logo is not below the fold.
    const room = (HOLE + 0.5) * Math.max(24, Math.min(48, width / 22));
    const middle = Math.min(height / 2, Math.max(room, (innerHeight - top) / 2));
    const ratio = Math.min(2, devicePixelRatio);
    el.width = width * ratio;
    el.height = height * ratio;
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    // From here the canvas paints its own background, and the no-script fallback is off.
    el.dataset.live = "";

    let frame = 0;
    let start: number | null = null;
    const draw = (now: number) => {
      start ??= now;
      const time = now - start;
      paint(ctx, width, height, time, middle, token);
      el.style.opacity = String(1 - Math.min(1, Math.max(0, (time - END) / LEAVE)));
      if (time < END + LEAVE) frame = requestAnimationFrame(draw);
      else setPlaying(false);
    };
    frame = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(frame);
  }, [run]);

  return (
    <div className="opening">
      <div className="stage">
        {children}
        <canvas ref={canvas} className="wall" hidden={!playing} aria-hidden="true" onClick={() => setPlaying(false)} />
      </div>
      {!still && (
        <button type="button" className="quiet" disabled={playing} onClick={() => { setPlaying(true); setRun(run + 1); }}>
          Replay the app&rsquo;s opening
        </button>
      )}
    </div>
  );
}
