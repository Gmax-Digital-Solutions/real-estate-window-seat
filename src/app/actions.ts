"use server";

import { Resend } from "resend";
import type { ZodError } from "zod";
import { isDemo } from "@/config/env";
import { site } from "@/config/site";
import { houseById } from "@/content/houses";
import { spotName } from "@/lib/calls";
import {
  lookFields,
  lookSchema,
  sellFields,
  sellSchema,
  type LookInput,
  type Result,
  type SellInput,
} from "@/lib/forms";
import { clock, nextDays } from "@/lib/slots";
import { list } from "@/lib/words";

/** `website` is a field people never see. Only bots fill it in. */
type Trapped = { website?: string };

function wrong<F extends string>(error: ZodError, fields: readonly F[]): Result<F> {
  const { path, message } = error.issues[0];
  return { ok: false, field: fields.find((f) => f === path[0]), message };
}

async function email<F extends string>(subject: string, lines: string[]): Promise<Result<F>> {
  if (isDemo) return { ok: true };
  const callUs = `We couldn’t send that. Please call us on ${site.contact.phone}.`;
  const { RESEND_API_KEY, RESEND_FROM_EMAIL, LEADS_EMAIL } = process.env;
  if (!RESEND_API_KEY || !RESEND_FROM_EMAIL || !LEADS_EMAIL) {
    console.error("Email isn’t set up. See .env.example.");
    return { ok: false, message: callUs };
  }
  try {
    const { error } = await new Resend(RESEND_API_KEY).emails.send({
      from: RESEND_FROM_EMAIL,
      to: LEADS_EMAIL,
      subject,
      text: lines.join("\n"),
    });
    if (error) throw new Error(error.message);
    return { ok: true };
  } catch (error) {
    console.error("Email failed:", error instanceof Error ? error.message : "unknown");
    return { ok: false, message: callUs };
  }
}

export async function askToLook(
  input: LookInput & Trapped,
): Promise<Result<(typeof lookFields)[number]>> {
  if (input?.website) return { ok: true };
  const parsed = lookSchema.safeParse(input);
  if (!parsed.success) return wrong(parsed.error, lookFields);
  const v = parsed.data;
  const day = nextDays(new Date()).find((d) => d.date === v.date)!;
  const calls = v.list.map((c) => `  ${c.name || "Somebody"}: ${spotName(c)}`);
  return email(`Come and look: ${v.name}, ${day.long}, ${clock(v.time)}`, [
    `Name: ${v.name}`,
    `Phone: ${v.phone}`,
    `Asked for: ${day.long}, ${clock(v.time)}`,
    `Houses, in this order: ${v.houses.map((id) => `${houseById(id)!.spot} (${houseById(id)!.where})`).join("; ")}`,
    `Who’s coming: ${list(v.who.filter(Boolean)) || "didn’t say"}`,
    ...(calls.length ? ["", "They’re bringing a list of who called what:", ...calls] : []),
    "",
    "They’ve been told you’ll text them today or tomorrow to confirm. Check the calendar, then text.",
  ]);
}

export async function askToSell(
  input: SellInput & Trapped,
): Promise<Result<(typeof sellFields)[number]>> {
  if (input?.website) return { ok: true };
  const parsed = sellSchema.safeParse(input);
  if (!parsed.success) return wrong(parsed.error, sellFields);
  const v = parsed.data;
  return email(`Wants to sell: ${v.address}`, [
    `Address: ${v.address}`,
    `Phone: ${v.phone}`,
    `What they fought over: ${v.spot || "didn’t say"}`,
    "",
    "They’ve been told you’ll call before dinner.",
  ]);
}
