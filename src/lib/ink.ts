/*
 * Marker lines. Everything is drawn in a space 1000 wide that lies on the photo, so a loop stays
 * around the chair however the photo is cropped.
 */
export type Point = readonly [number, number];
/** Middle, half width and half height, as shares of the photo, and a number that makes the wobble. */
export type Loop = readonly [x: number, y: number, w: number, h: number, seed: number];

function random(seed: number) {
  let a = (seed * 7919 + 13) % 233280;
  return () => (a = (a * 9301 + 49297) % 233280) / 233280;
}

/** One smooth line through all the points. */
function curve(p: Point[]) {
  let d = `M${p[0][0].toFixed(1)} ${p[0][1].toFixed(1)}`;
  for (let i = 0; i < p.length - 1; i++) {
    const [a, b, c] = [p[i - 1] ?? p[i], p[i], p[i + 1]];
    const e = p[i + 2] ?? c;
    const at = [
      b[0] + (c[0] - a[0]) / 6,
      b[1] + (c[1] - a[1]) / 6,
      c[0] - (e[0] - b[0]) / 6,
      c[1] - (e[1] - b[1]) / 6,
      c[0],
      c[1],
    ];
    d += `C${at.map((n) => n.toFixed(1)).join(" ")}`;
  }
  return d;
}

/** Once around and a bit, slightly wobbly, never quite meeting where it started. */
export function loop([x, y, w, h, seed]: Loop, tall: number) {
  const r = random(seed);
  const start = -2.5 + r() * 0.7;
  const points = Array.from({ length: 13 }, (_, i): Point => {
    const t = i / 12;
    const angle = start + Math.PI * 2 * 1.13 * t;
    const k = 0.97 + (t - 0.4) * 0.12 + (r() - 0.5) * 0.07;
    return [x * 1000 + Math.cos(angle) * w * 1000 * k, y * tall + Math.sin(angle) * h * tall * k];
  });
  return curve(points);
}

/** Tidies up what a mouse drew, without losing the hand. */
export function hand(points: Point[]) {
  const kept = [points[0]];
  for (const p of points) {
    const last = kept[kept.length - 1];
    if (Math.hypot(p[0] - last[0], p[1] - last[1]) > 14) kept.push(p);
  }
  kept.push(points[points.length - 1]);
  return curve(
    kept.map((a, i) => {
      const [b, c] = [kept[i - 1] ?? a, kept[i + 1] ?? a];
      return [(a[0] * 2 + b[0] + c[0]) / 4, (a[1] * 2 + b[1] + c[1]) / 4];
    }),
  );
}

/** The points a line goes through, back out of the path. */
export function pointsOf(d: string): Point[] {
  const n = (d.match(/-?\d+(\.\d+)?/g) ?? []).map(Number);
  const points: Point[] = [[n[0], n[1]]];
  for (let i = 6; i + 1 < n.length; i += 6) points.push([n[i], n[i + 1]]);
  return points;
}
