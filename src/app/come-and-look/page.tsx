import type { Metadata } from "next";
import { isDemo } from "@/config/env";
import { phoneHref, site } from "@/config/site";
import { houses } from "@/content/houses";
import { look } from "@/content/look";
import { colorOf } from "@/lib/shade";
import { Booking } from "@/components/look/booking";
import { Pic } from "@/components/ui/pic";
import { shadesFor } from "@/components/ui/scene";

export const metadata: Metadata = {
  title: "Come and look",
  description:
    "An hour in each house. It’s free, there’s nothing to sign, and everybody’s allowed to come.",
};

export default async function Look() {
  const minis = await Promise.all(
    houses.map(async (h) => {
      const [m] = await shadesFor(h.photo, [h.mark]);
      return {
        id: h.id,
        spot: h.spot,
        short: h.short,
        photo: h.photo,
        focus: h.focus,
        line: { d: m.d!, color: colorOf(m.pen, m.line) },
      };
    }),
  );
  return (
    <>
      <Booking houses={minis} isDemo={isDemo} />
      <section className="who bg-chair">
        <div className="cell min-h-[max(380px,44vw)]">
          <Pic
            photo="sink"
            focus={[0.85, 0.5]}
            sizes="(width < 600px) 650px, (width < 901px) 900px, 64vw"
          />
        </div>
        <div>
          <h2 className="big">{look.call.title}</h2>
          <p className="lead mt-4.5">{look.call.text}</p>
          <p className="mt-6">
            <a className="link mid" href={phoneHref}>
              {site.contact.phone}
            </a>
          </p>
        </div>
      </section>
    </>
  );
}
