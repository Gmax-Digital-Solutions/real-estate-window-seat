import { palettes, type Palette, type Pen } from "@/config/palettes";
import { site } from "@/config/site";
import { luminance, rgb } from "./color";
import { pointsOf } from "./ink";

/**
 * Which shade of a pen can be read here? Every photo comes with a small map of how light it is
 * (made in light.ts), so writing on a dark couch switches to the lighter ink by itself.
 */
export const across = 24;
export const down = 16;
/** 24 x 16 numbers from 0 (black) to 255 (white), as one string of hex pairs. */
export type Light = string;
export type Shade = "ink" | "light" | "white";

const cell = (light: Light, x: number, y: number) => {
  const col = Math.min(across - 1, Math.max(0, Math.floor(x * across)));
  const row = Math.min(down - 1, Math.max(0, Math.floor(y * down)));
  return parseInt(light.slice((row * across + col) * 2, (row * across + col) * 2 + 2), 16) / 255;
};

/** How light the photo is behind some words, bit by bit. Everything is a share of the photo. */
export function behindWords(light: Light, x: number, y: number, w: number, h: number) {
  const bits: number[] = [];
  for (let i = 0; i <= 8; i++)
    for (let j = 0; j <= 4; j++) bits.push(cell(light, x + (w * i) / 8, y + (h * j) / 4));
  return bits;
}
/** How light the photo is along a line. */
export const behindLine = (light: Light, d: string, tall: number) =>
  pointsOf(d).map(([x, y]) => cell(light, x / 1000, y / tall));

/** How well a shade stands out, on average, over everything behind it. 1 is not at all. */
export function standsOut(behind: number[], pen: Pen, shade: Shade, p: Palette) {
  const l = luminance(rgb(shade === "white" ? "#FFFFFF" : p[pen][shade]));
  const logs = behind.map((b) => Math.log((Math.max(l, b) + 0.05) / (Math.min(l, b) + 0.05)));
  return Math.exp(logs.reduce((a, b) => a + b, 0) / logs.length);
}

/**
 * The pen's own color wherever it can be read, so you can tell who wrote it. Then its lighter shade.
 * White is only for places where neither works, like blue ink on a blue porch.
 */
export function pick(
  behind: number[],
  pen: Pen,
  p: Palette = palettes[site.palette],
  /** Below this, white takes over. Loops are thick, so they can take less. */
  least = 2.4,
): Shade {
  const [ink, light] = (["ink", "light"] as const).map((s) => standsOut(behind, pen, s, p));
  if (ink >= 3) return "ink";
  if (Math.max(ink, light) < least && standsOut(behind, pen, "white", p) > least) return "white";
  return light > ink ? "light" : "ink";
}

/** For loops. */
export const least = 1.8;

export const colorOf = (pen: Pen, shade: Shade) =>
  shade === "white" ? "#FFFFFF" : `var(--c-${pen}${shade === "light" ? "-light" : ""})`;
