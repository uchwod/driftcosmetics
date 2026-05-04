import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import SiteFooter from "@/app/components/SiteFooter";
import SiteHeader from "@/app/components/SiteHeader";
import { products } from "@/app/product-data";

export const metadata: Metadata = {
  title: "Cart | Drift Cosmetics",
  description: "Review your Drift Cosmetics bag before checkout.",
};

const cartItems = [products[0], products[4], products[5]];

export default function CartPage() {
  const subtotal = cartItems.reduce((sum, product) => sum + Number(product.price.replace("$", "")), 0);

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

          <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_420px]">
            <div className="space-y-4">
              {cartItems.map((product) => (
                <article
                  key={product.slug}
                  className="grid gap-5 rounded-[2rem] border border-stone-200 bg-white p-4 shadow-[0_20px_70px_rgba(77,58,38,0.08)] sm:grid-cols-[160px_1fr]"
                >
                  <div className="relative aspect-square overflow-hidden rounded-[1.5rem] bg-stone-100">
                    <Image src={product.image} alt={product.name} fill sizes="160px" className="object-cover" />
                  </div>
                  <div className="flex flex-col justify-between gap-6">
                    <div>
                      <p className="text-xs uppercase tracking-[0.22em] text-stone-500">
                        {product.category}
                      </p>
                      <h2 className="mt-2 text-2xl font-semibold">{product.name}</h2>
                      <p className="mt-2 text-sm text-stone-600">{product.detail}</p>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="rounded-full bg-stone-100 px-4 py-2 text-sm font-semibold">
                        Qty 1
                      </span>
                      <span className="text-lg font-semibold">{product.price}</span>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <aside className="h-fit rounded-[2.5rem] border border-white/70 bg-white/80 p-6 shadow-[0_24px_90px_rgba(77,58,38,0.1)] backdrop-blur-xl">
              <h2 className="text-2xl font-semibold tracking-[-0.03em]">Order summary</h2>
              <div className="mt-6 space-y-4 text-sm text-stone-600">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>${subtotal}</span>
                </div>
                <div className="flex justify-between">
                  <span>Estimated shipping</span>
                  <span>Free</span>
                </div>
                <div className="flex justify-between">
                  <span>Taxes</span>
                  <span>Calculated at checkout</span>
                </div>
              </div>
              <div className="mt-6 flex justify-between border-t border-stone-200 pt-6 text-lg font-semibold">
                <span>Total</span>
                <span>${subtotal}</span>
              </div>
              <Link
                href="/checkout"
                className="mt-8 flex justify-center rounded-full bg-stone-950 px-6 py-4 text-sm font-semibold uppercase tracking-[0.22em] text-white transition hover:bg-stone-800"
              >
                Checkout
              </Link>
            </aside>
          </div>
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
