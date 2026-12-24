/** The wording of the Houses page. The houses themselves are in houses.ts. */
export const finder = {
  title: "What would you call?",
  /** `id` is what a house lists under `like`. */
  wants: [
    { id: "read", name: "Somewhere to read" },
    { id: "soak", name: "A good long soak" },
    { id: "out", name: "Somewhere outside" },
    { id: "eat", name: "A kitchen worth crowding" },
    { id: "hide", name: "Somewhere to hide" },
  ],
  caps: [
    { name: "Any price", most: 0 },
    { name: "Up to $500,000", most: 500000 },
    { name: "Up to $650,000", most: 650000 },
  ],
  says: {
    all: "{count} houses. Every one’s got something.",
    some: "{count} houses have that. They’re first.",
    one: "One house has that. It’s first.",
    none: "Nothing today. Tell us and we’ll keep an eye out.",
  },
  sold: {
    title: ["Too late.", "Sold."],
    text: "The window seat in Delaney Park sold in four days. They called it before they’d seen the kitchen. Want to hear about the next one first?",
  },
};
