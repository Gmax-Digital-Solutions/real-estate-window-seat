import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { isDemo, siteUrl } from "@/config/env";
import { images } from "@/config/images";
import { paletteCss, paletteIds, palettes } from "@/config/palettes";
import { site } from "@/config/site";
import { TRIAL_KEY } from "@/config/trial";
import { Studio } from "@/components/demo/studio";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { SmoothScroll } from "@/components/motion/smooth-scroll";
import "./globals.css";

/*
 * To change a typeface, put its .woff2 file in src/fonts and point to it here.
 * One quiet one for reading, and one hand for each pen.
 */
const text = localFont({
  src: "../fonts/Literata-Variable.woff2",
  weight: "200 900",
  variable: "--font-text",
  display: "swap",
  adjustFontFallback: "Times New Roman",
});
const me = localFont({
  src: "../fonts/SedgwickAveDisplay.woff2",
  weight: "400",
  variable: "--font-me",
  display: "block",
  adjustFontFallback: false,
});
const tall = localFont({
  src: "../fonts/GochiHand.woff2",
  weight: "400",
  variable: "--font-tall",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
});
const small = localFont({
  src: "../fonts/CoveredByYourGrace.woff2",
  weight: "400",
  variable: "--font-small",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
});
const dog = localFont({
  src: "../fonts/FingerPaint.woff2",
  weight: "400",
  variable: "--font-dog",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${site.name}, homes in ${site.contact.city}, ${site.contact.state}`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  openGraph: { siteName: site.name, type: "website", images: [images.seat.src] },
  // A made-up brokerage must not turn up in search results.
  robots: isDemo ? { index: false, follow: false } : undefined,
};

export const viewport: Viewport = { themeColor: palettes[site.palette].room };

/* Puts a visitor's own colors there from the start. Demo only. */
const early = `try{var p=new URLSearchParams(location.search).get("palette")||JSON.parse(sessionStorage.getItem("${TRIAL_KEY}")||"{}").palette;if(${JSON.stringify(paletteIds)}.indexOf(p)>-1)document.documentElement.dataset.palette=p}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      data-demo={isDemo ? "" : undefined}
      className={[text, me, tall, small, dog].map((f) => f.variable).join(" ")}
      suppressHydrationWarning
    >
      <head>
        <style dangerouslySetInnerHTML={{ __html: paletteCss(site.palette, isDemo) }} />
        {isDemo && <script dangerouslySetInnerHTML={{ __html: early }} />}
      </head>
      <body>
        <a
          href="#main"
          className="absolute top-2 left-2 z-50 -translate-y-20 rounded-md bg-chair px-6 py-3 font-semibold text-room focus:translate-y-0"
        >
          Skip to the page
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        {isDemo && <Studio />}
        {site.smoothScroll && <SmoothScroll />}
      </body>
    </html>
  );
}
