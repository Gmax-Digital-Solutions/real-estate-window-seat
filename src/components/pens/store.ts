"use client";

import { useSyncExternalStore } from "react";
import { houseById } from "@/content/houses";
import { longestName, people } from "@/content/pens";
import { firstCalls, readCalls, type Call } from "@/lib/calls";

/**
 * Who has which pen and what they've called. It stays in the visitor's own browser tab, so calls
 * made on the home page are still there on the house's own page and on the booking form.
 */
export type Pad = {
  names: string[];
  pen: number;
  calls: Call[];
  /** The house whose list is coming along to the booking form. */
  bring: string;
  /** The thing somebody just called by name, so a cropped photo can slide over to it. */
  look?: { room: string; x: number };
};

const KEY = "window-seat-pens";
const fresh: Pad = { names: people.map((p) => p.name), pen: 0, calls: firstCalls, bring: "" };
let pad = fresh;
let loaded = false;
const listeners = new Set<() => void>();

function load() {
  if (loaded) return;
  loaded = true;
  try {
    const saved = JSON.parse(sessionStorage.getItem(KEY) ?? "null");
    if (!saved) return;
    pad = {
      names: people.map((p, i) =>
        typeof saved.names?.[i] === "string" ? saved.names[i].slice(0, longestName) : p.name,
      ),
      pen: people[saved.pen] ? saved.pen : 0,
      calls: readCalls(saved.calls),
      bring: houseById(saved.bring)?.id ?? "",
    };
  } catch {
    // Storage can be blocked, for example inside a frame. The pens still work.
  }
}

export function setPad(change: Partial<Pad> | ((now: Pad) => Partial<Pad>)) {
  load();
  pad = { ...pad, ...(typeof change === "function" ? change(pad) : change) };
  try {
    sessionStorage.setItem(KEY, JSON.stringify({ ...pad, look: undefined }));
  } catch {}
  listeners.forEach((say) => say());
}

export const rename = (pen: number, name: string) =>
  setPad((p) => ({
    pen,
    names: p.names.map((n, i) => (i === pen ? name.slice(0, longestName) : n)),
  }));

export function usePad() {
  return useSyncExternalStore(
    (say) => {
      listeners.add(say);
      return () => listeners.delete(say);
    },
    () => {
      load();
      return pad;
    },
    () => fresh,
  );
}
