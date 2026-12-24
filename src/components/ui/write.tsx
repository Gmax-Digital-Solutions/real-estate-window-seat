/** One handwritten line. Letters go down one after another, the way somebody writes. */
export function Write({
  children,
  from = 0,
  pace = 0.055,
  style,
}: {
  children: string;
  /** Seconds to wait first. */
  from?: number;
  pace?: number;
  style?: React.CSSProperties;
}) {
  return (
    <span className="line" aria-hidden="true" style={style}>
      {[...children].map((letter, i) => (
        <i key={i} style={{ "--d": (from + i * pace).toFixed(2) } as React.CSSProperties}>
          {letter}
        </i>
      ))}
    </span>
  );
}
