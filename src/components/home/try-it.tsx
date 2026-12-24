"use client";

import { home } from "@/content/home";
import type { Room as RoomType } from "@/content/houses";
import { tell } from "@/lib/calls";
import type { Light } from "@/lib/shade";
import { Pens } from "@/components/pens/pens";
import { Room, Spots } from "@/components/pens/room";
import { setPad, usePad } from "@/components/pens/store";

/** The pens, a room to use them in, and who's fighting over what. */
export function TryIt({ room, light }: { room: RoomType; light: Light }) {
  const { calls, names } = usePad();
  return (
    <>
      <Pens />
      <Room room={room} light={light} />
      <div className="in">
        <Spots room={room}>
          <button
            type="button"
            className="spot wipe"
            onClick={() => setPad((p) => ({ calls: p.calls.filter((c) => c.room !== room.id) }))}
          >
            {home.call.wipe}
          </button>
        </Spots>
        <p className="lead tell" aria-live="polite">
          {tell(
            calls.filter((c) => c.room === room.id),
            names,
          )}
        </p>
      </div>
    </>
  );
}
