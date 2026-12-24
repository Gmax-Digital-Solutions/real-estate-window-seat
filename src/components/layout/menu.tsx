"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { phoneHref, site } from "@/config/site";
import { BookButton } from "@/components/ui/book-button";

/** The full-screen menu on phones and tablets. */
export function Menu() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const close = () => dialog.current?.close();

  return (
    <div className="shrink-0 wide:hidden">
      <button
        type="button"
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => {
          dialog.current?.showModal();
          setOpen(true);
        }}
        className="btn btn-small"
      >
        Menu
      </button>
      <dialog
        ref={dialog}
        aria-label="Menu"
        data-lenis-prevent=""
        onClose={() => setOpen(false)}
        className="menu dark"
      >
        <div className="flex min-h-full flex-col px-gutter pt-2.75 pb-8">
          <button type="button" onClick={close} className="btn btn-small self-end">
            Close
          </button>
          <nav
            aria-label="Menu"
            className="hand-me flex flex-1 flex-col justify-center py-7 text-[min(17vw,10dvh)] leading-[1.3]"
          >
            {[{ label: "Home", href: "/" }, ...site.nav].map((l) => (
              <Link key={l.href} href={l.href} onClick={close}>
                {l.label}
              </Link>
            ))}
          </nav>
          <BookButton onClick={close} className="w-full" />
          <a href={phoneHref} className="mt-3 self-center py-2.5 underline underline-offset-4">
            Or call {site.contact.phone}
          </a>
        </div>
      </dialog>
    </div>
  );
}
