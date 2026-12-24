import Link from "next/link";
import { bookHref, site } from "@/config/site";

/** Every way to the booking page. */
export function BookButton({
  children = site.book.label,
  className = "btn-big",
  onClick,
}: {
  children?: React.ReactNode;
  className?: string;
  onClick?: () => void;
}) {
  return (
    <Link href={bookHref} onClick={onClick} className={`btn ${className}`}>
      {children}
    </Link>
  );
}
