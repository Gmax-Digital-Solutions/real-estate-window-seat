import { existsSync, readdirSync } from "node:fs";
import sharp from "sharp";
import { describe, expect, it } from "vitest";
import { images } from "@/config/images";
import { palettes, pens, type Palette } from "@/config/palettes";
import { site } from "@/config/site";
import { finder } from "@/content/finder";
import { home } from "@/content/home";
import { houseById, houses, rooms, tryRoom, roomById } from "@/content/houses";
import { longestName, people } from "@/content/pens";
import { selling } from "@/content/selling";
import { readTrial } from "@/components/demo/store";
import {
  callsIn,
  draw,
  firstCalls,
  nearest,
  owns,
  readCalls,
  tallOf,
  tell,
  toggle,
  whoWants,
  written,
  type Call,
} from "@/lib/calls";
import { isAddress, isPhone } from "@/lib/checks";
import { contrast, luminance, rgb } from "@/lib/color";
import { lookSchema, sellSchema } from "@/lib/forms";
import { hand, loop, pointsOf } from "@/lib/ink";
import { lightOf } from "@/lib/light";
import { note, noteLines } from "@/lib/note";
import { across, behindWords, down, pick, standsOut } from "@/lib/shade";
import { clock, nextDays } from "@/lib/slots";
import { capital, inside, list, money, wrap } from "@/lib/words";

const sets = Object.values(palettes).map((p: Palette) => [p.label, p] as const);
const names = people.map((p) => p.name);
const on = (a: string, b: string) => contrast(rgb(a), rgb(b));

describe("colors", () => {
  it.each(sets)("%s: words can be read everywhere", (_, p) => {
    expect(on(p.room, "#FFFFFF")).toBeGreaterThanOrEqual(7);
    for (const wall of [p.glass, p.chair]) expect(on(p.room, wall)).toBeGreaterThanOrEqual(4.5);
    for (const pen of pens) {
      expect(on(p[pen].ink, "#FFFFFF"), `${pen} on white`).toBeGreaterThanOrEqual(4.5);
      expect(on(p[pen].light, p.room), `${pen} on the dark one`).toBeGreaterThanOrEqual(7);
      // The list of who called what, in big letters on the chair color.
      expect(on(p[pen].ink, p.chair), `${pen} on the chair`).toBeGreaterThanOrEqual(3);
    }
  });
  it.each(sets)("%s: the plan can be read in the sky", (_, p) => {
    expect(on(p.me.ink, "#6AAEC3")).toBeGreaterThanOrEqual(2.5);
    expect(on(p.me.ink, "#85BED2")).toBeGreaterThanOrEqual(3);
  });
});

describe("photos", () => {
  it.each(Object.entries(images))("%s is there, described and the right size", async (_, photo) => {
    expect(existsSync(`public${photo.src}`)).toBe(true);
    expect(photo.alt.length).toBeGreaterThan(3);
    const { width, height } = await sharp(`public${photo.src}`).metadata();
    expect([width, height]).toEqual([photo.width, photo.height]);
  });
  it("has no strays", () => {
    const used = Object.values(images).map((i) => i.src.replace("/images/", ""));
    expect(readdirSync("public/images").sort()).toEqual(used.sort());
  });
});

describe("houses", () => {
  it("each have their own address, and rooms with their own names", () => {
    expect(new Set(houses.map((h) => h.id)).size).toBe(houses.length);
    expect(new Set(rooms.map((r) => r.id)).size).toBe(rooms.length);
    for (const h of houses) expect(h.id).toMatch(/^[a-z-]+$/);
  });
  it("show up where the site looks for them", () => {
    expect(roomById(tryRoom)).toBeTruthy();
    for (const id of home.spots.show) expect(houseById(id), id).toBeTruthy();
    const wants = finder.wants.map((w) => w.id);
    for (const h of houses) for (const id of h.like) expect(wants).toContain(id);
    for (const id of wants)
      expect(
        houses.some((h) => h.like.includes(id)),
        id,
      ).toBe(true);
  });
  it.each(rooms.map((r) => [r.id, r] as const))("%s: names stay on the photo", (_, r) => {
    for (const s of r.spots) {
      expect(s.at, s.name).toHaveLength(pens.length);
      s.at.forEach(([x, y], i) => {
        expect(Math.min(x, 1 - x), `${s.name}, name ${i + 1}, across`).toBeGreaterThanOrEqual(0.08);
        expect(Math.min(y, 1 - y), `${s.name}, name ${i + 1}, down`).toBeGreaterThanOrEqual(0.035);
        for (const [x2, y2] of s.at.slice(i + 1))
          expect(
            Math.abs(x - x2) >= 0.13 || Math.abs(y - y2) >= 0.065,
            `${s.name}: two names on top of each other`,
          ).toBe(true);
      });
    }
  });
  it.each(rooms.map((r) => [r.id, r] as const))("%s: names can be read", async (_, r) => {
    const light = await lightOf(r.photo);
    expect(light).toHaveLength(across * down * 2);
    for (const s of r.spots)
      for (const [x, y] of s.at)
        for (const pen of pens) {
          const w = longestName * 0.018;
          const behind = behindWords(light, x - w / 2, y - 0.03, w, 0.06);
          const shade = pick(behind, pen);
          expect(
            standsOut(behind, pen, shade, palettes[site.palette]),
            `${s.name}, ${pen}`,
          ).toBeGreaterThanOrEqual(2.1);
        }
  });
});

describe("the marker", () => {
  it("draws the same loop every time, around the right place", () => {
    const a = loop([0.5, 0.5, 0.1, 0.2, 3], 600);
    expect(a).toBe(loop([0.5, 0.5, 0.1, 0.2, 3], 600));
    const points = pointsOf(a);
    expect(points).toHaveLength(13);
    for (const [x, y] of points) {
      expect(Math.abs(x - 500)).toBeLessThan(120);
      expect(Math.abs(y - 300)).toBeLessThan(145);
    }
  });
  it("tidies up a shaky hand", () => {
    const shaky = Array.from({ length: 90 }, (_, i) => [i, i % 2] as const);
    expect(pointsOf(hand(shaky)).length).toBeLessThan(12);
  });
  it("picks a shade that shows", () => {
    expect(pick([1, 1], "me")).toBe("ink");
    expect(pick([0, 0], "me")).toBe("light");
    expect(pick([luminance(rgb("#5B78C8"))], "me")).toBe("white");
  });
});

describe("calling things", () => {
  const room = roomById(tryRoom)!;
  const tall = tallOf(room);
  const chair = room.spots[0];
  const middle = [chair.x * 1000, chair.y * tall] as const;

  it("knows what's under the pen", () => {
    expect(nearest(room, ...middle)).toBe(0);
    expect(nearest(room, 10, 10)).toBe(-1);
  });
  it("takes a tap, and takes it back", () => {
    const once = draw([], room, 0, [middle]);
    expect(once).toMatchObject([{ room: room.id, spot: 0, pen: 0 }]);
    expect(draw(once, room, 0, [middle])).toEqual([]);
  });
  it("keeps a loop drawn by hand", () => {
    const around = Array.from({ length: 30 }, (_, i) => {
      const a = (i / 29) * Math.PI * 2;
      return [middle[0] + Math.cos(a) * 100, middle[1] + Math.sin(a) * 120] as const;
    });
    const [call] = draw([], room, 2, around);
    expect(call).toMatchObject({ spot: 0, pen: 2 });
    expect(call.line).toMatch(/^M/);
  });
  it("lets people circle something that isn't on the list", () => {
    const [call] = draw([], room, 0, [[20, 20]]);
    expect(call.spot).toBe(-1);
    expect(tell([call], names)).toBe("You’ve got that bit over there.");
  });
  it("puts two names in two places", async () => {
    const calls = toggle(toggle([], room.id, 0, 0), room.id, 0, 1);
    const [a, b] = written(calls, room, await lightOf(room.photo), names, palettes[site.palette]);
    expect(a.words).toBe("mine!");
    expect(b.words).toBe("The tall one’s");
    expect(a.at).not.toEqual(b.at);
  });
  it("says who has what, and who's fighting", () => {
    expect(tell([], names)).toBe("All clean. Somebody go first.");
    const calls = toggle(toggle([], room.id, 0, 0), room.id, 0, 1);
    expect(tell(calls, names)).toBe(
      "You’ve got the good orange chair. The tall one has the good orange chair. There’s a fight over the good orange chair. We’ll wait in the car.",
    );
  });
  it("writes names the way people do", () => {
    expect(["Me", "", "Rosa", "Chris"].map(owns)).toEqual(["mine!", "mine!", "Rosa’s", "Chris’"]);
  });
  it("starts every house with two calls, and keeps houses apart", () => {
    expect(firstCalls).toHaveLength(houses.length * 2);
    for (const h of houses) expect(whoWants(callsIn(firstCalls, h.id), names)).toHaveLength(2);
  });
  it("drops anything odd that comes back from the browser", () => {
    const good: Call = { id: 1, room: room.id, pen: 1, spot: 2 };
    const odd = [
      null,
      { ...good, room: "attic" },
      { ...good, pen: 9 },
      { ...good, spot: 99 },
      { ...good, spot: -1 },
      { ...good, spot: -1, line: "url(#x)", at: [0, 0] },
    ];
    expect(readCalls([good, ...odd])).toEqual([good]);
    expect(readCalls("nope")).toBe(firstCalls);
  });
});

describe("words", () => {
  it("lists, prices and capitals", () => {
    expect([[], ["a"], ["a", "b"], ["a", "b", "c"]].map(list)).toEqual([
      "",
      "a",
      "a and b",
      "a, b and c",
    ]);
    expect(money(565000)).toBe("$565,000");
    expect(capital("the tub")).toBe("The tub");
    expect(["The dog", "My mother", "Rosa", "Theo"].map(inside)).toEqual([
      "the dog",
      "my mother",
      "Rosa",
      "Theo",
    ]);
  });
  it("breaks lines like somebody writing by hand", () => {
    expect(wrap("me, the tall one and the dog.", 18)).toEqual(["me, the tall one", "and the dog."]);
  });
  it("writes the plan, and keeps it short enough for the sky", () => {
    expect(note("Monday, 10 am", ["the porch"], ["Me", "The tall one", "The dog"])).toEqual([
      "Monday, 10 am.",
      "The porch.",
      "Me, the tall one and the dog.",
    ]);
    expect(note("Monday, noon", ["the tub", "a", "b"], ["1", "2", "3", "4"])).toEqual([
      "Monday, noon.",
      "The tub and two more.",
      "All four of us.",
    ]);
    expect(note("Monday, noon", [], [])).toEqual(["Monday, noon.", "Somewhere.", "Nobody yet."]);
    const long = houses.map((h) => h.short).sort((a, b) => b.length - a.length);
    for (const n of [1, 2, 3])
      expect(
        noteLines(note("Wednesday, 10 am", long.slice(0, n), names.slice(1))).length,
      ).toBeLessThanOrEqual(7);
  });
  it("has pens for everybody at the open house", () => {
    for (const [, pen] of selling.pens.people) expect(pens).toContain(pen);
    expect(selling.pens.people.filter(([, , l]) => l[0] === 0.738)).toHaveLength(7);
  });
});

describe("showings", () => {
  it("skips Sundays and holidays, and gives two days' notice", () => {
    expect(nextDays(new Date("2026-12-23T15:00:00Z")).map((d) => d.date)).toEqual([
      "2026-12-26",
      "2026-12-28",
      "2026-12-29",
      "2026-12-30",
      "2026-12-31",
      "2027-01-02",
    ]);
  });
  it("goes by the date in Florida", () => {
    // Already Tuesday in London, still Monday evening in Orlando.
    expect(nextDays(new Date("2026-06-02T02:00:00Z"), 1)[0].date).toBe("2026-06-03");
  });
  it("says the time", () => {
    expect(["9:00", "12:00", "16:30"].map(clock)).toEqual(["9\u00a0am", "noon", "4:30\u00a0pm"]);
  });
});

describe("the forms", () => {
  const good = () => ({
    name: "Rosa",
    phone: "(407) 555-0100",
    houses: [houses[0].id],
    who: ["Me", "The dog"],
    date: nextDays(new Date())[0].date,
    time: site.visits.times[0],
    list: [{ name: "Me", room: rooms[0].id, spot: 0 }],
  });
  const problem = (change: object) =>
    lookSchema.safeParse({ ...good(), ...change }).error?.issues[0].path[0];
  it("accepts a good one", () => expect(lookSchema.safeParse(good()).success).toBe(true));
  it("spots each kind of mistake", () => {
    expect(problem({ name: "  " })).toBe("name");
    expect(problem({ phone: "555-0142" })).toBe("phone");
    expect(problem({ houses: [] })).toBe("houses");
    expect(problem({ houses: ["castle"] })).toBe("houses");
    expect(problem({ date: "2020-01-01" })).toBe("date");
    expect(problem({ time: "3:00" })).toBe("time");
    expect(problem({ who: ["x".repeat(99)] })).toBe("who");
    expect(problem({ list: [{ name: "Me", room: "attic", spot: 0 }] })).toBe("list");
    expect(problem({ list: [{ name: "Me", room: rooms[0].id, spot: 99 }] })).toBe("list");
  });
  it("checks sellers too", () => {
    const seller = { spot: "", address: "12 Oak Street", phone: "407 555 0100" };
    expect(sellSchema.safeParse(seller).success).toBe(true);
    expect(sellSchema.safeParse({ ...seller, address: "12" }).success).toBe(false);
    expect([isPhone("1 407 555 0142"), isPhone("call me"), isAddress("  a ")]).toEqual([
      true,
      false,
      false,
    ]);
  });
});

describe("the Make it yours panel", () => {
  it("cleans up whatever arrives in a link", () => {
    expect(readTrial({ company: "  Front   Step ", city: 4, palette: "nope" })).toEqual({
      company: "Front Step ",
      city: "",
      palette: site.palette,
    });
    expect(readTrial({ company: "x".repeat(99) }).company).toHaveLength(36);
  });
});
