"use client";

import { useState, useTransition } from "react";
import { askToSell } from "@/app/actions";
import { selling } from "@/content/selling";
import { isAddress, isPhone } from "@/lib/checks";
import { capital } from "@/lib/words";
import { Done } from "@/components/forms/done";
import { Field } from "@/components/forms/field";
import { Trap, trapped } from "@/components/forms/trap";

const { form: words } = selling;
const clean = { address: "", phone: "", form: "" };

/** Type what your house fought over and it becomes the headline. */
export function SellForm({ isDemo }: { isDemo: boolean }) {
  const [form, setForm] = useState({ spot: "", address: "", phone: "" });
  const [problems, setProblems] = useState(clean);
  const [done, setDone] = useState(false);
  const [sending, send] = useTransition();
  const spot = form.spot.trim() || words.spot.example;

  function change(field: keyof typeof form, value: string) {
    setForm({ ...form, [field]: value });
    setProblems({ ...problems, [field]: "", form: "" });
  }
  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (sending) return;
    const found = {
      address: isAddress(form.address) ? "" : words.problems.address,
      phone: isPhone(form.phone) ? "" : words.problems.phone,
      form: "",
    };
    setProblems(found);
    const first = (["address", "phone"] as const).find((f) => found[f]);
    if (first) {
      const field = e.currentTarget.elements.namedItem(first);
      return field instanceof HTMLElement ? field.focus() : undefined;
    }
    const website = trapped(e.currentTarget);
    send(async () => {
      const result = await askToSell({ ...form, website });
      if (result.ok) setDone(true);
      else setProblems({ ...found, [result.field ?? "form"]: result.message });
    });
  }

  return (
    <div className="split items-start">
      <div>
        <h2 className="big">{words.title}</h2>
        <p className="lead mt-5">{words.text}</p>
        <p className="headline hand-me" aria-hidden="true">
          {capital(spot)}.
        </p>
      </div>
      {done ? (
        <Done>
          <h3 className="mid">{words.done}</h3>
          <p className="lead mt-3.5">{words.doneText}</p>
          {isDemo && <p className="mt-5 max-w-[30em] text-fine">{words.sample}</p>}
        </Done>
      ) : (
        <form onSubmit={submit} noValidate>
          <Field
            id="spot"
            words={words.spot}
            maxLength={32}
            autoComplete="off"
            value={form.spot}
            change={(v) => change("spot", v)}
          />
          <Field
            id="address"
            words={words.address}
            maxLength={120}
            autoComplete="street-address"
            value={form.address}
            problem={problems.address}
            change={(v) => change("address", v)}
          />
          <Field
            id="phone"
            type="tel"
            words={words.phone}
            maxLength={40}
            autoComplete="tel"
            value={form.phone}
            problem={problems.phone}
            change={(v) => change("phone", v)}
          />
          <Trap />
          <p className="mt-8">
            <button type="submit" className="btn btn-big" aria-disabled={sending}>
              {sending ? words.sending : words.button}
            </button>
          </p>
          <p role="alert" className="problem">
            {problems.form}
          </p>
        </form>
      )}
    </div>
  );
}
