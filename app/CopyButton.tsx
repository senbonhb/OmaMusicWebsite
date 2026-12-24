"use client";

import { useState } from "react";

/** A command to run, with a button that copies it. */
export default function Command({ text }: { text: string }) {
  const [said, setSaid] = useState("Copy");

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setSaid("Copied");
    } catch {
      setSaid("Select and copy");
    }
    setTimeout(() => setSaid("Copy"), 2000);
  }

  return (
    <div className="command">
      <code>{text}</code>
      <button type="button" className="quiet" onClick={copy} aria-live="polite">{said}</button>
    </div>
  );
}
