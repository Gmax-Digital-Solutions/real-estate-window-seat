"use client";

import { useState } from "react";
import { finder } from "@/content/finder";
import { capital, inWords } from "@/lib/words";

type Card = { id: string; like: string[]; price: number; card: React.ReactNode };

/** Pick what you'd call and what you'd pay. Houses that fit come first, the rest fade back. */
export function Finder({ houses }: { houses: Card[] }) {
  const [want, setWant] = useState("");
  const [most, setMost] = useState(0);
  const fits = (h: Card) => (!want || h.like.includes(want)) && (!most || h.price <= most);
  const [yes, no] = [houses.filter(fits), houses.filter((h) => !fits(h))];
  const { says } = finder;
  const count =
    yes.length === houses.length
      ? says.all
      : yes.length > 1
        ? says.some
        : yes.length
          ? says.one
          : says.none;

  return (
    <>
      <section className="in pt-[clamp(56px,6vw,110px)] pb-[clamp(40px,4.5vw,80px)]">
        <h1 className="big text-[clamp(48px,7.4vw,132px)]">{finder.title}</h1>
        <div role="group" aria-label={finder.title} className="want mt-8.5">
          {finder.wants.map((w) => (
            <button
              key={w.id}
              type="button"
              aria-pressed={want === w.id}
              onClick={() => setWant(want === w.id ? "" : w.id)}
            >
              {w.name}
            </button>
          ))}
        </div>
        <div className="mt-7.5 flex flex-wrap items-center gap-x-8.5 gap-y-3">
          <div role="group" aria-label="Most you’d pay" className="flex flex-wrap gap-3">
            {finder.caps.map((c) => (
              <button
                key={c.most}
                type="button"
                className="chip"
                aria-pressed={most === c.most}
                onClick={() => setMost(c.most)}
              >
                {c.name}
              </button>
            ))}
          </div>
          <p className="lead" aria-live="polite">
            {count.replace("{count}", capital(inWords(yes.length)))}
          </p>
        </div>
      </section>
      <section>
        <h2 className="sr-only">Houses</h2>
        <div className="homes">
          {[...yes, ...no].map((h) => (
            <div key={h.id} data-no={!fits(h) || undefined}>
              {h.card}
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
