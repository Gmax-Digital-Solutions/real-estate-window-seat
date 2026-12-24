"use client";

import { people, longestName } from "@/content/pens";
import { rename, setPad, usePad } from "./store";

/** The four markers. Tap one to use it, type to say whose it is. */
export function Pens() {
  const { names, pen } = usePad();
  return (
    <div className="in pens">
      {people.map((p, i) => (
        <div
          key={p.id}
          className={`pen pen-${p.id}`}
          data-on={i === pen}
          style={{ "--pen": `var(--c-${p.id})` } as React.CSSProperties}
        >
          <button
            type="button"
            aria-pressed={i === pen}
            aria-label={`Write as ${names[i].trim() || "somebody"}`}
            onClick={() => setPad({ pen: i })}
          >
            <svg viewBox="0 0 230 54" preserveAspectRatio="xMinYMid meet" aria-hidden="true">
              <path d="M4 28l20-7v13z" fill="var(--pen)" />
              <path d="M22 17h20v21H22z" fill="#C9D2D2" />
              <path d="M40 12h166c9 0 16 7 16 15.5S215 43 206 43H40z" fill="var(--pen)" />
              <path d="M66 18h104v19H66z" fill="#FFFFFF" />
              <path
                className="cap"
                d="M8 12h50v31H8c-5 0-8-4-8-8V20c0-4 3-8 8-8z"
                fill="var(--pen)"
                stroke="#FFFFFF"
                strokeWidth="2"
              />
            </svg>
          </button>
          <input
            className={`hand-${p.id}`}
            type="text"
            maxLength={longestName}
            aria-label={`Name on pen ${i + 1}`}
            autoComplete="off"
            value={names[i]}
            onChange={(e) => rename(i, e.target.value)}
          />
        </div>
      ))}
    </div>
  );
}
