import "server-only";
import path from "node:path";
import sharp from "sharp";
import { images, type ImageKey } from "@/config/images";
import { luminance } from "./color";
import { across, down, type Light } from "./shade";

const made = new Map<ImageKey, Promise<Light>>();

async function make(image: ImageKey): Promise<Light> {
  const pixels = await sharp(path.join(process.cwd(), "public", images[image].src))
    .resize(across, down, { fit: "fill" })
    .toColourspace("srgb")
    .removeAlpha()
    .raw()
    .toBuffer();
  let light = "";
  for (let i = 0; i < pixels.length; i += 3) {
    const l = luminance([pixels[i], pixels[i + 1], pixels[i + 2]]);
    light += Math.round(l * 255)
      .toString(16)
      .padStart(2, "0");
  }
  return light;
}

/** Looks at the photo once, while the site is being built. */
export function lightOf(image: ImageKey) {
  let light = made.get(image);
  if (!light) made.set(image, (light = make(image)));
  return light;
}
