"use client";

import { useSyncExternalStore } from "react";
import { paletteIds, type PaletteId } from "@/config/palettes";
import { site } from "@/config/site";
import { TRIAL_KEY } from "@/config/trial";

/**
 * What a visitor has tried in the "Make it yours" panel. It stays in their browser
 * tab, or travels in a link: /?company=Front+Step+Homes&city=Tampa&palette=eola
 */
export type Trial = { company: string; city: string; palette: PaletteId };

const original: Trial = { company: "", city: "", palette: site.palette };
let current: Trial = original;
let loaded = false;
const listeners = new Set<() => void>();

const clean = (value: unknown, max: number) =>
  typeof value === "string" ? value.replace(/\s+/g, " ").trimStart().slice(0, max) : "";

export function readTrial(raw: Partial<Record<keyof Trial, unknown>>): Trial {
  const palette = paletteIds.find((id) => id === raw.palette) ?? site.palette;
  return { company: clean(raw.company, 36), city: clean(raw.city, 28), palette };
}

function load() {
  if (loaded) return;
  loaded = true;
  // On a live site, a link must never be able to change the brokerage’s name.
  if (!("demo" in document.documentElement.dataset)) return;
  try {
    const saved = JSON.parse(sessionStorage.getItem(TRIAL_KEY) ?? "{}");
    const query = Object.fromEntries(new URLSearchParams(window.location.search));
    current = readTrial({ ...saved, ...query });
    sessionStorage.setItem(TRIAL_KEY, JSON.stringify(current));
  } catch {
    // Storage can be blocked, for example inside a frame. The panel still works.
  }
}

export function setTrial(change: Partial<Trial>) {
  current = readTrial({ ...current, ...change });
  document.documentElement.dataset.palette = current.palette;
  try {
    sessionStorage.setItem(TRIAL_KEY, JSON.stringify(current));
  } catch {}
  listeners.forEach((tell) => tell());
}

export const resetTrial = () => setTrial(original);

export function useTrial() {
  return useSyncExternalStore(
    (tell) => {
      listeners.add(tell);
      return () => listeners.delete(tell);
    },
    () => {
      load();
      return current;
    },
    () => original,
  );
}
