import { look } from "@/content/look";
import { capital, inside, inWords, list, wrap } from "./words";

/** The plan, short enough to write in the sky. */
export function note(when: string, houses: string[], who: string[]) {
  const { sky } = look;
  const places = !houses.length
    ? sky.nowhere
    : houses.length > 2
      ? `${houses[0]} ${sky.more.replace("{count}", inWords(houses.length - 1))}.`
      : `${list(houses)}.`;
  const people = !who.length
    ? sky.nobody
    : who.length > 3
      ? sky.all.replace("{count}", inWords(who.length))
      : `${list(who.map((n, i) => (i ? inside(n) : n)))}.`;
  return [`${when}.`, places, people].map(capital);
}

/** Where the lines break when somebody writes it by hand. */
export const noteLines = (parts: string[]) => parts.flatMap((p) => wrap(p, 18));
