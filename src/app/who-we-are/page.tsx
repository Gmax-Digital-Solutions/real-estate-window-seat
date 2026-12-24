import type { Metadata } from "next";
import { who } from "@/content/who";
import { BookButton } from "@/components/ui/book-button";
import { Pic } from "@/components/ui/pic";
import { Scene, type Mark } from "@/components/ui/scene";

export const metadata: Metadata = {
  title: "Who we are",
  description: "Three of us and a dog. We’ve each got a spot, and nobody else is allowed in it.",
};

const { walter, ines, theo, biscuit, how } = who;
const half = "(width < 600px) 650px, (width < 901px) 900px, 64vw";

/** Everybody's spot, circled on their own photo. Change these with the photos in images.ts. */
const marks: Record<"walter" | "ines" | "theo" | "biscuit", Mark[]> = {
  walter: [
    { pen: "me", loop: [0.74, 0.43, 0.125, 0.36, 6] },
    { pen: "me", words: walter.words, at: [0.45, 0.08], size: 7.6, turn: -4, from: 0.9 },
  ],
  ines: [
    {
      pen: "small",
      loop: [0.34, 0.62, 0.2, 0.4, 3],
      words: ines.words,
      at: [0.53, 0.53],
      size: 7.2,
      turn: -4,
      shade: "white",
    },
  ],
  theo: [
    {
      pen: "tall",
      loop: [0.63, 0.73, 0.29, 0.26, 7],
      words: theo.words,
      at: [0.25, 0.1],
      size: 6.4,
      turn: -5,
      shade: "light",
    },
  ],
  biscuit: [
    { pen: "dog", loop: [0.47, 0.69, 0.29, 0.29, 5], shade: "light" },
    { pen: "dog", words: biscuit.words, at: [0.33, 0.125], size: 11.5, turn: -3, from: 0.7 },
  ],
};

function Person({ name, job, text, calls }: typeof walter) {
  return (
    <div>
      <h2 className="big">{name}</h2>
      <p className="mt-2.5 font-semibold">{job}</p>
      <p className="lead mt-5">{text}</p>
      <p className="mt-4.5">{calls}</p>
    </div>
  );
}

export default function Who() {
  return (
    <>
      <section className="in pt-[clamp(56px,6vw,110px)] pb-[clamp(44px,5vw,90px)]">
        <h1 className="big text-[clamp(48px,7.4vw,132px)]">{who.title}</h1>
        <p className="lead mt-6 max-w-[32em]">{who.text}</p>
      </section>
      <section className="who bg-glass">
        <div className="cell">
          <Scene photo="walter" focus={[0.2, 0.5]} first sizes={half} marks={marks.walter} />
        </div>
        <Person {...walter} />
      </section>
      <section className="who flip">
        <div className="cell">
          <Scene photo="ines" later sizes={half} marks={marks.ines} />
        </div>
        <Person {...ines} />
      </section>
      <section className="who dark">
        <div className="cell">
          <Scene photo="theo" focus={[0.75, 0.4]} later sizes={half} marks={marks.theo} />
        </div>
        <Person {...theo} />
      </section>
      <section>
        <Scene
          photo="sofadog"
          focus={[0.38, 0.6]}
          later
          className="h-[max(420px,58vw)]"
          marks={marks.biscuit}
        />
        <div className="in split items-start pt-7.5 pb-gap">
          <h2 className="big">{biscuit.name}</h2>
          <div>
            <p className="lead">{biscuit.text}</p>
            <p className="mt-4.5">{biscuit.calls}</p>
          </div>
        </div>
      </section>
      <section className="in pb-gap">
        <h2 className="big mb-9">{how.title}</h2>
        <ul className="lines">
          {how.list.map((h) => (
            <li key={h.title}>
              <h3 className="mid">{h.title}</h3>
              <p>{h.text}</p>
            </li>
          ))}
        </ul>
      </section>
      <section className="sell bg-chair">
        <div className="cell min-h-[clamp(330px,48vw,920px)]">
          <Pic photo="arrive" focus={[0.75, 0.6]} sizes={half} />
        </div>
        <div>
          <h2 className="big">{who.end}</h2>
          <p className="mt-7">
            <BookButton />
          </p>
        </div>
      </section>
    </>
  );
}
