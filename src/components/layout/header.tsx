"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { site } from "@/config/site";
import { Wordmark } from "@/components/demo/company";
import { BookButton } from "@/components/ui/book-button";
import { Menu } from "./menu";

export function Header() {
  const pathname = usePathname();
  return (
    <header className="top in">
      <Link href="/" className="min-w-0">
        <Wordmark />
        <span className="sr-only">, home</span>
      </Link>
      <nav aria-label="Main" className="links">
        {site.nav.map((l) => (
          <Link
            key={l.href}
            href={l.href}
            aria-current={
              pathname === l.href ? "page" : pathname.startsWith(`${l.href}/`) ? "true" : undefined
            }
            className="nav-link"
          >
            {l.label}
          </Link>
        ))}
        <BookButton className="btn-small" />
      </nav>
      <Menu />
    </header>
  );
}
