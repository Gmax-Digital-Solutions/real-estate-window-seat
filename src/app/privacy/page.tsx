import type { Metadata } from "next";
import { privacy } from "@/content/privacy";
import { Fill } from "@/components/demo/company";
import { Scene } from "@/components/ui/scene";

export const metadata: Metadata = {
  title: "Privacy",
  description: "What we keep about you, why, and how to make us stop.",
};

export default function Privacy() {
  return (
    <>
      <h1 className="sr-only">{privacy.title.join(" ")}</h1>
      <Scene
        photo="feet"
        focus={[0.48, 0.12]}
        first
        className="h-[max(420px,48vw)]"
        marks={[{ pen: "me", words: privacy.title, place: "pink", from: 0.3, shade: "ink" }]}
      />
      <section className="in pt-[clamp(44px,5vw,90px)] pb-gap">
        <div className="max-w-[40em]">
          <p className="lead">{privacy.intro}</p>
          {privacy.parts.map((p) => (
            <div key={p.title}>
              <h2 className="mid mt-11 mb-2.5">{p.title}</h2>
              <p>
                <Fill text={p.text} />
              </p>
            </div>
          ))}
          {privacy.sample && <p className="mt-11 text-fine">{privacy.sample}</p>}
        </div>
      </section>
    </>
  );
}
