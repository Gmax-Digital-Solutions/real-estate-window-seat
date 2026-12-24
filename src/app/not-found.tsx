import Link from "next/link";
import { Scene } from "@/components/ui/scene";

export default function NotFound() {
  return (
    <section className="dogs min-h-[80vh]">
      <div>
        <h1 className="big">There’s nothing here to call.</h1>
        <p className="lead mt-5.5">
          The link may be old, or a letter off. The dog’s still got his chair.
        </p>
        <p className="mt-7">
          <Link href="/houses" className="btn btn-big">
            See the houses
          </Link>
        </p>
      </div>
      <div className="cell min-h-[clamp(380px,52vw,1000px)]">
        <Scene
          photo="dogchair"
          focus={[0.42, 0.5]}
          first
          marks={[{ pen: "dog", words: ["mine"], at: [0.45, 0.79], size: 10, least: 54, turn: -4 }]}
        />
      </div>
    </section>
  );
}
