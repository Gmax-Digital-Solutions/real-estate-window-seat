import { images } from "@/config/images";
import { pens, type Palette } from "@/config/palettes";
import { houses, roomById, rooms, type Room } from "@/content/houses";
import { hand, loop, type Point } from "./ink";
import { behindLine, behindWords, colorOf, least, pick, type Light } from "./shade";
import { list } from "./words";

/**
 * A call: somebody's pen around something in a room. `spot` is -1 when they circled a bit of the
 * photo that isn't on the list. A loop drawn by hand keeps its line and where the name goes.
 */
export type Call = {
  id: number;
  room: string;
  pen: number;
  spot: number;
  line?: string;
  at?: [number, number];
};

export const nowhere = "that bit over there";
export const tallOf = (room: Pick<Room, "photo">) =>
  (1000 * images[room.photo].height) / images[room.photo].width;

export const firstCalls: Call[] = houses
  .flatMap((h) => h.start.map(([pen, room, spot]) => ({ pen, spot, room: h.rooms[room].id })))
  .map((c, i) => ({ id: i + 1, room: c.room, pen: pens.indexOf(c.pen), spot: c.spot }));

export const nextId = (calls: Call[]) => Math.max(0, ...calls.map((c) => c.id)) + 1;

/** Which spot is this point in? Points are in the drawing's own space, 1000 wide. */
export function nearest(room: Room, x: number, y: number) {
  const tall = tallOf(room);
  let found = -1;
  let best = 1.05;
  room.spots.forEach((s, i) => {
    const far = Math.hypot((x / 1000 - s.x) / s.w, (y / tall - s.y) / s.h);
    if (far < best) [best, found] = [far, i];
  });
  return found;
}

const between = (low: number, n: number, high: number) => Math.min(high, Math.max(low, n));

/** Calls a spot, or lets it go again. */
export function toggle(calls: Call[], room: string, spot: number, pen: number): Call[] {
  const had = calls.find((c) => c.room === room && c.spot === spot && c.pen === pen);
  return had ? calls.filter((c) => c !== had) : [...calls, { id: nextId(calls), room, spot, pen }];
}

/** Turns what somebody drew, or a tap, into a call. */
export function draw(calls: Call[], room: Room, pen: number, points: Point[]): Call[] {
  const tall = tallOf(room);
  const xs = points.map((p) => p[0]);
  const ys = points.map((p) => p[1]);
  const [x0, x1, y0, y1] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
  const [x, y] = [(x0 + x1) / 2, (y0 + y1) / 2];
  const spot = nearest(room, x, y);
  const id = nextId(calls);
  if (Math.max(x1 - x0, y1 - y0) < 24) {
    if (spot >= 0) return toggle(calls, room.id, spot, pen);
    const line = loop([x / 1000, y / tall, 0.05, 0.07, id], tall);
    const below = y / tall > 0.82 ? y / tall - 0.13 : y / tall + 0.12;
    return [
      ...calls,
      { id, room: room.id, spot, pen, line, at: [between(0.1, x / 1000, 0.9), below] },
    ];
  }
  const below = y1 / tall > 0.86 ? Math.max(0.06, y0 / tall - 0.05) : y1 / tall + 0.05;
  const at: [number, number] = [between(0.1, x / 1000, 0.9), below];
  return [...calls, { id, room: room.id, spot, pen, line: hand(points), at }];
}

/** Everything written in one room: the loops, the names, where they go and which shade to use. */
export function written(calls: Call[], room: Room, light: Light, names: string[], p: Palette) {
  const tall = tallOf(room);
  const queue: Record<number, number> = {};
  return calls
    .filter((c) => c.room === room.id)
    .map((c) => {
      const pen = pens[c.pen];
      let [line, at] = [c.line, c.at];
      if (!line || !at) {
        const s = room.spots[c.spot];
        const turn = (queue[c.spot] = (queue[c.spot] ?? 0) + 1);
        at = s.at[turn - 1] ?? s.at[0];
        const grow = 1 + 0.05 * c.pen;
        line = loop([s.x, s.y, s.w * grow, s.h * grow, c.id * 3 + c.pen], tall);
      }
      const words = owns(names[c.pen]);
      const wide = words.length * 0.018;
      const behind = behindWords(light, at[0] - wide / 2, at[1] - 0.03, wide, 0.06);
      return {
        id: c.id,
        pen: c.pen,
        line,
        lineColor: colorOf(
          pen,
          (c.line ? undefined : room.spots[c.spot].ring) ??
            pick(behindLine(light, line, tall), pen, p, least),
        ),
        words,
        color: colorOf(pen, pick(behind, pen, p)),
        at,
        turn: ((c.id * 37) % 9) - 5,
      };
    });
}

const isMe = (name: string) => !name.trim() || name.trim() === "Me";
/** What gets written: "mine!", "Rosa’s", "Chris’" */
export function owns(name: string) {
  const n = name.trim();
  return isMe(n) ? "mine!" : `${n}${/s$/i.test(n) ? "’" : "’s"}`;
}

export const spotName = (c: Pick<Call, "room" | "spot">) =>
  roomById(c.room)?.spots[c.spot]?.name ?? nowhere;

/** Who wants what: one entry for each person who has called something. */
export function whoWants(calls: Call[], names: string[]) {
  return names.flatMap((name, pen) => {
    const things = [...new Set(calls.filter((c) => c.pen === pen).map(spotName))];
    return things.length ? [{ pen, name: name.trim() || "Somebody", me: isMe(name), things }] : [];
  });
}
export const callsIn = (calls: Call[], house: string) =>
  calls.filter((c) => rooms.some((r) => r.id === c.room && r.house === house));

/** Who has what in one room, in a breath, and what they're fighting over. */
export function tell(calls: Call[], names: string[]) {
  if (!calls.length) return "All clean. Somebody go first.";
  const have = whoWants(calls, names).map(
    (w) => `${w.me ? "You’ve got" : `${w.name} has`} ${list(w.things)}.`,
  );
  const wanted = calls.filter((c) => c.spot >= 0);
  const fights = [
    ...new Set(
      wanted
        .filter((c) =>
          wanted.some((o) => o.room === c.room && o.spot === c.spot && o.pen !== c.pen),
        )
        .map(spotName),
    ),
  ];
  if (fights.length)
    have.push(
      `${fights.length > 1 ? "And there’s a fight" : "There’s a fight"} over ${list(fights)}. We’ll wait in the car.`,
    );
  return have.join(" ");
}

/** Checks what comes back out of the browser's storage. Anything odd is dropped. */
export function readCalls(raw: unknown): Call[] {
  if (!Array.isArray(raw)) return firstCalls;
  return raw.slice(0, 80).flatMap((c): Call[] => {
    const room = typeof c?.room === "string" ? roomById(c.room) : undefined;
    if (!room || !pens[c.pen] || !Number.isInteger(c.id) || !Number.isInteger(c.spot)) return [];
    if (c.spot < -1 || c.spot >= room.spots.length) return [];
    const call = { id: c.id, room: room.id, pen: c.pen, spot: c.spot };
    if (typeof c.line === "string" && /^M[-\d.\sC]+$/.test(c.line) && Array.isArray(c.at)) {
      const [x, y] = c.at;
      if (typeof x === "number" && typeof y === "number")
        return [{ ...call, line: c.line, at: [x, y] }];
    }
    return c.spot >= 0 ? [call] : [];
  });
}
