# Window Seat: demo real estate website by GMAX Digital Solutions

Window Seat is a **made-up** brokerage in Orlando, Florida. This is a portfolio demo of a website for
Florida real estate brokers, built so it can become a real one by editing a few files.

> **All content is sample data.** The brokerage, people, houses, prices and contact details are invented,
> and the photos are from Unsplash. The footer says so, and search engines are kept out.

## The idea

You know it's the right house when everybody starts calling things. So this site **hands you a marker**.

- **Every house is sold by one spot.** The top bunk, the far end of the porch, the good orange chair. The
  front of the house comes last.
- **Everything loud is handwritten, straight onto a photo.** Four pens, four people, four sets of
  handwriting. Everything else keeps quiet.
- **It says the bad part first.** Each house has a "What nobody's going to call".

## Run it

You need [Node.js](https://nodejs.org) 22 or newer.

**Windows:** double-click `start.cmd`. It installs what's needed the first time, then opens
the site at <http://localhost:3100>.

**Any computer:**

```bash
npm install
npm run dev
```

Then open <http://localhost:3000>. If another project is using that port, the terminal
shows the address it chose instead.

## Make it a client's

See [CUSTOMIZE.md](CUSTOMIZE.md). In short:

| To change                               | Edit                     |
| --------------------------------------- | ------------------------ |
| Name, phone, license, days for showings | `src/config/site.ts`     |
| Colors                                  | `src/config/palettes.ts` |
| Photos                                  | `src/config/images.ts`   |
| Houses, their rooms and what's in them  | `src/content/houses.ts`  |
| Wording of every other page             | `src/content/*.ts`       |

## The interactive parts

- **Call the window seat** (Home): type your name and it's written on the glass. Then the dog gets there.
- **Pens** (Home and every house): pick a pen, draw a loop around what you want, pass the pens around. With
  a finger, tap. With a keyboard, use the list under the photo. On a phone the photo slides over to it.
- **Bring this list** (every house): who called what goes along to the booking form.
- **What would you call?** (Houses): pick a feeling and a price. Houses that fit come first.
- **Which one would you click?** (Selling): the usual first photo against the one with the swing in it.
- **What did yours fight over?** (Selling): your answer becomes the headline of your ad.
- **The plan in the sky** (Come and look): the form, handwritten above the house while you fill it in.

Visitors who ask their device for less motion get the same pages with the writing already there.

## How the writing works

Everything on a photo is placed in shares of that photo (0 to 1), so a loop stays around the chair however
the photo is cropped. While the site is being built, `src/lib/light.ts` measures how light each photo is.
`src/lib/shade.ts` uses that to pick a shade of each pen that can be read there, so new photos just work.

Names and calls stay in the visitor's own browser tab. Nothing is sent unless they bring a list to the
booking form.

## The "Make it yours" panel

While `DEMO_MODE` is on, visitors can type their business name and city and switch colors. It changes
only what they see. You can send someone a ready-made version:

```text
https://your-demo-address/?company=Front+Step+Homes&city=Tampa&palette=eola
```

`palette` is `delaney`, `eola`, `thornton` or `audubon`.

## Stack

Next.js 16 (App Router, Server Actions), React 19, TypeScript, Tailwind CSS 4, GSAP, Lenis smooth scroll,
Zod, and Resend for optional email. Vitest and ESLint for checks. There is no database.

| Command             | What it does                                                      |
| ------------------- | ----------------------------------------------------------------- |
| `npm run dev`       | Runs the site while you edit                                      |
| `npm test`          | Checks colors, photos, houses, where names go, the pens and forms |
| `npm run typecheck` | Catches mistakes in the config and content files                  |
| `npm run lint`      | Code checks                                                       |
| `npm run build`     | Builds the live version                                           |

## Credits

Photos: see [CREDITS.md](CREDITS.md). The typefaces are Literata, Sedgwick Ave Display, Gochi Hand, Covered
By Your Grace and Finger Paint, all under the SIL Open Font License (`src/fonts`).
