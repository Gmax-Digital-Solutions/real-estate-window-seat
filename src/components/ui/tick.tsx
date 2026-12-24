import type { Pen } from "@/config/palettes";

const shapes = [
  "M2 14c3 3 5 6 7 10C13 14 19 7 27 2",
  "M2 13c4 3 5 7 8 11C13 13 20 6 26 3",
  "M3 14c2 3 5 6 6 10C14 14 19 8 27 3",
];

/** A list with ticks. No two ticks are quite the same. */
export function Ticks({ list, pen }: { list: string[]; pen: Pen }) {
  return (
    <ul className="ticks">
      {list.map((text, i) => (
        <li key={text}>
          <svg viewBox="0 0 28 26" aria-hidden="true" style={{ stroke: `var(--c-${pen})` }}>
            <path d={shapes[i % 3]} />
          </svg>
          {text}
        </li>
      ))}
    </ul>
  );
}
