import type { Metadata } from "next";
import { isDemo } from "@/config/env";
import { selling } from "@/content/selling";
import { Compare } from "@/components/selling/compare";
import { SellForm } from "@/components/selling/sell-form";
import { Pic } from "@/components/ui/pic";
import { Scene, type Mark } from "@/components/ui/scene";

export const metadata: Metadata = {
  title: "Selling",
  description:
    "You’ve lived there long enough to stop noticing. We’ll find the spot everybody fought over and put it first.",
};

const { hero, compare, pens, costs } = selling;

export default function Selling() {
  return (
    <>
      <section className="dark">
        <h1 className="sr-only">{hero.title.join(" ")}</h1>
        <Scene
          photo="floor"
          focus={[0.35, 1]}
          first
          className="h-[max(480px,54vw)]"
          marks={[{ pen: "me", words: hero.title, place: "ground", from: 0.3, shade: "white" }]}
        />
        <div className="band in">
          <p className="lead">{hero.text}</p>
          <p>
            <a className="btn" href="#sell">
              {hero.button}
            </a>
          </p>
        </div>
      </section>
      <section>
        <div className="in split pt-gap pb-[clamp(36px,4vw,70px)]">
          <h2 className="big">{compare.title}</h2>
          <p className="lead">{compare.text}</p>
        </div>
        <Compare
          usual={<Pic photo="house" focus={[0.4, 0.7]} />}
          ours={
            <Scene
              photo="porch"
              focus={[0.85, 0.6]}
              marks={[
                {
                  pen: "me",
                  loop: [0.785, 0.605, 0.115, 0.1, 4],
                  words: [compare.words],
                  shade: "white",
                  at: [0.51, 0.84],
                  size: 5.6,
                  turn: -3,
                },
              ]}
            />
          }
        />
      </section>
      <section>
        <div className="in pt-gap">
          <h2 className="big">{pens.title}</h2>
          <p className="lead mt-5 max-w-[33em]">{pens.text}</p>
        </div>
        <Scene
          photo="fireroom"
          focus={[0.93, 1]}
          later
          className="mt-[clamp(32px,4vw,64px)] h-[max(430px,62vw)]"
          marks={pens.people.map(([name, pen, loop, at], i): Mark => ({
            pen,
            loop,
            words: [name],
            at,
            size: pen === "dog" ? 2.7 : 3.3,
            turn: ((i * 29) % 11) - 6,
            from: 0.6,
            shade: pen === "dog" ? "light" : "ink",
          }))}
        />
        <div className="in split pt-7.5 pb-gap">
          <h3 className="mid">{pens.after}</h3>
          <p className="lead">{pens.afterText}</p>
        </div>
      </section>
      <section className="in bg-chair py-[clamp(64px,7vw,120px)]">
        <h2 className="big">{costs.title}</h2>
        <div className="duo mt-10">
          {costs.list.map((c) => (
            <div key={c.title}>
              <h3 className="mid">{c.title}</h3>
              <p className="mt-3">{c.text}</p>
            </div>
          ))}
        </div>
      </section>
      <section id="sell" className="in pt-gap pb-[clamp(80px,9vw,160px)]">
        <SellForm isDemo={isDemo} />
      </section>
    </>
  );
}
