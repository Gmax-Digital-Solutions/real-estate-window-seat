"use client";

import { useState, useSyncExternalStore, useTransition } from "react";
import Image from "next/image";
import Link from "next/link";
import { askToLook } from "@/app/actions";
import { images, type ImageKey } from "@/config/images";
import { pens } from "@/config/palettes";
import { site } from "@/config/site";
import { look } from "@/content/look";
import { callsIn, whoWants } from "@/lib/calls";
import { isName, isPhone } from "@/lib/checks";
import { note, noteLines } from "@/lib/note";
import { clock, nextDays, type Day } from "@/lib/slots";
import { capital, inWords, list } from "@/lib/words";
import { Done } from "@/components/forms/done";
import { Field } from "@/components/forms/field";
import { Trap, trapped } from "@/components/forms/trap";
import { setPad, usePad } from "@/components/pens/store";
import { Lines, Pic } from "@/components/ui/pic";
import { Ticks } from "@/components/ui/tick";
import { Write } from "@/components/ui/write";

/** A house as the form needs it. */
export type Mini = {
  id: string;
  spot: string;
  short: string;
  photo: ImageKey;
  focus: [number, number];
  line: { d: string; color: string };
};

const { problems: says, done: after } = look;
const { times, most } = site.visits;
const clean = { houses: "", name: "", phone: "", form: "" };

/* The days depend on today, so they can only be worked out in the visitor's browser. */
let week: Day[] | undefined;
const thisWeek = () => (week ??= nextDays(new Date()));
const never = () => () => {};

export function Booking({ houses, isDemo }: { houses: Mini[]; isDemo: boolean }) {
  const pad = usePad();
  const days = useSyncExternalStore(never, thisWeek, () => undefined);
  const [chosen, setChosen] = useState<string[]>();
  const [coming, setComing] = useState([true, true, false, true, false]);
  const [picked, setPicked] = useState<string>();
  const [time, setTime] = useState(times[1]);
  const [form, setForm] = useState({ name: "", phone: "" });
  const [problems, setProblems] = useState(clean);
  const [done, setDone] = useState(false);
  /** Once they start changing the plan, it stops writing itself slowly. */
  const [touched, setTouched] = useState(false);
  const [sending, send] = useTransition();

  const picks = chosen ?? [pad.bring || houses[1].id];
  const day = days?.find((d) => d.date === picked) ?? days?.[1];
  const everybody = [...pad.names.map((n) => n.trim() || "Somebody"), look.extra];
  const who = everybody.filter((_, i) => coming[i]);
  const called = pad.bring && picks.includes(pad.bring) ? callsIn(pad.calls, pad.bring) : [];
  const shorts = picks.map((id) => houses.find((h) => h.id === id)!.short);
  const plan = note(`${day?.weekday ?? "One day"}, ${clock(time)}`, shorts, who);

  function change(field: keyof typeof form, value: string) {
    setForm({ ...form, [field]: value });
    setProblems({ ...problems, [field]: "", form: "" });
  }
  function pick(id: string) {
    // The oldest pick makes room for the newest.
    setChosen(picks.includes(id) ? picks.filter((p) => p !== id) : [...picks.slice(1 - most), id]);
    setProblems({ ...problems, houses: "" });
  }
  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (sending || !day) return;
    const found = {
      houses: picks.length ? "" : says.houses,
      name: isName(form.name) ? "" : says.name,
      phone: isPhone(form.phone) ? "" : says.phone,
      form: "",
    };
    setProblems(found);
    if (found.houses) return e.currentTarget.querySelector<HTMLElement>(".mini")?.focus();
    const first = (["name", "phone"] as const).find((f) => found[f]);
    if (first) {
      const field = e.currentTarget.elements.namedItem(first);
      return field instanceof HTMLElement ? field.focus() : undefined;
    }
    const website = trapped(e.currentTarget);
    send(async () => {
      const result = await askToLook({
        ...form,
        houses: picks,
        who,
        date: day.date,
        time,
        list: called.map((c) => ({ name: everybody[c.pen], room: c.room, spot: c.spot })),
        website,
      });
      if (result.ok) setDone(true);
      else setProblems({ ...found, [result.field ?? "form"]: result.message });
    });
  }

  const fill = (text: string) =>
    text
      .replace("{when}", day ? `${day.long} at ${clock(time)}` : "")
      .replace("{name}", form.name.trim().split(/\s+/)[0])
      .replace(
        "{start}",
        shorts.length > 1 ? after.first.replace("{house}", shorts[0]) : after.door,
      );

  return (
    <section className="book">
      {done ? (
        <Done className="page">
          <h1 className="big text-[clamp(46px,5.8vw,104px)]">{isDemo ? after.demo : after.live}</h1>
          <p className="lead mt-5.5 max-w-[28em]">
            {fill(isDemo ? after.demoText : after.liveText)}
          </p>
          <Ticks list={after.list} pen="me" />
          <p className="mt-9">
            <button type="button" className="btn btn-dark" onClick={() => setDone(false)}>
              {after.change}
            </button>
          </p>
          {isDemo && <p className="mt-6 max-w-[30em] text-fine">{after.sample}</p>}
        </Done>
      ) : (
        <form className="page" onSubmit={submit} onClickCapture={() => setTouched(true)} noValidate>
          <h1 className="big text-[clamp(46px,5.8vw,104px)]">{look.title}</h1>
          <p className="lead mt-4.5">{look.text.replace("{most}", inWords(most))}</p>
          <fieldset>
            <legend className="mid">{look.houses}</legend>
            <div className="minis">
              {houses.map((h) => {
                const on = picks.includes(h.id);
                return (
                  <button
                    key={h.id}
                    type="button"
                    className="mini"
                    aria-pressed={on}
                    onClick={() => pick(h.id)}
                  >
                    <Pic
                      inline
                      photo={h.photo}
                      focus={h.focus}
                      alt=""
                      sizes="(width < 901px) 240px, 280px"
                    >
                      {on && <Lines photo={h.photo} lines={[{ key: h.id, ...h.line }]} />}
                    </Pic>
                    {h.spot}
                  </button>
                );
              })}
            </div>
            <p role="alert" className="problem">
              {problems.houses}
            </p>
            {called.length > 0 && (
              <div className="bringing">
                <p className="font-semibold">{look.bringing}</p>
                {whoWants(called, pad.names).map((w) => (
                  <p key={w.pen}>
                    {w.name}: {list(w.things)}
                  </p>
                ))}
                <button type="button" onClick={() => setPad({ bring: "" })}>
                  {look.leave}
                </button>
              </div>
            )}
          </fieldset>
          <fieldset>
            <legend className="mid">{look.who}</legend>
            <div className="chips">
              {everybody.map((name, i) => (
                <button
                  key={i}
                  type="button"
                  className="chip"
                  style={{ "--chip": `var(--c-${pens[i] ?? "room"})` } as React.CSSProperties}
                  aria-pressed={coming[i]}
                  onClick={() => setComing(coming.map((c, j) => (j === i ? !c : c)))}
                >
                  {name}
                </button>
              ))}
            </div>
          </fieldset>
          <fieldset>
            <legend className="mid">{look.when}</legend>
            <div className="chips">
              {(days ?? Array<undefined>(6).fill(undefined)).map((d, i) => (
                <button
                  key={d?.date ?? i}
                  type="button"
                  disabled={!d}
                  className="chip min-w-21"
                  aria-pressed={!!d && d.date === day?.date}
                  onClick={() => d && setPicked(d.date)}
                >
                  {d?.short ?? "\u00a0"}
                  {d && <span className="sr-only">, {d.long}</span>}
                </button>
              ))}
            </div>
            <div className="chips">
              {times.map((t) => (
                <button
                  key={t}
                  type="button"
                  className="chip"
                  aria-pressed={t === time}
                  onClick={() => setTime(t)}
                >
                  {capital(clock(t))}
                </button>
              ))}
            </div>
          </fieldset>
          <fieldset>
            <legend className="mid">{look.you}</legend>
            <Field
              id="name"
              words={look.name}
              autoComplete="name"
              maxLength={60}
              value={form.name}
              problem={problems.name}
              change={(v) => change("name", v)}
            />
            <Field
              id="phone"
              type="tel"
              words={look.phone}
              autoComplete="tel"
              maxLength={40}
              value={form.phone}
              problem={problems.phone}
              change={(v) => change("phone", v)}
            />
            <Trap />
          </fieldset>
          <p className="mt-10">
            <button type="submit" className="btn btn-huge" aria-disabled={sending}>
              {sending ? look.sending : look.button}
            </button>
          </p>
          <p role="alert" className="problem">
            {problems.form}
          </p>
          <p className="mt-4.5 text-fine">
            {look.small}{" "}
            <Link href="/privacy" className="underline underline-offset-4">
              {look.privacy}
            </Link>
          </p>
        </form>
      )}
      <Sky plan={plan} slowly={!touched} />
    </section>
  );
}

/** The plan, written in the sky while you make it. */
function Sky({ plan, slowly }: { plan: string[]; slowly: boolean }) {
  const lines = noteLines(plan);
  return (
    <div className="up">
      <Image
        src={images.sky.src}
        alt={images.sky.alt}
        width={images.sky.width}
        height={images.sky.height}
        sizes="(width < 600px) 560px, (width < 901px) 900px, 62vw"
        preload
      />
      <div className="air">
        <div className="note">
          {/* It says what the form says, so screen readers can skip it. */}
          <p className="hand-me" aria-hidden="true">
            {lines.map((line, i) => (
              <Write
                key={i}
                from={slowly ? 0.3 + 0.035 * lines.slice(0, i).join("").length : 0}
                pace={slowly ? 0.035 : 0}
              >
                {line}
              </Write>
            ))}
          </p>
        </div>
      </div>
    </div>
  );
}
