# Customizing this site for a brokerage

Work down this list. Save a file and the running site updates by itself.

## 1. The business (`src/config/site.ts`)

Name, phone, address, license number, where you sell, days and times for showings, holidays and menu links.
There's no logo to redraw: the name is written by hand, in the header and across the footer.

**Already using ShowingTime, Calendly or similar?** Paste the link into `book.url` and every "Come and look"
button goes there. Without it, a request arrives as an email. The site can't see your calendar, so on a
live site it tells people you'll text **to say yes, or to find another time**.

## 2. Colors (`src/config/palettes.ts`)

Set `palette` in `site.ts` to `delaney`, `eola`, `thornton` or `audubon`. For the client's own brand, copy a
block, rename it and change the values. `me` is the main one: the logo's pen, the buttons and the big
headlines. Each pen has two shades, one for light places and one for dark patches of a photo.

Then run `npm test`. It fails if anything would be hard to read.

## 3. Photos (`src/config/images.ts`)

Put the new file in `public/images`, change `src`, `width` and `height`, and describe the picture in `alt`.
Use photos at least 2000 pixels wide.

- **Take the spot, not the room.** Somebody in the chair, or just gone from it. Not the front of the house.
- **`seat` and `seat2`** are the first thing people see: the same place, a moment apart. They need plain
  glass or wall on the right for the headline.
- **`sky`** is on the booking page. The sky has to reach the top edge. If its blue is different, change the
  color of `.up` in `src/app/marker.css` to match.

## 4. Houses (`src/content/houses.ts`)

Home, Houses, every house's own page and the booking form are all built from this one list. Add, change or
remove a house there and nowhere else.

- **`mark`** is what's written on its main photo: whose pen, around what, and the words.
- **`rooms`** are the photos people can write on. Each `spot` has a middle (`x`, `y`), half its width and
  height (`w`, `h`), and four places for names (`at`). They're all shares of the photo: `0.5, 0.5` is the
  exact middle. The easiest way to find them is to open the photo in any editor and divide.
- **`bad`** is what you'd tell a friend. Keep it honest and short.
- **`front`** is optional. Leave it out and the page ends with two more houses.
- Give each room an `id` nobody else has. Set `ring` or `shade` only if the automatic color looks wrong.

`npm test` tells you if a name would fall off a photo, land on another name or be hard to read.

Pulling houses in from an MLS feed? Keep the shape of `House` and fill the list from the feed. Somebody
still has to pick the spot. That's the part a feed can't do.

## 5. The words (`src/content`)

One file for each page. `{company}`, `{city}`, `{area}`, `{state}` and `{phone}` are filled in for you.
Handwritten lines are short on purpose: five words or fewer.

Say "whoever you live with", not "families". Fair housing law covers how homes are advertised, and it reads
better anyway.

## 6. Typefaces and icon

Put `.woff2` files in `src/fonts` and point to them in `src/app/layout.tsx`: one for reading and one hand
for each pen. The browser tab icon is `src/app/icon.svg`.

## Before a real brokerage goes live

- [ ] Replace every sample: people, houses, prices, phone number, address. Search `src` for `[`.
- [ ] Show the brokerage's licensed name and check Florida's current advertising rules for brokers with the
      state (FREC), the client's own compliance person and their MLS.
- [ ] Only show houses the client may advertise, and follow their MLS's rules for listing data and photos.
- [ ] Keep the equal housing line in the footer, and add the logo if the client's board asks for it. Have
      somebody who knows fair housing law read every description.
- [ ] Use photos of the actual houses and the actual people, with permission. See [CREDITS.md](CREDITS.md).
- [ ] The client confirms every promise the site makes: the fee, no fee if it doesn't sell, leaving at any
      time, an hour in each house, and a call before dinner.
- [ ] Check the wording about buyer's agents against current rules and the client's own agreements.
- [ ] A lawyer reads `src/content/privacy.ts`. Then remove the `sample` line.
- [ ] Get written consent wording for text messages from the client's lawyer or texting service.
- [ ] Set up email with [Resend](https://resend.com) using `.env.example`, then send yourself a request.
- [ ] Set `DEMO_MODE=false` and `NEXT_PUBLIC_SITE_URL` where the site is hosted. That removes the panel
      and demo notes, and lets search engines in.
- [ ] Update the allowed sites in `next.config.ts` (`frame-ancestors`).
