import Link from "next/link";
import type { House } from "@/content/houses";
import { money } from "@/lib/words";
import { Scene, type Mark } from "./scene";

/** One house: its spot, written on. `mark` can move the writing for a different crop. */
export function HouseCard({
  house,
  mark,
  focus = house.focus,
  sizes,
}: {
  house: House;
  mark?: Partial<Mark>;
  focus?: House["focus"];
  sizes?: string;
}) {
  return (
    <Link href={`/houses/${house.id}`} className="home">
      <Scene
        photo={house.photo}
        focus={focus}
        later
        sizes={sizes}
        marks={[{ ...house.mark, ...mark }]}
      />
      <div className="in fact">
        <h3 className="mid">
          {house.spot}, {house.where}
        </h3>
        <p className="mid">{money(house.price)}</p>
        <p>{house.facts}</p>
      </div>
    </Link>
  );
}
