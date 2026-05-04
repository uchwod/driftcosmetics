import Link from "next/link";

const footerLinks = [
  { href: "/products", label: "Products" },
  { href: "/ingredients", label: "Ingredients" },
  { href: "/quiz", label: "Ritual quiz" },
  { href: "/shipping-returns", label: "Shipping & returns" },
  { href: "/contact", label: "Contact" },
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
];

export default function SiteFooter() {
  return (
    <footer className="bg-stone-950 px-4 py-8 text-white sm:px-6">
      <div className="mx-auto grid max-w-7xl gap-6 border-t border-white/10 pt-6 md:grid-cols-[1.2fr_1fr]">
        <div>
          <p className="font-semibold tracking-[0.28em] uppercase">Drift Cosmetics</p>
          <p className="mt-4 max-w-md text-sm leading-7 text-stone-400">
            Modern botanical beauty for hair, body, and scent. Quiet formulas,
            tactile packaging, and rituals made for everyday use.
          </p>
        </div>
        <nav className="grid grid-cols-2 gap-3 text-sm text-stone-400 sm:grid-cols-3">
          {footerLinks.map((link) => (
            <Link key={link.href} href={link.href} className="transition hover:text-white">
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}
