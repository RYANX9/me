"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const LINKS = [
  { href: "/", label: "Home" },
  { href: "/projects", label: "Projects" },
  { href: "/publications", label: "Publications" },
];

/** A minimal text-only header shared by every page. */
export default function SiteHeader() {
  const path = usePathname() || "/";
  const isActive = (href: string) =>
    href === "/" ? path === "/" : path === href || path.startsWith(href + "/");

  return (
    <header className="sh">
      <div className="sh-in">
        <Link href="/" className="sh-brand" aria-label="Ahmed Messaad, home">
          <span className="sh-name">Ahmed Messaad</span>
        </Link>
        <nav className="sh-nav" aria-label="Site">
          {LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={isActive(link.href) ? "page" : undefined}
              className="sh-link"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
