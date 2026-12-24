import Image from "next/image";
import { images, type ImageKey } from "@/config/images";
import { Later } from "@/components/motion/later";

export const tall = (photo: ImageKey) => (1000 * images[photo].height) / images[photo].width;

/**
 * A photo that fills its box, with a layer on top to write on. What's inside is placed on the photo
 * itself, so it stays put however the photo is cropped. Set the height with className or style.
 */
export function Pic({
  photo,
  focus = [0.5, 0.5],
  alt,
  sizes = "(width < 600px) 650px, (width < 901px) 900px, 100vw",
  first = false,
  later = false,
  inline = false,
  className = "",
  style,
  children,
  ...rest
}: {
  photo: ImageKey;
  /** What stays in view: across, then down, from 0 to 1. */
  focus?: readonly [number, number];
  alt?: string;
  sizes?: string;
  /** On screen when the page opens, so load it first. */
  first?: boolean;
  /** Wait with the writing until somebody scrolls here. */
  later?: boolean;
  /** Inside a button, where only spans are allowed. */
  inline?: boolean;
} & Omit<React.ComponentProps<"div">, "ref">) {
  const p = images[photo];
  const Box = (later ? Later : inline ? "span" : "div") as "div";
  const Scene = (inline ? "span" : "div") as "div";
  return (
    <Box
      className={`pic ${className}`}
      style={
        {
          "--a": p.width / p.height,
          "--x": focus[0],
          "--y": focus[1],
          ...style,
        } as React.CSSProperties
      }
      {...rest}
    >
      <Scene className="scene">
        <Image
          src={p.src}
          alt={alt ?? p.alt}
          width={p.width}
          height={p.height}
          sizes={sizes}
          preload={first}
          draggable={false}
        />
        {children}
      </Scene>
    </Box>
  );
}

/** Marker lines on a photo. */
export function Lines({
  photo,
  lines,
}: {
  photo: ImageKey;
  lines: { key: React.Key; d: string; color: string }[];
}) {
  return (
    <svg viewBox={`0 0 1000 ${tall(photo).toFixed(1)}`} aria-hidden="true">
      {lines.map((l) => (
        <path key={l.key} className="ink" pathLength={1} d={l.d} style={{ stroke: l.color }} />
      ))}
    </svg>
  );
}
