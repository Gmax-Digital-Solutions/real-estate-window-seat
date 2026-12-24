"use client";

import { useRef } from "react";
import { palettes, pens } from "@/config/palettes";
import type { Room as RoomType } from "@/content/houses";
import { draw, tallOf, toggle, written } from "@/lib/calls";
import { hand, type Point } from "@/lib/ink";
import type { Light } from "@/lib/shade";
import { capital } from "@/lib/words";
import { useTrial } from "@/components/demo/store";
import { Lines, Pic } from "@/components/ui/pic";
import { Write } from "@/components/ui/write";
import { setPad, usePad } from "./store";

/** The mouse turns into the marker you're holding. */
const cursor = (color: string) =>
  `url("data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns='http://www.w3.org/2000/svg' width='44' height='44'><path d='M2 42l5-13 8 8z' fill='${color}'/><path d='M8 27l9 9 23-23c3-3 3-6 0-9s-6-3-9 0z' fill='${color}' stroke='#fff' stroke-width='2'/></svg>`,
  )}") 2 42, crosshair`;

/** How far to slide a cropped photo so this part of it is in the middle. */
const slide = (x: number) => Math.min(1, Math.max(0, (x - 0.3) / 0.4));

/** A room you can write in. Draw with a mouse, tap with a finger, or use the list under it. */
export function Room({
  room,
  light,
  first,
  className = "",
}: {
  room: RoomType;
  light: Light;
  first?: boolean;
  className?: string;
}) {
  const { names, pen, calls, look } = usePad();
  const palette = palettes[useTrial().palette];
  const live = useRef<SVGPathElement>(null);
  const points = useRef<Point[] | null>(null);
  const tall = tallOf(room);
  const marks = written(calls, room, light, names, palette);

  const at = (e: React.PointerEvent<HTMLDivElement>): Point => {
    const box = e.currentTarget.firstElementChild!.getBoundingClientRect();
    return [
      ((e.clientX - box.left) / box.width) * 1000,
      ((e.clientY - box.top) / box.height) * tall,
    ];
  };
  function start(e: React.PointerEvent<HTMLDivElement>) {
    if (e.button) return;
    points.current = [at(e)];
    // A finger scrolls the page, so it taps. A mouse draws.
    if (e.pointerType !== "touch") e.currentTarget.setPointerCapture(e.pointerId);
  }
  function move(e: React.PointerEvent<HTMLDivElement>) {
    if (!points.current || e.pointerType === "touch") return;
    points.current.push(at(e));
    live.current?.setAttribute("d", hand(points.current));
  }
  function stop(e: React.PointerEvent<HTMLDivElement>) {
    const drawn = points.current;
    points.current = null;
    live.current?.setAttribute("d", "");
    if (!drawn || e.type === "pointercancel") return;
    const drew = e.pointerType === "touch" ? drawn.slice(0, 1) : drawn;
    setPad((p) => ({ calls: draw(p.calls, room, p.pen, drew) }));
  }

  return (
    <Pic
      photo={room.photo}
      focus={look?.room === room.id ? [slide(look.x), room.focus[1]] : room.focus}
      first={first}
      className={`room ${className}`}
      style={{ cursor: cursor(palette[pens[pen]].ink) }}
      onPointerDown={start}
      onPointerMove={move}
      onPointerUp={stop}
      onPointerCancel={stop}
    >
      <Lines
        photo={room.photo}
        lines={marks.map((m) => ({ key: m.id, d: m.line, color: m.lineColor }))}
      />
      <svg viewBox={`0 0 1000 ${tall.toFixed(1)}`} aria-hidden="true">
        <path ref={live} className="live" style={{ stroke: `var(--c-${pens[pen]})` }} />
      </svg>
      <div className="on" aria-hidden="true">
        {marks.map((m) => (
          <span
            key={m.id}
            className={`tag hand-${pens[m.pen]}`}
            style={
              {
                "--at-x": m.at[0],
                "--at-y": m.at[1],
                "--letters": m.words.length,
                color: m.color,
                transform: `translate(-50%, -50%) rotate(${m.turn}deg)`,
              } as React.CSSProperties
            }
          >
            <Write from={0.45}>{m.words}</Write>
          </span>
        ))}
      </div>
    </Pic>
  );
}

/** Everything in the room by name, for keyboards, fingers and people who'd rather read. */
export function Spots({ room, children }: { room: RoomType; children?: React.ReactNode }) {
  const { calls, pen } = usePad();
  return (
    <div className="spots" role="group" aria-label={`Things to call: ${room.name}`}>
      {room.spots.map((s, i) => {
        const mine = calls.some((c) => c.room === room.id && c.spot === i && c.pen === pen);
        return (
          <button
            key={s.name}
            type="button"
            className="spot"
            style={{ "--pen": `var(--c-${pens[pen]})` } as React.CSSProperties}
            aria-pressed={mine}
            onClick={() =>
              setPad((p) => ({
                calls: toggle(p.calls, room.id, i, p.pen),
                look: mine ? p.look : { room: room.id, x: s.x },
              }))
            }
          >
            {capital(s.name)}
          </button>
        );
      })}
      {children}
    </div>
  );
}
