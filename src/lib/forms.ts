import { z } from "zod";
import { pens } from "@/config/palettes";
import { site } from "@/config/site";
import { houses, roomById } from "@/content/houses";
import { look } from "@/content/look";
import { longestName } from "@/content/pens";
import { selling } from "@/content/selling";
import { isAddress, isName, isPhone } from "./checks";
import { nextDays } from "./slots";

const { problems } = look;
const who = z.string().trim().max(longestName);

/** Checked again on the server, so nobody can skip the rules on the page. */
export const lookSchema = z.object({
  name: z.string().trim().max(60, "That name is too long.").refine(isName, problems.name),
  phone: z.string().trim().max(40).refine(isPhone, problems.phone),
  houses: z
    .array(z.enum(houses.map((h) => h.id)))
    .min(1, problems.houses)
    .max(site.visits.most),
  who: z.array(who).max(pens.length + 1),
  date: z.string().refine((v) => nextDays(new Date()).some((d) => d.date === v), problems.day),
  time: z.enum(site.visits.times),
  /** What they called in the house they're bringing a list for. */
  list: z
    .array(
      z
        .object({ name: who, room: z.string(), spot: z.number().int().min(-1) })
        .refine((c) => c.spot < (roomById(c.room)?.spots.length ?? -1)),
    )
    .max(80),
});
export type LookInput = z.input<typeof lookSchema>;

export const sellSchema = z.object({
  spot: z.string().trim().max(32),
  address: z.string().trim().max(120).refine(isAddress, selling.form.problems.address),
  phone: z.string().trim().max(40).refine(isPhone, selling.form.problems.phone),
});
export type SellInput = z.input<typeof sellSchema>;

export type Result<Field extends string> =
  { ok: true } | { ok: false; field?: Field; message: string };
export const lookFields = ["houses", "name", "phone"] as const;
export const sellFields = ["address", "phone"] as const;
