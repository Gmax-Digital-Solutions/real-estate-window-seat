import type { Pen } from "@/config/palettes";
import type { Loop } from "@/lib/ink";

/** The wording of the Selling page. */
export const selling = {
  hero: {
    title: ["Somebody’s going to", "love this floor."],
    text: "You’ve lived there long enough to stop noticing. We haven’t. We’ll find the spot everybody fought over and put it first.",
    button: "Sell yours",
  },
  compare: {
    title: "Which one would you click?",
    text: "Same house. On one side, the photo everybody else puts first. On the other, ours. Drag the line.",
    label: "Drag between the usual first photo and ours",
    /** What it says when mostly the usual photo, a bit of both, or mostly ours is showing. */
    usual: "It’s a house. You can tell by the roof.",
    both: "The front of the house on the left. The reason to buy it on the right.",
    ours: "Now you’re sitting in it.",
    words: "far end’s mine",
  },
  pens: {
    title: "Then we hand out pens",
    text: "At the open house there’s a big print of every room and a box of markers. People can’t help themselves. By five o’clock it looks like this.",
    after: "Seven people want the good orange chair.",
    afterText:
      "So on Monday the chair goes at the top of the ad, and we call all seven of them. It’s hard to walk away from something you’ve put your name on.",
    /** Who came: their name, their pen, what they circled and where the name went. */
    people: [
      ["Dee", "me", [0.738, 0.69, 0.1, 0.19, 2], [0.87, 0.7]],
      ["Marcus", "tall", [0.738, 0.69, 0.108, 0.2, 7], [0.66, 0.92]],
      ["June", "small", [0.738, 0.69, 0.114, 0.21, 12], [0.865, 0.8]],
      ["Priya", "me", [0.738, 0.69, 0.094, 0.182, 17], [0.86, 0.88]],
      ["Bo", "tall", [0.738, 0.69, 0.12, 0.218, 22], [0.87, 0.945]],
      ["Ana", "small", [0.738, 0.69, 0.104, 0.206, 27], [0.56, 0.87]],
      ["a cousin", "me", [0.738, 0.69, 0.116, 0.196, 32], [0.52, 0.94]],
      ["Hal", "small", [0.474, 0.625, 0.066, 0.14, 37], [0.415, 0.41]],
      ["Ruth", "tall", [0.474, 0.625, 0.072, 0.15, 42], [0.5, 0.42]],
      ["somebody’s dog", "dog", [0.165, 0.8, 0.15, 0.16, 47], [0.07, 0.78]],
      ["Kit", "tall", [0.245, 0.5, 0.085, 0.15, 52], [0.19, 0.26]],
      ["Lou", "me", [0.885, 0.4, 0.105, 0.24, 57], [0.77, 0.105]],
      ["nice birds", "small", [0.618, 0.355, 0.085, 0.115, 62], [0.56, 0.16]],
    ] as [name: string, pen: Pen, loop: Loop, at: [number, number]][],
  },
  costs: {
    title: "What it costs",
    list: [
      {
        title: "2.5% when it sells",
        text: "That’s us, the photos, the big prints and the pens. If it doesn’t sell, you don’t owe us anything.",
      },
      {
        title: "A buyer’s agent, maybe",
        text: "Whether you pay theirs is up to you. We’ll tell you what we’d do and why, and you decide.",
      },
      {
        title: "Leave at any time",
        text: "If you don’t like how it’s going, tell Walter. No notice, no fee, and you keep the prints.",
      },
    ],
  },
  form: {
    title: "What did yours fight over?",
    text: "That’s your headline. We’ll come by, sit in it, and tell you what the house is worth. It’s free.",
    spot: { label: "The spot", example: "the back step" },
    address: { label: "Your address", example: "" },
    phone: { label: "Phone", example: "(407) 555-0100" },
    button: "Come and sit in it",
    sending: "One second",
    problems: {
      address: "We need to know which house.",
      phone: "Ten digits, so we can call you back.",
    },
    done: "We’ll call before dinner.",
    doneText: "Walter usually does these himself. He’ll want to know who won.",
    sample:
      "This is a sample website, so nothing was sent and nobody will call. On your site this goes straight to your inbox.",
  },
};
