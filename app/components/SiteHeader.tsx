"use client";

import Link from "next/link";
import { useState } from "react";

const links = [
  { href: "/products", label: "Shop" },
  { href: "/ingredients", label: "Ingredients" },
  { href: "/quiz", label: "Quiz" },
  { href: "/shipping-returns", label: "Shipping" },
];

export default function SiteHeader() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const closeMobileMenu = () => setIsMobileMenuOpen(false);

  return (
    <header className="px-4 pt-3 sm:px-6">
      <div className="mx-auto max-w-7xl rounded-[2rem] border border-white/60 bg-white/75 px-4 py-3 shadow-[0_18px_70px_rgba(80,61,39,0.12)] backdrop-blur-2xl sm:rounded-full sm:px-5">
        <div className="flex items-center justify-between gap-2">
          <Link
            href="/"
            className="text-sm font-semibold tracking-[0.34em] uppercase"
            onClick={closeMobileMenu}
          >
            Drift
          </Link>
          <nav className="hidden items-center gap-6 text-sm text-stone-600 lg:flex">
            {links.map((link) => (
              <Link key={link.href} href={link.href} className="transition hover:text-stone-950">
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <Link
              href="/cart"
              className="rounded-full border border-stone-300 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] transition hover:bg-white"
            >
              Cart
            </Link>
            <Link
              href="/checkout"
              className="hidden rounded-full bg-stone-950 px-5 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-white transition hover:bg-stone-800 sm:inline-flex"
            >
              Checkout
            </Link>
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen((open) => !open)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-stone-300 text-stone-800 transition hover:bg-white lg:hidden"
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-site-nav"
              aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
            >
              <span className="text-lg leading-none">{isMobileMenuOpen ? "\u00d7" : "\u2261"}</span>
            </button>
          </div>
        </div>

        {isMobileMenuOpen ? (
          <nav
            id="mobile-site-nav"
            className="mt-3 grid gap-1 rounded-2xl border border-stone-200 bg-white/90 p-2 text-sm text-stone-700 lg:hidden"
          >
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={closeMobileMenu}
                className="rounded-xl px-3 py-2.5 font-medium transition hover:bg-stone-100 hover:text-stone-950"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/checkout"
              onClick={closeMobileMenu}
              className="mt-1 rounded-xl bg-stone-950 px-3 py-2.5 text-center text-xs font-semibold uppercase tracking-[0.16em] text-white transition hover:bg-stone-800 sm:hidden"
            >
              Checkout
            </Link>
          </nav>
        ) : null}
      </div>
    </header>
  );
}
