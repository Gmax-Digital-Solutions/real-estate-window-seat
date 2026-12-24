import Link from "next/link";
import { home } from "@/content/home";
import { houseById, roomById, tryRoom } from "@/content/houses";
import { lightOf } from "@/lib/light";
import { Seat } from "@/components/home/seat";
import { TryIt } from "@/components/home/try-it";
import { BookButton } from "@/components/ui/book-button";
import { HouseCard } from "@/components/ui/house-card";
import { Scene } from "@/components/ui/scene";
import { Ticks } from "@/components/ui/tick";

const { call, spots, dog, sell, end } = home;
const [wide, left, right] = spots.show.map((id) => houseById(id)!);

export default async function Home() {
  const room = roomById(tryRoom)!;
  return (
    <>
      <Seat />
      <section>
        <div className="in split pt-gap">
          <h2 className="big">{call.title}</h2>
          <p className="lead">{call.text}</p>
        </div>
        <TryIt room={room} light={await lightOf(room.photo)} />
      </section>
      <section>
        <div className="in split pb-[clamp(36px,4vw,70px)]">
          <h2 className="big">{spots.title}</h2>
          <p className="lead">{spots.text}</p>
        </div>
        <div className="[--h:clamp(420px,56vw,1080px)]">
          {/* A wide crop, so the words move over to the left. */}
          <HouseCard
            house={wide}
            focus={[0.5, 0.28]}
            mark={
              wide.id === "top-bunk" ? { at: undefined, place: "bunk", shade: "ink" } : undefined
            }
          />
        </div>
        <div className="pair [--h:clamp(400px,46vw,880px)]">
          <HouseCard house={left} focus={[0.72, 0.6]} mark={{ least: 36 }} />
          <HouseCard house={right} focus={[0.16, 0.3]} mark={{ least: 34 }} />
        </div>
        <div className="in pb-[clamp(80px,9vw,160px)]">
          <Link href="/houses" className="link lead">
            {spots.all}
          </Link>
        </div>
      </section>
      <section className="dogs">
        <div>
          <h2 className="big">{dog.title}</h2>
          <p className="lead mt-5.5">{dog.text}</p>
          <Ticks list={dog.list} pen="dog" />
        </div>
        <div className="cell min-h-[clamp(380px,52vw,1000px)]">
          <Scene
            photo="dogchair"
            focus={[0.42, 0.5]}
            later
            sizes="(width < 600px) 650px, (width < 901px) 900px, 60vw"
            marks={[
              {
                pen: "dog",
                words: [dog.word],
                at: [0.45, 0.79],
                size: 10,
                least: 54,
                turn: -4,
                from: 0.3,
              },
            ]}
          />
        </div>
      </section>
      <section className="sell">
        <div className="cell min-h-[clamp(330px,48vw,920px)]">
          <Scene
            photo="lego"
            focus={[0.45, 0.8]}
            later
            sizes="(width < 600px) 650px, (width < 901px) 900px, 60vw"
            marks={[{ pen: "me", loop: [0.66, 0.8, 0.3, 0.16, 7], shade: "white" }]}
          />
        </div>
        <div>
          <h2 className="big">{sell.title}</h2>
          <p className="lead mt-5.5">{sell.text}</p>
          <p className="mt-6.5">
            <Link href="/selling" className="link lead">
              {sell.link}
            </Link>
          </p>
        </div>
      </section>
      <section>
        <Scene
          photo="tree"
          focus={[0.5, 1]}
          later
          className="h-[clamp(420px,56vw,1080px)]"
          marks={[{ pen: "me", words: end.lawn, place: "lawn", from: 0.2, shade: "white" }]}
        />
        <div className="in end">
          <h2 className="big">{end.title}</h2>
          <div>
            <p className="lead">{end.text}</p>
            <p className="mt-7">
              <BookButton />
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
