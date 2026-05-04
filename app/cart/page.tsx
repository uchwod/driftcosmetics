import type { Metadata } from "next";
import CartClient from "@/app/cart/CartClient";
import SiteFooter from "@/app/components/SiteFooter";
import SiteHeader from "@/app/components/SiteHeader";
import { products } from "@/app/product-data";

export const metadata: Metadata = {
  title: "Cart | Drift Cosmetics",
  description: "Review your Drift Cosmetics bag before checkout.",
};

const cartItems = [products[0], products[4], products[5]];

export default function CartPage() {
  return (
    <main className="min-h-screen bg-[#f7f1e8] text-stone-950">
      <SiteHeader />
      <section className="px-4 py-10 sm:px-6 lg:py-14">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-stone-500">
            Shopping bag
          </p>
          <h1 className="mt-3 text-4xl font-semibold tracking-[-0.06em] sm:text-6xl">
            Your ritual edit.
          </h1>
          <CartClient initialItems={cartItems} />
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
