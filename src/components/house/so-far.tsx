"use client";

import Link from "next/link";
import { pens } from "@/config/palettes";
import { bookHref } from "@/config/site";
import { house as words } from "@/content/house";
import { callsIn, whoWants } from "@/lib/calls";
import { list } from "@/lib/words";
import { setPad, usePad } from "@/components/pens/store";

const { soFar } = words;

/** Who called what in this house, and a way to bring the list along. */
export function SoFar({ house }: { house: string }) {
  const { calls, names } = usePad();
  const wants = whoWants(callsIn(calls, house), names);
  return (
    <section className="bg-chair">
      <div className="in end">
        <div>
          <h2 className="big">{soFar.title}</h2>
          <div aria-live="polite" className="mt-6">
            {wants.map((w) => (
              <p
                key={w.pen}
                className={`so-far hand-${pens[w.pen]}`}
                style={{ color: `var(--c-${pens[w.pen]})` }}
              >
                {w.name}: {list(w.things)}
              </p>
            ))}
            {!wants.length && <p className="so-far hand-me">{soFar.none}</p>}
          </div>
        </div>
        <div>
          <p className="lead">{wants.length > 1 ? soFar.many : soFar.few}</p>
          <p className="mt-7">
            <Link href={bookHref} className="btn btn-big" onClick={() => setPad({ bring: house })}>
              {soFar.button}
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
