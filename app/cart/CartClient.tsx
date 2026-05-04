"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/app/product-data";

type CartItem = Product & {
  quantity: number;
};

const getPriceNumber = (price: string) => Number(price.replace("$", ""));

export default function CartClient({ initialItems }: { initialItems: Product[] }) {
  const [items, setItems] = useState<CartItem[]>(() =>
    initialItems.map((product) => ({ ...product, quantity: 1 })),
  );

  const updateQuantity = (slug: string, change: number) => {
    setItems((prevItems) =>
      prevItems.map((item) =>
        item.slug === slug ? { ...item, quantity: Math.max(1, item.quantity + change) } : item,
      ),
    );
  };

  const subtotal = useMemo(
    () => items.reduce((sum, item) => sum + getPriceNumber(item.price) * item.quantity, 0),
    [items],
  );

  return (
    <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_420px]">
      <div className="space-y-4">
        {items.map((product) => (
          <article
            key={product.slug}
            className="grid gap-5 rounded-[2rem] border border-stone-200 bg-white p-4 shadow-[0_20px_70px_rgba(77,58,38,0.08)] sm:grid-cols-[160px_1fr]"
          >
            <div className="relative aspect-square overflow-hidden rounded-[1.5rem] bg-stone-100">
              <Image src={product.image} alt={product.name} fill sizes="160px" className="object-cover" />
            </div>
            <div className="flex flex-col justify-between gap-6">
              <div>
                <p className="text-xs uppercase tracking-[0.22em] text-stone-500">{product.category}</p>
                <h2 className="mt-2 text-2xl font-semibold">{product.name}</h2>
                <p className="mt-2 text-sm text-stone-600">{product.detail}</p>
              </div>
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center rounded-full border border-stone-300 bg-stone-50">
                  <button
                    type="button"
                    onClick={() => updateQuantity(product.slug, -1)}
                    className="h-9 w-9 rounded-full text-lg leading-none text-stone-700 transition hover:bg-stone-200"
                    aria-label={`Decrease quantity of ${product.name}`}
                  >
                    -
                  </button>
                  <span className="min-w-14 text-center text-sm font-semibold">Qty {product.quantity}</span>
                  <button
                    type="button"
                    onClick={() => updateQuantity(product.slug, 1)}
                    className="h-9 w-9 rounded-full text-lg leading-none text-stone-700 transition hover:bg-stone-200"
                    aria-label={`Increase quantity of ${product.name}`}
                  >
                    +
                  </button>
                </div>
                <span className="text-lg font-semibold">
                  ${getPriceNumber(product.price) * product.quantity}
                </span>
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
  );
}
