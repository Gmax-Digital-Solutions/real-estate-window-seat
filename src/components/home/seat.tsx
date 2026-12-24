"use client";

import { useState } from "react";
import Image from "next/image";
import { images } from "@/config/images";
import { home } from "@/content/home";
import { people } from "@/content/pens";
import { Fill } from "@/components/demo/company";
import { rename, setPad } from "@/components/pens/store";
import { Pic } from "@/components/ui/pic";
import { Write } from "@/components/ui/write";

const { seat } = home;
/** The headline's room on the glass, in letters. A longer line is written smaller. */
const fits = 7;

/** The first thing people see. Call the window seat, and the dog moves in. */
export function Seat() {
  const [name, setName] = useState("");
  const [up, setUp] = useState(false);
  const [typed, setTyped] = useState(false);
  const who = name.trim();
  const lines = up
    ? who
      ? [`${who} ${seat.dog.title[0]}`, ...seat.dog.title.slice(1)]
      : seat.dog.nameless
    : [who ? `${who} ${seat.calls}` : seat.title[0], ...seat.title.slice(1)];

  function type(value: string) {
    setName(value);
    setUp(false);
    setTyped(true);
    rename(0, value.trim() || people[0].name);
  }

  return (
    <section className="seat dark" data-up={up}>
      <Pic
        photo="seat"
        focus={[0.5, 0.92]}
        first
        sizes="(width < 600px) 840px, (width < 901px) 900px, 100vw"
      >
        {/* The same seat a moment later. It's there from the start, so the dog can move at once. */}
        <Image
          src={images.seat2.src}
          alt=""
          width={images.seat2.width}
          height={images.seat2.height}
          sizes="(width < 600px) 840px, (width < 901px) 900px, 100vw"
        />
        <div className="on">
          <h1 className="glass hand-me" aria-label={lines.join(" ")}>
            {lines.map((line, i) => (
              <Write
                key={`${up}-${i}`}
                from={typed && !up ? 0 : 0.35 + 0.055 * (lines.slice(0, i).join("").length + i)}
                pace={typed && !up ? 0 : 0.055}
                style={{
                  fontSize: line.length > fits ? `${(fits / line.length).toFixed(2)}em` : "1em",
                }}
              >
                {line}
              </Write>
            ))}
          </h1>
        </div>
      </Pic>
      <div className="band in">
        <p className="lead" aria-live="polite">
          <Fill text={up ? seat.dog.text : seat.text} />
        </p>
        <form
          className="ask"
          onSubmit={(e) => {
            e.preventDefault();
            setUp(!up);
            if (!up) setPad({ pen: 0 });
          }}
        >
          <label>
            {seat.label}
            <input
              className="name"
              type="text"
              maxLength={12}
              autoComplete="given-name"
              placeholder={seat.placeholder}
              value={name}
              onChange={(e) => type(e.target.value)}
            />
          </label>
          <button className="btn" type="submit">
            {up ? seat.dog.button : seat.button}
          </button>
        </form>
      </div>
    </section>
  );
}
