import type { PaletteId } from "./palettes";

/**
 * START HERE. Everything that changes from one brokerage to the next.
 * The houses are in src/content/houses.ts, the wording of each page is in src/content, photos are in
 * src/config/images.ts and colors in src/config/palettes.ts.
 */
export const site = {
  /** The logo is the name, handwritten. There's nothing to redraw. */
  name: "Window Seat",
  description:
    "Homes in Orlando, Florida, sold by the one spot everybody fights over. Come and look, and bring whoever you live with.",
  palette: "delaney" as PaletteId,

  /** Gliding mouse-wheel scroll. Set to false for the browser's own. */
  smoothScroll: true,

  /* Sample contact details. The 555-01xx numbers are reserved for fiction. */
  contact: {
    phone: "(407) 555-0142",
    street: "[Street address]",
    city: "Orlando",
    state: "Florida",
    /** Shown in the footer. */
    license: "[license number]",
    /** The brokerage's own clock, whatever the visitor's says. */
    timeZone: "America/New_York",
  },

  /** Where you sell. Follows "Homes in". */
  area: "Orlando and Winter Park",

  /** Showings: the days (0 is Sunday), the start times, and how many days' notice you need. */
  visits: {
    days: [1, 2, 3, 4, 5, 6],
    times: ["9:00", "10:00", "12:00", "14:00", "16:00"],
    notice: 2,
    /** Closed on these days, every year (month-day). */
    closed: ["1-1", "7-4", "12-25"],
    /** The most houses in one trip. */
    most: 3,
  },

  /** The "Come and look" button. */
  book: {
    label: "Come and look",
    /** Already use ShowingTime, Calendly or similar? Paste the link and every button goes there. */
    url: "",
  },

  /** Shown across the top of the page. */
  nav: [
    { label: "Houses", href: "/houses" },
    { label: "Selling", href: "/selling" },
    { label: "Who we are", href: "/who-we-are" },
  ],

  /** Who built it. Used by the demo notes and the "Make it yours" panel. */
  agency: { name: "GMAX Digital Solutions", short: "GMAX", url: "https://gmaxdigitals.com" },
};

export const bookHref = site.book.url || "/come-and-look";
export const phoneHref = `tel:+1${site.contact.phone.replace(/\D/g, "")}`;
