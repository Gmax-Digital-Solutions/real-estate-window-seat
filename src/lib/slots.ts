import { site } from "@/config/site";

/** A day you do showings, written 2026-12-29. */
export type Day = { date: string; weekday: string; short: string; long: string };

const at = (date: string) => new Date(`${date}T12:00:00Z`);
const say = (date: string, options: Intl.DateTimeFormatOptions) =>
  at(date).toLocaleDateString("en-US", { ...options, timeZone: "UTC" });
/** Today's date at the brokerage, whatever the visitor's own clock says. */
const today = (now: Date) => now.toLocaleDateString("en-CA", { timeZone: site.contact.timeZone });

/** The next few days with showings, after the notice you need. */
export function nextDays(now: Date, count = 6): Day[] {
  const { days: open, notice, closed } = site.visits;
  const days: Day[] = [];
  const d = at(today(now));
  d.setUTCDate(d.getUTCDate() + notice - 1);
  for (let tries = 0; days.length < count && tries < 60; tries++) {
    d.setUTCDate(d.getUTCDate() + 1);
    const date = d.toISOString().slice(0, 10);
    if (!open.includes(d.getUTCDay())) continue;
    if (closed.includes(`${d.getUTCMonth() + 1}-${d.getUTCDate()}`)) continue;
    days.push({
      date,
      weekday: say(date, { weekday: "long" }),
      short: `${say(date, { weekday: "short" })} ${d.getUTCDate()}`,
      long: say(date, { weekday: "long", month: "long", day: "numeric" }),
    });
  }
  return days;
}

/** "16:00" is "4 pm" and "12:00" is "noon". The space can't break. */
export function clock(time: string) {
  const [h, m] = time.split(":").map(Number);
  if (h === 12 && !m) return "noon";
  const minutes = m ? `:${String(m).padStart(2, "0")}` : "";
  return `${((h + 11) % 12) + 1}${minutes}\u00a0${h < 12 ? "am" : "pm"}`;
}
