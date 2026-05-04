"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import SiteFooter from "@/app/components/SiteFooter";
import SiteHeader from "@/app/components/SiteHeader";
import { products } from "../product-data";

const featureImage = "/WhatsApp Image 2026-05-03 at 10.55.46 (1).jpeg";

export default function ProductsPage() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <main className="min-h-screen bg-[#f7f1e8] text-stone-950">
      <SiteHeader />

      <section className="px-4 py-10 sm:px-6 lg:py-14">
        <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-[0.95fr_1.05fr] lg:items-end lg:gap-8">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-stone-500">
              Product page
            </p>
            <h1 className="mt-3 max-w-3xl text-4xl font-semibold tracking-[-0.06em] sm:text-6xl">
              High-touch formulas for hair, body, and scent.
            </h1>
            <p className="mt-4 max-w-xl text-base leading-7 text-stone-700 sm:text-lg sm:leading-8">
              A polished catalog experience built around the existing Drift
              photography, with motion-led cards and a premium shopping rhythm.
            </p>
          </motion.div>

          <motion.div
            className="relative min-h-[280px] overflow-hidden rounded-[2rem] border border-white/60 bg-stone-100 shadow-[0_40px_110px_rgba(80,61,39,0.2)] sm:min-h-[360px] lg:min-h-[420px] lg:rounded-[3rem]"
            initial={{ opacity: 0, scale: 0.96, rotate: 1.5 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ delay: 0.1, duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          >
            <Image
              src={featureImage}
              alt="Drift Cosmetics deep hydration haircare collection"
              fill
              priority
              sizes="(min-width: 1024px) 52vw, 92vw"
              className="object-cover"
            />
            <div className="absolute inset-x-5 bottom-5 rounded-[2rem] bg-white/75 p-5 backdrop-blur-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-stone-500">
                Featured ritual
              </p>
              <p className="mt-2 text-xl font-semibold">Deep Hydration Set</p>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="px-4 pb-12 sm:px-6 lg:pb-14">
        <div className="mx-auto grid max-w-7xl gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
          {products.map((product, index) => (
            <motion.div
              key={product.name}
              className="group overflow-hidden rounded-[2rem] border border-stone-200/80 bg-white shadow-[0_24px_80px_rgba(77,58,38,0.08)]"
              initial={{ opacity: 0, y: 34 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-70px" }}
              transition={{ delay: index * 0.05, duration: 0.5 }}
              whileHover={shouldReduceMotion ? undefined : { y: -8 }}
            >
              <Link href={`/products/${product.slug}`} className="block">
                <div className="relative aspect-[0.88] overflow-hidden bg-stone-100">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    sizes="(min-width: 1024px) 24vw, (min-width: 640px) 48vw, 92vw"
                    className={
                      product.slug === "lumiere-milk-beauty-bar"
                        ? "object-contain object-center p-3 transition duration-700 sm:p-4"
                        : "object-cover transition duration-700 group-hover:scale-105"
                    }
                  />
                </div>
                <div className="p-5">
                  <div className="flex items-center justify-between gap-4">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-stone-500">
                      {product.category}
                    </p>
                    <p className="rounded-full bg-stone-100 px-3 py-1 text-sm font-semibold">
                      {product.price}
                    </p>
                  </div>
                  <h2 className="mt-4 text-xl font-semibold tracking-[-0.03em]">
                    {product.name}
                  </h2>
                  <p className="mt-3 text-sm leading-6 text-stone-600">
                    {product.detail}
                  </p>
                  <span className="mt-6 flex w-full justify-center rounded-full bg-stone-950 px-5 py-3 text-xs font-semibold uppercase tracking-[0.22em] text-white transition hover:bg-stone-800">
                    View details
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
