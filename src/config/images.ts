/**
 * Every photo on the site. To swap one, put the new file in public/images and change `src`, `width`
 * and `height`, then update `alt` to describe what is in it. Credits are in CREDITS.md.
 */
export type SitePhoto = { src: string; alt: string; width: number; height: number };

export const images = {
  /** The first thing people see. It needs plain glass or wall on the right, where the headline is written. */
  seat: {
    src: "/images/seat.jpg",
    alt: "A woman reading at one end of a big window seat, with a dog lying across the other end",
    width: 2400,
    height: 1350,
  },
  /** The same seat, once the dog has moved. */
  seat2: {
    src: "/images/seat2.jpg",
    alt: "A woman and a dog sharing a big window seat",
    width: 2400,
    height: 1350,
  },
  fireroom: {
    src: "/images/fireroom.jpg",
    alt: "A white room with a gray couch, two orange chairs by a fire, a tall window, and a kitchen at the back",
    width: 2400,
    height: 1598,
  },
  bunk: {
    src: "/images/bunk.jpg",
    alt: "A girl with her arms out in front of a white bunk bed",
    width: 2000,
    height: 1333,
  },
  tub: {
    src: "/images/tub.jpg",
    alt: "A green claw-foot tub under a window in a yellow wooden bathroom",
    width: 2000,
    height: 1333,
  },
  swing: {
    src: "/images/swing.jpg",
    alt: "A white porch swing on a mint green house with pink shutters",
    width: 2000,
    height: 1333,
  },
  porch: {
    src: "/images/porch.jpg",
    alt: "A blue porch with a black front door, a white wicker chair, and a swing at the far end",
    width: 2000,
    height: 1333,
  },
  red: {
    src: "/images/red.jpg",
    alt: "A red and orange room with a bed built in under the window",
    width: 2000,
    height: 1331,
  },
  bluekit: {
    src: "/images/bluekit.jpg",
    alt: "A blue kitchen with a wooden table covered in vegetables",
    width: 2000,
    height: 1500,
  },
  fort: {
    src: "/images/fort.jpg",
    alt: "Two boys looking out of a wooden fort with paper flags",
    width: 2000,
    height: 1329,
  },
  living: {
    src: "/images/living.jpg",
    alt: "A long living room with a leather couch, a blue armchair and a wide window onto a green yard",
    width: 2000,
    height: 1333,
  },
  island: {
    src: "/images/island.jpg",
    alt: "A white kitchen with a long island, three leather stools and a window over the sink",
    width: 2000,
    height: 1333,
  },
  pool: {
    src: "/images/pool.jpg",
    alt: "A pool with a raised hot tub, palm trees and a lake behind it",
    width: 2000,
    height: 1500,
  },
  house: {
    src: "/images/house.jpg",
    alt: "A gray house with a long porch, a stone chimney and palm trees behind it",
    width: 2000,
    height: 1333,
  },
  dogchair: {
    src: "/images/dogchair.jpg",
    alt: "A gray and brown dog lying across a yellow armchair, looking up",
    width: 2000,
    height: 1333,
  },
  lego: {
    src: "/images/lego.jpg",
    alt: "A man juggling on a chair while two boys cover the floor in toys",
    width: 2000,
    height: 1333,
  },
  tree: {
    src: "/images/tree.jpg",
    alt: "A boy in an orange shirt jumping over a sprinkler under a big tree",
    width: 2000,
    height: 1334,
  },
  floor: {
    src: "/images/floor.jpg",
    alt: "A woman lying on a sunny wooden floor in a big living room with blue curtains",
    width: 2200,
    height: 1467,
  },
  walter: {
    src: "/images/walter.jpg",
    alt: "Walter in a gray hat and plaid shirt, laughing, with a mug in his hand and a yellow lamp beside him",
    width: 2000,
    height: 1333,
  },
  ines: {
    src: "/images/ines.jpg",
    alt: "Ines in sunglasses, sitting on a wide flight of red steps",
    width: 2000,
    height: 1345,
  },
  theo: {
    src: "/images/theo.jpg",
    alt: "Theo sitting sideways in a yellow armchair in front of a blue wall",
    width: 2000,
    height: 1500,
  },
  sofadog: {
    src: "/images/sofadog.jpg",
    alt: "Biscuit, a small scruffy dog in a blue bandana, lying across a green velvet couch",
    width: 2000,
    height: 1335,
  },
  arrive: {
    src: "/images/arrive.jpg",
    alt: "A couple opening their front door to a smiling woman on a bright morning",
    width: 2000,
    height: 1400,
  },
  /** The booking page writes in this sky. The panel's own color is in src/app/marker.css (.up). */
  sky: {
    src: "/images/sky.jpg",
    alt: "A pale green two-story house with a balcony and a palm tree, under a big blue sky",
    width: 2200,
    height: 1760,
  },
  sink: {
    src: "/images/sink.jpg",
    alt: "An older man and two children making lunch at a kitchen counter",
    width: 2000,
    height: 1334,
  },
  feet: {
    src: "/images/feet.jpg",
    alt: "Two feet in socks and shoes sticking out of the end of a bathtub in a pink bathroom",
    width: 2200,
    height: 1468,
  },
} satisfies Record<string, SitePhoto>;

export type ImageKey = keyof typeof images;
