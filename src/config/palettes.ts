/**
 * Color sets. Pick one in site.ts, or copy a block here and change the values.
 * `npm test` checks that everything stays readable (WCAG).
 */
export const pens = ["me", "tall", "small", "dog"] as const;
/** Four people, four pens. `me` is the visitor, and also the logo's pen and every button. */
export type Pen = (typeof pens)[number];

/** A pen has two shades: `ink` for light places and `light` for dark patches of a photo. */
type Ink = { ink: string; light: string };
export type Palette = {
  label: string;
  /** The dark one: words, header, footer. Does the job of black. */
  room: string;
  /** Quiet panels and thin lines. */
  glass: string;
  /** One section a page, at most. */
  chair: string;
} & Record<Pen, Ink>;

const sets = {
  delaney: {
    label: "Delaney Park",
    room: "#10262D",
    glass: "#DCE8DA",
    chair: "#EBCB1E",
    me: { ink: "#1D3FE0", light: "#A9BDFF" },
    tall: { ink: "#D91A40", light: "#FF9FAE" },
    small: { ink: "#00784A", light: "#8CE8B5" },
    dog: { ink: "#5B3216", light: "#F0C79F" },
  },
  eola: {
    label: "Lake Eola",
    room: "#0E2136",
    glass: "#D7E9F1",
    chair: "#FFA98A",
    me: { ink: "#00589C", light: "#9FD2FF" },
    tall: { ink: "#B5175E", light: "#FFA6CB" },
    small: { ink: "#00705F", light: "#86E6D3" },
    dog: { ink: "#57310F", light: "#F1CBA0" },
  },
  thornton: {
    label: "Thornton Park",
    room: "#2C1631",
    glass: "#EEE1EC",
    chair: "#FFBE3D",
    me: { ink: "#7420A8", light: "#DDB8FF" },
    tall: { ink: "#C22F07", light: "#FFB296" },
    small: { ink: "#1A6B3A", light: "#9CE5B2" },
    dog: { ink: "#5B3216", light: "#F0C79F" },
  },
  audubon: {
    label: "Audubon Park",
    room: "#17301F",
    glass: "#E7E8D3",
    chair: "#F6B3BF",
    me: { ink: "#A52B05", light: "#FFBB9E" },
    tall: { ink: "#8A1C7C", light: "#F3AEE8" },
    small: { ink: "#0A5F72", light: "#93DDEE" },
    dog: { ink: "#4E3416", light: "#EBCDA2" },
  },
} satisfies Record<string, Palette>;

export type PaletteId = keyof typeof sets;
export const palettes: Record<PaletteId, Palette> = sets;
export const paletteIds = Object.keys(sets) as PaletteId[];

/** The underline is drawn with a pen, so it carries its own color. */
const line = (color: string) =>
  `url("data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 9' preserveAspectRatio='none'><path d='M2 5c40-3 90-3 130-2 24 0 46 1 66 3' fill='none' stroke='${color}' stroke-width='3' stroke-linecap='round' vector-effect='non-scaling-stroke'/></svg>`,
  )}")`;

const variables = (p: Palette) =>
  [
    `--c-room:${p.room}`,
    `--c-glass:${p.glass}`,
    `--c-chair:${p.chair}`,
    ...pens.flatMap((id) => [`--c-${id}:${p[id].ink}`, `--c-${id}-light:${p[id].light}`]),
    `--line-ink:${line(p.me.ink)}`,
    `--line-light:${line(p.me.light)}`,
  ].join(";");

/** The chosen set as CSS. The demo also carries the others, for the "Make it yours" panel. */
export const paletteCss = (chosen: PaletteId, all: boolean) =>
  [
    `:root{${variables(palettes[chosen])}}`,
    ...(all
      ? paletteIds.map((id) => `:root[data-palette="${id}"]{${variables(palettes[id])}}`)
      : []),
  ].join("");
