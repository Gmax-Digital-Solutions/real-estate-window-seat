import Link from "next/link";
import { isDemo } from "@/config/env";
import { bookHref, phoneHref, site } from "@/config/site";
import { footer } from "@/content/footer";
import { BigName, DemoNote, Fill } from "@/components/demo/company";

export function Footer() {
  const { contact } = site;
  return (
    <footer className="foot in dark">
      <Link href="/">
        <BigName />
        <span className="sr-only">, home</span>
      </Link>
      <div className="cols">
        <div>
          <p className="max-w-[24em]">
            <Fill text={footer.line} />
          </p>
          <address className="mt-4 not-italic">
            <a href={phoneHref} className="inline-block py-1 underline underline-offset-4">
              {contact.phone}
            </a>
            <br />
            {contact.street}, <Fill text="{city}" />, {contact.state}
            <br />
            Licensed real estate broker, {contact.license}
          </address>
        </div>
        <nav aria-label="Footer" className="flex flex-col items-start">
          {[
            ...site.nav,
            { label: site.book.label, href: bookHref },
            { label: "Privacy", href: "/privacy" },
          ].map((l) => (
            <Link key={l.href} href={l.href} className="py-2.25 hover:underline">
              {l.label}
            </Link>
          ))}
        </nav>
        <p>{footer.fair}</p>
      </div>
      <p className="sample">
        {isDemo ? <DemoNote /> : `© ${new Date().getFullYear()} ${site.name}`}
      </p>
    </footer>
  );
}
