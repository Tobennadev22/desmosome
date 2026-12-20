"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { navLinks } from "@/data/site";

export default function Header() {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const closeMenu = () => setIsMenuOpen(false);

  // A link is also current on its child pages, e.g. /services/svc-academic.
  const getAriaCurrent = (href) =>
    pathname === href || pathname.startsWith(`${href}/`) ? "page" : undefined;

  return (
    <header className="top">
      <div className="wrap">
        <Link className="brand" href="/" onClick={closeMenu}>
          Desmosome<small>Research</small>
        </Link>
        <nav
          aria-label="Primary navigation"
          className={isMenuOpen ? "primary open" : "primary"}
          id="primary-nav"
        >
          {navLinks.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              aria-current={getAriaCurrent(href)}
              onClick={closeMenu}
            >
              {label}
            </Link>
          ))}
          <Link
            className="cta"
            href="/contact"
            aria-current={getAriaCurrent("/contact")}
            onClick={closeMenu}
          >
            Initiate project
          </Link>
        </nav>
        <button
          className="menu-toggle"
          type="button"
          aria-expanded={isMenuOpen}
          aria-controls="primary-nav"
          onClick={() => setIsMenuOpen((isOpen) => !isOpen)}
        >
          Menu
        </button>
      </div>
    </header>
  );
}
