import Link from "next/link";

const links = [
  { href: "/products", label: "Shop" },
  { href: "/ingredients", label: "Ingredients" },
  { href: "/quiz", label: "Quiz" },
  { href: "/shipping-returns", label: "Shipping" },
];

export default function SiteHeader() {
  return (
    <header className="px-4 pt-3 sm:px-6">
      <div className="mx-auto flex max-w-7xl items-center justify-between rounded-full border border-white/60 bg-white/75 px-5 py-3 shadow-[0_18px_70px_rgba(80,61,39,0.12)] backdrop-blur-2xl">
        <Link href="/" className="text-sm font-semibold tracking-[0.34em] uppercase">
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
        </div>
      </div>
    </header>
  );
}
