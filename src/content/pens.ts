import type { Pen } from "@/config/palettes";

/** Four people, four pens, four sets of handwriting. The colors are in palettes.ts. */
export const people: { id: Pen; name: string }[] = [
  { id: "me", name: "Me" },
  { id: "tall", name: "The tall one" },
  { id: "small", name: "The small one" },
  { id: "dog", name: "The dog" },
];
/** Names are written on photos, so they stay short. ("The small one" just fits.) */
export const longestName = 13;
