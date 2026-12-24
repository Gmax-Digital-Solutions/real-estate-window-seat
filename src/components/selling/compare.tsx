"use client";

import { useState } from "react";
import { selling } from "@/content/selling";

const { compare } = selling;

/** Two photos and a wobbly line. Drag it, or use the arrow keys. */
export function Compare({ usual, ours }: { usual: React.ReactNode; ours: React.ReactNode }) {
  const [at, setAt] = useState(46);
  return (
    <>
      <div className="compare" style={{ "--v": `${at}%` } as React.CSSProperties}>
        <div className="side">{usual}</div>
        <div className="side ours">{ours}</div>
        <input
          type="range"
          min={4}
          max={96}
          value={at}
          aria-label={compare.label}
          onChange={(e) => setAt(Number(e.target.value))}
        />
        <div className="edge" aria-hidden="true">
          <svg viewBox="0 0 60 800" preserveAspectRatio="none">
            <path d="M30 0C27 160 33 300 30 420S27 680 31 800" />
          </svg>
        </div>
      </div>
      <p className="lead in pt-5.5" aria-live="polite">
        {at > 60 ? compare.usual : at < 34 ? compare.ours : compare.both}
      </p>
    </>
  );
}
