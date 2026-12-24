import type { Pen } from "@/config/palettes";
import { loop, type Loop } from "@/lib/ink";
import { lightOf } from "@/lib/light";
import { behindLine, behindWords, colorOf, least, pick, type Shade } from "@/lib/shade";
import { Lines, Pic, tall } from "./pic";
import { Write } from "./write";

/** Something somebody wrote on a photo: a loop, some words, or both. */
export type Mark = {
  pen: Pen;
  loop?: Loop;
  words?: string[];
  /** Where the words start and how big they are, in shares and percent of the photo. */
  at?: readonly [x: number, y: number];
  size?: number;
  /** Never smaller than this, in pixels. */
  least?: number;
  turn?: number;
  /** Seconds before the words start. */
  from?: number;
  /** Place the words with a class instead. */
  place?: string;
  /** Shades are worked out from the photo. Set them here to overrule that. */
  ring?: Shade;
  shade?: Shade;
};

/** Finds the shade each mark needs, so it can be read on this photo. */
export async function shadesFor(photo: React.ComponentProps<typeof Pic>["photo"], marks: Mark[]) {
  const light = await lightOf(photo);
  const t = tall(photo);
  return marks.map((m) => {
    const d = m.loop && loop(m.loop, t);
    const size = (m.size ?? 6) / 100;
    const longest = Math.max(0, ...(m.words ?? []).map((w) => w.length));
    const [w, h] = [longest * size * 0.46, ((m.words?.length ?? 0) * size * 0.92 * 1000) / t];
    const [x, y] = m.at ?? [0.5, 0.5];
    return {
      ...m,
      d,
      line:
        m.ring ?? m.shade ?? (d ? pick(behindLine(light, d, t), m.pen, undefined, least) : "ink"),
      word: m.shade ?? pick(behindWords(light, x, y, w, h), m.pen),
    };
  });
}

/** A photo with writing on it that never changes. For rooms people can write in, see Room. */
export async function Scene({
  marks,
  children,
  ...pic
}: { marks: Mark[] } & React.ComponentProps<typeof Pic>) {
  const drawn = await shadesFor(pic.photo, marks);
  const loops = drawn.flatMap((m, key) =>
    m.d ? [{ key, d: m.d, color: colorOf(m.pen, m.line) }] : [],
  );
  return (
    <Pic {...pic}>
      {loops.length > 0 && <Lines photo={pic.photo} lines={loops} />}
      <div className="on">
        {drawn.map(
          (m, i) =>
            m.words && (
              <p
                key={i}
                aria-hidden="true"
                className={`hand-${m.pen} ${m.place ?? ""}`}
                style={{
                  color: colorOf(m.pen, m.word),
                  ...(m.at && {
                    left: `${m.at[0] * 100}%`,
                    top: `${m.at[1] * 100}%`,
                    fontSize: `max(${m.least ?? 0}px, ${m.size}cqw)`,
                    transform: `rotate(${m.turn ?? 0}deg)`,
                  }),
                }}
              >
                {m.words.map((w, k) => (
                  <Write
                    key={w}
                    from={(m.from ?? 0.5) + 0.055 * m.words!.slice(0, k).join("").length}
                  >
                    {w}
                  </Write>
                ))}
              </p>
            ),
        )}
        {children}
      </div>
    </Pic>
  );
}
