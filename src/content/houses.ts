import type { ImageKey } from "@/config/images";
import type { Pen } from "@/config/palettes";
import type { Loop } from "@/lib/ink";
import type { Shade } from "@/lib/shade";

/**
 * The houses. Home, Houses, every house's own page and the booking form are built from this list.
 *
 * Places on a photo are shares of it, from 0 to 1: `x` across and `y` down. A spot is the middle of the
 * thing (`x`, `y`), half its width and half its height (`w`, `h`), and where the names go (`at`: one
 * place for each person who calls it). Keep names off people's faces.
 */
export type Spot = {
  name: string;
  x: number;
  y: number;
  w: number;
  h: number;
  at: [number, number][];
  /** The shade of the loop is worked out from the photo. Set it here to overrule that. */
  ring?: Shade;
};
export type Room = {
  /** One word, no spaces. Used once on the whole site. */
  id: string;
  photo: ImageKey;
  /** What stays in view when the photo is cropped. */
  focus: [x: number, y: number];
  name: string;
  say: string;
  spots: Spot[];
};
export type House = {
  /** Its address on this site: /houses/top-bunk */
  id: string;
  /** The spot everybody wants. It's the headline. */
  spot: string;
  /** The same thing in the middle of a sentence. */
  short: string;
  where: string;
  city: string;
  price: number;
  facts: string;
  about: string;
  /** What it's good for. The ids are in src/content/finder.ts. */
  like: string[];
  photo: ImageKey;
  focus: [x: number, y: number];
  /** What's written on the photo: who by, around what, the words, where they start and how big. */
  mark: {
    pen: Pen;
    loop: Loop;
    words: string[];
    at: [number, number];
    size: number;
    turn: number;
    /** Shades are worked out from the photo. Set them here to overrule that. */
    ring?: Shade;
    shade?: Shade;
  };
  rooms: Room[];
  /** Two calls to start things off: who, which room (counted from 0) and which spot (from 0). */
  start: [pen: Pen, room: number, spot: number][];
  /** The bad parts. Say them first. */
  bad: { title: string; text: string }[];
  papers: [string, string][];
  /** The front of the house, if you must. */
  front?: { photo: ImageKey; focus: [x: number, y: number] };
};

const papers = (
  built: string,
  roof: string,
  air: string,
  lot: string,
  tax: string,
  hoa: string,
  flood = "X, so it’s not required",
): [string, string][] => [
  ["Built", built],
  ["Roof", roof],
  ["Air conditioning", air],
  ["Lot", lot],
  ["Property tax last year", tax],
  ["Homeowners association", hoa],
  ["Flood zone", flood],
  ["MLS number", "[MLS number]"],
];

export const houses: House[] = [
  {
    id: "top-bunk",
    spot: "The top bunk",
    short: "the top bunk",
    where: "College Park",
    city: "Orlando",
    price: 565000,
    facts: "4 beds, 2 baths and a jacaranda",
    about: "4 beds, 2 baths, 1,960 square feet and a jacaranda.",
    like: ["read", "hide"],
    photo: "bunk",
    focus: [0.82, 0.9],
    mark: {
      pen: "tall",
      loop: [0.735, 0.29, 0.215, 0.15, 5],
      words: ["TOP BUNK!"],
      at: [0.55, 0.85],
      size: 7.4,
      turn: -4,
    },
    rooms: [
      {
        id: "bunkroom",
        photo: "bunk",
        focus: [0.8, 0.5],
        name: "The bunk room",
        say: "The bunks are staying. We asked. There’s a window on the left that gets the morning, so the bottom one isn’t a bad deal either.",
        spots: [
          {
            name: "the top bunk",
            x: 0.735,
            y: 0.29,
            w: 0.215,
            h: 0.15,
            at: [
              [0.84, 0.11],
              [0.6, 0.11],
              [0.72, 0.47],
              [0.9, 0.54],
            ],
          },
          {
            name: "the bottom bunk",
            x: 0.71,
            y: 0.84,
            w: 0.22,
            h: 0.13,
            at: [
              [0.72, 0.84],
              [0.57, 0.9],
              [0.86, 0.9],
              [0.8, 0.77],
            ],
          },
          {
            name: "the red bucket",
            x: 0.11,
            y: 0.9,
            w: 0.075,
            h: 0.1,
            at: [
              [0.13, 0.72],
              [0.12, 0.64],
              [0.13, 0.56],
              [0.13, 0.48],
            ],
          },
        ],
      },
    ],
    start: [
      ["tall", 0, 0],
      ["dog", 0, 1],
    ],
    bad: [
      {
        title: "The jacaranda",
        text: "Two weeks of purple in spring, and then two weeks of sweeping it up.",
      },
      {
        title: "The driveway",
        text: "It fits one car and a half. You’ll want to know who has the half.",
      },
      {
        title: "The water heater",
        text: "It’s twelve years old. That’s about when they start thinking about it.",
      },
    ],
    papers: papers(
      "1948, added to in 2006",
      "2018, shingle",
      "2021",
      "0.19 acres",
      "$6,310",
      "None",
    ),
  },
  {
    id: "far-end-of-the-porch",
    spot: "The far end of the porch",
    short: "the porch",
    where: "Delaney Park",
    city: "Orlando",
    price: 735000,
    facts: "4 beds, 3 baths and a pool",
    about: "4 beds, 3 baths, 2,480 square feet and a pool.",
    like: ["read", "out"],
    photo: "porch",
    focus: [0.92, 0.6],
    mark: {
      pen: "me",
      loop: [0.785, 0.605, 0.115, 0.1, 4],
      words: ["far end’s mine"],
      ring: "white",
      shade: "white",
      at: [0.44, 0.83],
      size: 6.6,
      turn: -3,
    },
    rooms: [
      {
        id: "porch",
        photo: "porch",
        focus: [0.82, 0.62],
        name: "The porch",
        say: "It runs the whole front of the house. You can’t be seen from the street at the far end, which is why everybody wants it.",
        spots: [
          {
            name: "the swing at the far end",
            ring: "white",
            x: 0.785,
            y: 0.605,
            w: 0.115,
            h: 0.1,
            at: [
              [0.79, 0.83],
              [0.86, 0.93],
              [0.62, 0.93],
              [0.42, 0.93],
            ],
          },
          {
            name: "the wicker chair",
            x: 0.57,
            y: 0.72,
            w: 0.1,
            h: 0.19,
            at: [
              [0.42, 0.85],
              [0.36, 0.5],
              [0.42, 0.94],
              [0.36, 0.4],
            ],
          },
        ],
      },
      {
        id: "bigroom",
        photo: "living",
        focus: [0.62, 0.7],
        name: "The big room",
        say: "The window’s sixteen feet wide and it faces the yard, so you can watch somebody else cut the grass.",
        spots: [
          {
            name: "the blue chair",
            x: 0.33,
            y: 0.57,
            w: 0.1,
            h: 0.16,
            at: [
              [0.2, 0.75],
              [0.12, 0.55],
              [0.2, 0.84],
              [0.2, 0.93],
            ],
          },
          {
            name: "the couch, lengthwise",
            x: 0.66,
            y: 0.775,
            w: 0.31,
            h: 0.175,
            at: [
              [0.68, 0.86],
              [0.8, 0.78],
              [0.5, 0.92],
              [0.84, 0.93],
            ],
          },
          {
            name: "the window",
            x: 0.4,
            y: 0.38,
            w: 0.27,
            h: 0.15,
            at: [
              [0.4, 0.14],
              [0.7, 0.14],
              [0.2, 0.14],
              [0.4, 0.07],
            ],
          },
          {
            name: "the head of the table",
            x: 0.67,
            y: 0.49,
            w: 0.1,
            h: 0.09,
            at: [
              [0.84, 0.53],
              [0.9, 0.6],
              [0.9, 0.42],
              [0.62, 0.3],
            ],
          },
        ],
      },
      {
        id: "island",
        photo: "island",
        focus: [0.5, 1],
        name: "The kitchen",
        say: "Three stools. If there are four of you, somebody’s going to learn about standing.",
        spots: [
          {
            name: "the middle stool",
            x: 0.563,
            y: 0.905,
            w: 0.11,
            h: 0.085,
            at: [
              [0.55, 0.73],
              [0.725, 0.73],
              [0.42, 0.73],
              [0.56, 0.8],
            ],
          },
          {
            name: "the sink with the view",
            x: 0.635,
            y: 0.49,
            w: 0.085,
            h: 0.15,
            at: [
              [0.78, 0.37],
              [0.83, 0.27],
              [0.46, 0.27],
              [0.46, 0.36],
            ],
          },
          {
            name: "the coffee machine",
            x: 0.893,
            y: 0.56,
            w: 0.05,
            h: 0.075,
            at: [
              [0.88, 0.69],
              [0.88, 0.76],
              [0.75, 0.69],
              [0.75, 0.76],
            ],
          },
        ],
      },
      {
        id: "pool",
        photo: "pool",
        focus: [0.85, 0.7],
        name: "Out back",
        say: "The pool’s heated and the palms are older than the house. Yes, there’s a lake. Yes, there’s probably an alligator. He’s called Kevin.",
        spots: [
          {
            name: "the hot tub",
            x: 0.85,
            y: 0.61,
            w: 0.17,
            h: 0.08,
            at: [
              [0.86, 0.76],
              [0.9, 0.83],
              [0.9, 0.9],
              [0.66, 0.95],
            ],
          },
          {
            name: "the shallow end",
            x: 0.745,
            y: 0.83,
            w: 0.1,
            h: 0.07,
            at: [
              [0.76, 0.955],
              [0.55, 0.955],
              [0.35, 0.94],
              [0.14, 0.94],
            ],
          },
          {
            name: "the shade",
            x: 0.62,
            y: 0.5,
            w: 0.14,
            h: 0.1,
            at: [
              [0.42, 0.12],
              [0.2, 0.2],
              [0.42, 0.22],
              [0.2, 0.3],
            ],
          },
        ],
      },
    ],
    start: [
      ["me", 0, 0],
      ["dog", 1, 1],
    ],
    bad: [
      {
        title: "The laundry",
        text: "It’s in the garage. The garage is not air conditioned. In August you’ll do it before breakfast.",
      },
      {
        title: "The third bathroom",
        text: "There’s a sink, a toilet and a decision about which way to face.",
      },
      {
        title: "Five o’clock",
        text: "The street’s a shortcut to the interstate, so it’s busy for about forty minutes. Then it’s crickets.",
      },
    ],
    papers: papers("1926, redone 2019", "2021, metal", "2020", "0.24 acres", "$8,140", "None"),
    front: { photo: "house", focus: [0.4, 0.7] },
  },
  {
    id: "tub",
    spot: "The tub",
    short: "the tub",
    where: "Thornton Park",
    city: "Orlando",
    price: 489000,
    facts: "2 beds, 1 very good bath",
    about: "2 beds, 1 very good bath, 1,120 square feet and a front step.",
    like: ["soak", "hide"],
    photo: "tub",
    focus: [0.82, 0.6],
    mark: {
      pen: "small",
      loop: [0.6, 0.7, 0.32, 0.25, 8],
      words: ["nobody", "talk to", "me."],
      ring: "ink",
      at: [0.68, 0.05],
      size: 6.4,
      turn: -3,
    },
    rooms: [
      {
        id: "bathroom",
        photo: "tub",
        focus: [0.75, 0.6],
        name: "The bathroom",
        say: "It’s the biggest room in the house, and nobody’s ever complained. The tub’s cast iron, so it stays hot for as long as the book’s good.",
        spots: [
          {
            name: "the tub",
            ring: "ink",
            x: 0.6,
            y: 0.7,
            w: 0.32,
            h: 0.25,
            at: [
              [0.8, 0.12],
              [0.8, 0.21],
              [0.28, 0.32],
              [0.27, 0.42],
            ],
          },
          {
            name: "the window",
            x: 0.5,
            y: 0.14,
            w: 0.2,
            h: 0.19,
            at: [
              [0.5, 0.13],
              [0.5, 0.21],
              [0.83, 0.1],
              [0.83, 0.19],
            ],
          },
          {
            name: "the sink",
            x: 0.08,
            y: 0.23,
            w: 0.1,
            h: 0.14,
            at: [
              [0.1, 0.46],
              [0.1, 0.55],
              [0.1, 0.64],
              [0.1, 0.8],
            ],
          },
        ],
      },
    ],
    start: [
      ["small", 0, 0],
      ["tall", 0, 1],
    ],
    bad: [
      {
        title: "The other bathroom",
        text: "There isn’t one. If two of you work mornings, talk about it before you call us.",
      },
      {
        title: "The floors",
        text: "They’re a hundred years old and they tell everybody where you are.",
      },
      {
        title: "Parking",
        text: "On the street. It’s fine except when there’s something on at the lake.",
      },
    ],
    papers: papers("1924, tub included", "2016, shingle", "2019", "0.11 acres", "$5,420", "None"),
  },
  {
    id: "red-room",
    spot: "The red room",
    short: "the red room",
    where: "Winter Park",
    city: "Winter Park",
    price: 618000,
    facts: "3 beds, 2 baths and a lot of paint",
    about: "3 beds, 2 baths, 1,740 square feet and a lot of paint.",
    like: ["read", "hide"],
    photo: "red",
    focus: [0.86, 0.6],
    mark: {
      pen: "small",
      loop: [0.63, 0.665, 0.235, 0.125, 6],
      words: ["shh."],
      at: [0.39, 0.09],
      size: 13,
      turn: -4,
    },
    rooms: [
      {
        id: "redroom",
        photo: "red",
        focus: [0.75, 0.6],
        name: "The red room",
        say: "Everybody says they’d paint it. Then they sit down in there and go quiet, and nobody mentions paint again.",
        spots: [
          {
            name: "the bed under the window",
            x: 0.63,
            y: 0.665,
            w: 0.235,
            h: 0.125,
            at: [
              [0.66, 0.89],
              [0.84, 0.36],
              [0.88, 0.46],
              [0.45, 0.13],
            ],
          },
          {
            name: "the desk with the lamp",
            x: 0.2,
            y: 0.66,
            w: 0.19,
            h: 0.17,
            at: [
              [0.18, 0.88],
              [0.13, 0.21],
              [0.13, 0.13],
              [0.36, 0.13],
            ],
          },
          {
            name: "the red chair",
            x: 0.415,
            y: 0.82,
            w: 0.1,
            h: 0.18,
            at: [
              [0.62, 0.87],
              [0.2, 0.87],
              [0.64, 0.79],
              [0.2, 0.78],
            ],
          },
        ],
      },
    ],
    start: [
      ["small", 0, 0],
      ["me", 0, 1],
    ],
    bad: [
      {
        title: "The paint",
        text: "It’s all like this. The hall is orange. You’ll love it or you’ll need nine gallons of primer.",
      },
      {
        title: "The yard",
        text: "It’s mostly patio. If the dog needs room to run, look at the swing.",
      },
      {
        title: "The train",
        text: "You can hear it, twice in the evening. By the second week you’ll be setting your watch by it.",
      },
    ],
    papers: papers(
      "1961, painted 2022",
      "2014, shingle",
      "2017",
      "0.16 acres",
      "$7,050",
      "$40 a month",
    ),
  },
  {
    id: "swing",
    spot: "The swing",
    short: "the swing",
    where: "Audubon Park",
    city: "Orlando",
    price: 452000,
    facts: "3 beds, 2 baths",
    about: "3 beds, 2 baths, 1,380 square feet and a big flat yard.",
    like: ["out", "read"],
    photo: "swing",
    focus: [0.12, 0.12],
    mark: {
      pen: "me",
      loop: [0.315, 0.69, 0.135, 0.2, 4],
      words: ["mine till dinner"],
      at: [0.14, 0.032],
      size: 5.4,
      turn: -2,
    },
    rooms: [
      {
        id: "frontporch",
        photo: "swing",
        focus: [0.2, 0.6],
        name: "The front porch",
        say: "The swing holds two, or one who’s lying down. The mail gets here around three and you won’t have to get up for it.",
        spots: [
          {
            name: "the swing",
            x: 0.315,
            y: 0.69,
            w: 0.135,
            h: 0.2,
            at: [
              [0.33, 0.13],
              [0.56, 0.83],
              [0.11, 0.83],
              [0.56, 0.74],
            ],
          },
          {
            name: "the front door",
            x: 0.755,
            y: 0.6,
            w: 0.115,
            h: 0.33,
            at: [
              [0.76, 0.21],
              [0.56, 0.87],
              [0.56, 0.78],
              [0.56, 0.7],
            ],
          },
          {
            name: "the mailbox",
            x: 0.595,
            y: 0.48,
            w: 0.055,
            h: 0.075,
            at: [
              [0.59, 0.61],
              [0.58, 0.22],
              [0.57, 0.69],
              [0.58, 0.14],
            ],
          },
        ],
      },
    ],
    start: [
      ["me", 0, 0],
      ["dog", 0, 1],
    ],
    bad: [
      {
        title: "The kitchen",
        text: "It’s from 1988 and it knows it. It works, but it isn’t trying to impress anybody.",
      },
      {
        title: "The second bedroom",
        text: "You can have a double bed in there or a door that opens all the way.",
      },
      {
        title: "The neighbor’s rooster",
        text: "He’s legal. He’s early. His name is Gary.",
      },
    ],
    papers: papers("1952", "2020, shingle", "2022", "0.21 acres", "$4,890", "None"),
  },
  {
    id: "kitchen-table",
    spot: "The end of the kitchen table",
    short: "the kitchen table",
    where: "Ivanhoe Village",
    city: "Orlando",
    price: 549000,
    facts: "3 beds, 2 baths and a real stove",
    about: "3 beds, 2 baths, 1,610 square feet and a real stove.",
    like: ["eat"],
    photo: "bluekit",
    focus: [0.1, 0.6],
    mark: {
      pen: "tall",
      loop: [0.33, 0.6, 0.32, 0.15, 9],
      words: ["no touching!"],
      ring: "light",
      shade: "light",
      at: [0.26, 0.2],
      size: 6,
      turn: -5,
    },
    rooms: [
      {
        id: "bluekitchen",
        photo: "bluekit",
        focus: [0.35, 0.8],
        name: "The kitchen",
        say: "Homework at one end, onions at the other, and somebody leaning on the counter telling you about their day.",
        spots: [
          {
            name: "the end of the table",
            x: 0.33,
            y: 0.6,
            w: 0.32,
            h: 0.15,
            at: [
              [0.36, 0.28],
              [0.17, 0.82],
              [0.76, 0.86],
              [0.38, 0.72],
            ],
          },
          {
            name: "the stove",
            x: 0.6,
            y: 0.55,
            w: 0.1,
            h: 0.12,
            at: [
              [0.76, 0.8],
              [0.76, 0.89],
              [0.86, 0.72],
              [0.6, 0.33],
            ],
          },
          {
            name: "the big blue bowl",
            x: 0.275,
            y: 0.905,
            w: 0.08,
            h: 0.07,
            at: [
              [0.5, 0.79],
              [0.12, 0.89],
              [0.12, 0.8],
              [0.74, 0.9],
            ],
          },
        ],
      },
    ],
    start: [
      ["tall", 0, 0],
      ["small", 0, 1],
    ],
    bad: [
      {
        title: "The dishwasher",
        text: "It’s you. There’s a space for one, but nobody’s ever put one in it.",
      },
      {
        title: "The stairs",
        text: "They’re steep, and the third one from the top is an inch taller than the rest. You’ll learn it.",
      },
      {
        title: "Saturday mornings",
        text: "There’s a market two streets over. It’s lovely, and it parks in front of your house.",
      },
    ],
    papers: papers("1937, kitchen 2015", "2017, metal", "2018", "0.14 acres", "$6,180", "None"),
  },
  {
    id: "fort",
    spot: "The fort",
    short: "the fort",
    where: "Lake Como",
    city: "Orlando",
    price: 428000,
    facts: "3 beds, 1 bath, 1 drawbridge",
    about: "3 beds, 1 bath, 1,240 square feet and 1 drawbridge.",
    like: ["out", "hide"],
    photo: "fort",
    focus: [0.84, 0.7],
    mark: {
      pen: "tall",
      loop: [0.655, 0.655, 0.165, 0.22, 3],
      words: ["no grown-ups"],
      at: [0.42, 0.885],
      size: 6.6,
      turn: -3,
    },
    rooms: [
      {
        id: "fort",
        photo: "fort",
        focus: [0.75, 0.6],
        name: "The fort",
        say: "Built by a grandfather, out of pallets, with real bolts. It stays with the house, and so do the flags and the password.",
        spots: [
          {
            name: "the lookout",
            x: 0.655,
            y: 0.655,
            w: 0.165,
            h: 0.22,
            at: [
              [0.62, 0.9],
              [0.87, 0.89],
              [0.87, 0.8],
              [0.4, 0.9],
            ],
          },
          {
            name: "the biggest flag",
            x: 0.875,
            y: 0.29,
            w: 0.085,
            h: 0.27,
            at: [
              [0.62, 0.12],
              [0.6, 0.21],
              [0.38, 0.13],
              [0.88, 0.62],
            ],
          },
        ],
      },
    ],
    start: [
      ["tall", 0, 0],
      ["small", 0, 1],
    ],
    bad: [
      {
        title: "The one bath",
        text: "One. For everybody. The fort doesn’t have one either.",
      },
      {
        title: "The carport",
        text: "It leans a little. It’s leaned that way since 1994, and it’s been through the same storms as everything else.",
      },
      {
        title: "The password",
        text: "The boys won’t tell us. It may come up at closing.",
      },
    ],
    papers: papers("1955", "2013, shingle", "2016", "0.23 acres", "$4,460", "None"),
  },
  {
    id: "orange-chair",
    spot: "The good orange chair",
    short: "the orange chair",
    where: "Winter Park",
    city: "Winter Park",
    price: 695000,
    facts: "3 beds, 2 baths and a fireplace, for January",
    about: "3 beds, 2 baths, 1,890 square feet and a fireplace, for January.",
    like: ["read", "eat"],
    photo: "fireroom",
    focus: [0.86, 1],
    mark: {
      pen: "tall",
      loop: [0.738, 0.69, 0.1, 0.19, 4],
      words: ["the good one"],
      ring: "ink",
      at: [0.63, 0.905],
      size: 5.2,
      turn: -4,
    },
    rooms: [
      {
        id: "fireroom",
        photo: "fireroom",
        focus: [0.8, 1],
        name: "The room with the fire",
        say: "There are two orange chairs. They look the same. They are not the same, and everybody who sits down knows it.",
        spots: [
          {
            name: "the good orange chair",
            ring: "ink",
            x: 0.738,
            y: 0.69,
            w: 0.1,
            h: 0.19,
            at: [
              [0.74, 0.943],
              [0.89, 0.85],
              [0.89, 0.77],
              [0.52, 0.94],
            ],
          },
          {
            name: "the other orange chair",
            ring: "ink",
            x: 0.474,
            y: 0.625,
            w: 0.066,
            h: 0.14,
            at: [
              [0.435, 0.45],
              [0.47, 0.83],
              [0.435, 0.375],
              [0.47, 0.91],
            ],
          },
          {
            name: "the couch",
            x: 0.165,
            y: 0.8,
            w: 0.15,
            h: 0.16,
            at: [
              [0.19, 0.82],
              [0.21, 0.91],
              [0.12, 0.74],
              [0.36, 0.96],
            ],
          },
          {
            name: "the fire",
            x: 0.625,
            y: 0.625,
            w: 0.072,
            h: 0.13,
            at: [
              [0.6, 0.81],
              [0.56, 0.88],
              [0.62, 0.95],
              [0.41, 0.955],
            ],
          },
          {
            name: "the stove",
            x: 0.245,
            y: 0.5,
            w: 0.085,
            h: 0.15,
            at: [
              [0.22, 0.31],
              [0.22, 0.235],
              [0.22, 0.165],
              [0.42, 0.31],
            ],
          },
          {
            name: "the big window",
            x: 0.885,
            y: 0.4,
            w: 0.105,
            h: 0.24,
            at: [
              [0.885, 0.3],
              [0.7, 0.2],
              [0.885, 0.38],
              [0.885, 0.47],
            ],
          },
        ],
      },
    ],
    start: [
      ["dog", 0, 2],
      ["tall", 0, 0],
    ],
    bad: [
      {
        title: "The chairs",
        text: "They’re not included. We’re sorry. We asked twice.",
      },
      {
        title: "The big window",
        text: "It faces west. From four in the afternoon you’ll want a hat or a curtain.",
      },
      {
        title: "The third bedroom",
        text: "It’s through the second bedroom, so pick who goes in there carefully.",
      },
    ],
    papers: papers("1958, opened up in 2020", "2020, metal", "2020", "0.2 acres", "$7,910", "None"),
  },
];

export const houseById = (id: string) => houses.find((h) => h.id === id);
export const rooms = houses.flatMap((h) => h.rooms.map((r) => ({ ...r, house: h.id })));
export const roomById = (id: string) => rooms.find((r) => r.id === id);

/** The room on the home page. It belongs to the good orange chair, so calls made there are kept. */
export const tryRoom = "fireroom";
