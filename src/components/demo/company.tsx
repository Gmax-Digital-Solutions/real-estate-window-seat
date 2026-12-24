"use client";

import { site } from "@/config/site";
import { useTrial } from "./store";

/** The brokerage's name and city. In the demo, a visitor can swap in their own. */
export function useNames() {
  const trial = useTrial();
  const city = trial.city.trim();
  return {
    company: trial.company.trim() || site.name,
    city: city || site.contact.city,
    area: city || site.area,
    renamed: !!trial.company.trim(),
  };
}

/** A sentence from src/content with {company}, {city}, {area}, {state} and {phone} filled in. */
export function Fill({ text }: { text: string }) {
  const { company, city, area } = useNames();
  return text
    .replaceAll("{company}", company)
    .replaceAll("{city}", city)
    .replaceAll("{area}", area)
    .replaceAll("{state}", site.contact.state)
    .replaceAll("{phone}", site.contact.phone);
}

/** The logo: the name, handwritten. */
export function Wordmark() {
  const { company } = useNames();
  return (
    <span className="logo" style={{ "--letters": company.length } as React.CSSProperties}>
      {company}
    </span>
  );
}

/** The name in the footer, as big as its longest word allows. */
export function BigName() {
  const { company } = useNames();
  const longest = Math.max(...company.split(" ").map((w) => w.length));
  return (
    <span
      className="big-name hand-me"
      style={{ fontSize: `min(clamp(72px, 13vw, 230px), ${Math.round(175 / longest)}vw)` }}
    >
      {company}
    </span>
  );
}

export function DemoNote() {
  const { company, renamed } = useNames();
  const samples = "The houses, people and prices are samples, and the photos are stock.";
  return renamed
    ? `Sample website by ${site.agency.name}, previewed as ${company}. ${samples}`
    : `Sample website by ${site.agency.name}. ${site.name} is a made-up brokerage. ${samples}`;
}
