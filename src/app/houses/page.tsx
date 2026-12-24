import type { Metadata } from "next";
import { finder } from "@/content/finder";
import { houses } from "@/content/houses";
import { Finder } from "@/components/house/finder";
import { BookButton } from "@/components/ui/book-button";
import { HouseCard } from "@/components/ui/house-card";
import { Scene } from "@/components/ui/scene";

export const metadata: Metadata = {
  title: "Houses",
  description: "Pick the spot first. A tub, a swing, a fort, or a good orange chair by the fire.",
};

const { sold } = finder;

export default function Houses() {
  return (
    <>
      <Finder
        houses={houses.map((h) => ({
          id: h.id,
          like: h.like,
          price: h.price,
          card: <HouseCard house={h} sizes="(width < 600px) 650px, (width < 901px) 900px, 64vw" />,
        }))}
      />
      <section className="dark mt-[clamp(20px,4vw,70px)]">
        <h2 className="sr-only">{sold.title.join(" ")}</h2>
        <Scene
          photo="seat2"
          focus={[0.5, 0.92]}
          later
          className="h-[clamp(420px,56vw,1080px)]"
          marks={[{ pen: "me", words: sold.title, place: "sold", from: 0.2, shade: "ink" }]}
        />
        <div className="in end">
          <p className="lead">{sold.text}</p>
          <p>
            <BookButton />
          </p>
        </div>
      </section>
    </>
  );
}
