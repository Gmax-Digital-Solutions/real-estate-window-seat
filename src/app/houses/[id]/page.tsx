import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { site } from "@/config/site";
import { house as words } from "@/content/house";
import { houseById, houses } from "@/content/houses";
import { lightOf } from "@/lib/light";
import { money } from "@/lib/words";
import { Fill } from "@/components/demo/company";
import { SoFar } from "@/components/house/so-far";
import { Pens } from "@/components/pens/pens";
import { Room, Spots } from "@/components/pens/room";
import { HouseCard } from "@/components/ui/house-card";
import { Pic } from "@/components/ui/pic";

type Props = { params: Promise<{ id: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => houses.map(({ id }) => ({ id }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const h = houseById((await params).id);
  if (!h) return {};
  return {
    title: `${h.spot}, ${h.where}`,
    description: `${h.about} ${money(h.price)}. See who gets what before you’ve seen the kitchen.`,
  };
}

export default async function HousePage({ params }: Props) {
  const { id } = await params;
  const h = houseById(id);
  if (!h) notFound();
  const lights = await Promise.all(h.rooms.map((r) => lightOf(r.photo)));
  const at = houses.indexOf(h);
  const next = [1, 2].map((n) => houses[(at + n) % houses.length]);

  return (
    <>
      <section>
        <div className="in pt-[clamp(44px,5vw,90px)] pb-[clamp(30px,3.5vw,60px)]">
          <h1 className="big text-[clamp(46px,7vw,126px)]">{h.spot}</h1>
          <div className="mt-5.5 flex flex-wrap items-baseline justify-between gap-x-10 gap-y-2">
            <p className="lead">
              {h.where}
              {h.city === h.where ? ". " : ", "}
              {h.city !== h.where && (
                <>
                  <Fill text={h.city === site.contact.city ? "{city}" : h.city} />.{" "}
                </>
              )}
              {h.about}
            </p>
            <p className="mid">{money(h.price)}</p>
          </div>
        </div>
        <div className="bar">
          <Pens />
        </div>
        {h.rooms.map((r, i) => (
          <div key={r.id}>
            <Room room={r} light={lights[i]} first={i === 0} className="in-house" />
            <div className="in split items-start pt-6.5 pb-[clamp(56px,6vw,104px)]">
              <div>
                <h2 className="mid">{r.name}</h2>
                <p className="mt-2.5 max-w-[32em]">{r.say}</p>
              </div>
              <Spots room={r} />
            </div>
          </div>
        ))}
      </section>
      <SoFar house={h.id} />
      <section className="in pt-gap">
        <h2 className="big">{words.bad.title}</h2>
        <p className="lead mt-5 mb-9 max-w-[32em]">{words.bad.text}</p>
        <ul className="lines">
          {h.bad.map((b) => (
            <li key={b.title}>
              <h3 className="mid">{b.title}</h3>
              <p>{b.text}</p>
            </li>
          ))}
        </ul>
      </section>
      <section className="in pt-[clamp(64px,7vw,120px)] pb-gap">
        <h2 className="big mb-10">{words.papers}</h2>
        <dl className="papers">
          {h.papers.map(([what, value]) => (
            <div key={what}>
              <dt>{what}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </section>
      {h.front ? (
        <section className="who flip dark">
          <div className="cell">
            <Pic
              photo={h.front.photo}
              focus={h.front.focus}
              sizes="(width < 600px) 650px, (width < 901px) 900px, 60vw"
            />
          </div>
          <div>
            <h2 className="big">{words.front.title}</h2>
            <p className="lead mt-5.5">{words.front.text}</p>
            <p className="mt-6.5">
              <Link href="/houses" className="link lead">
                {words.others}
              </Link>
            </p>
          </div>
        </section>
      ) : (
        <section>
          <div className="in flex flex-wrap items-baseline justify-between gap-x-10 gap-y-2 pb-9">
            <h2 className="big">{words.next}</h2>
            <Link href="/houses" className="link lead">
              {words.others}
            </Link>
          </div>
          <div className="homes">
            {next.map((n) => (
              <HouseCard
                key={n.id}
                house={n}
                sizes="(width < 600px) 650px, (width < 901px) 900px, 64vw"
              />
            ))}
          </div>
        </section>
      )}
    </>
  );
}
