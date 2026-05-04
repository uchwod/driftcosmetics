"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { products } from "./product-data";

const heroImage = "/WhatsApp Image 2026-05-03 at 10.55.45.jpeg";
const logoImage = "/Main picture.jpeg";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0 },
};

const brandValues = [
  "Botanical formulas with a premium skin-feel",
  "Packaging designed to live beautifully on the shelf",
  "Rituals that reduce clutter instead of adding more steps",
];

export default function Storefront() {
  const [showIntro, setShowIntro] = useState(true);
  const shouldReduceMotion = useReducedMotion();
  useEffect(() => {
    const timer = window.setTimeout(() => setShowIntro(false), 1000);

    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen overflow-hidden bg-[#f6f0e8] text-stone-950">
      <AnimatePresence>
        {showIntro ? (
          <motion.div
            className="fixed inset-0 z-50 grid place-items-center bg-[#f8f6f1]"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.02 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.45, ease: "easeInOut" }}
          >
            <motion.div
              className="relative h-52 w-52 overflow-hidden rounded-full border border-stone-200 bg-white shadow-[0_30px_80px_rgba(55,45,34,0.18)] sm:h-72 sm:w-72"
              initial={{ opacity: 0, scale: 0.86, filter: "blur(10px)" }}
              animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.65, ease: [0.16, 1, 0.3, 1] }}
            >
              <Image
                src={logoImage}
                alt="Drift Cosmetics logo"
                fill
                priority
                sizes="288px"
                className="object-cover"
              />
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <header className="fixed inset-x-0 top-0 z-40 px-4 pt-3 sm:px-6">
        <motion.div
          className="mx-auto flex max-w-7xl items-center justify-between rounded-full border border-white/55 bg-white/70 px-5 py-3 shadow-[0_20px_80px_rgba(72,54,35,0.12)] backdrop-blur-2xl"
          initial={{ opacity: 0, y: -18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.95, duration: 0.55 }}
        >
          <Link href="/" className="text-sm font-semibold tracking-[0.34em] uppercase">
            Drift
          </Link>
          <nav className="hidden items-center gap-5 text-sm text-stone-600 md:flex">
            <Link href="/products" className="transition hover:text-stone-950">
              Products
            </Link>
            <Link href="#brand-story" className="transition hover:text-stone-950">
              Story
            </Link>
            <Link href="/quiz" className="transition hover:text-stone-950">
              Quiz
            </Link>
          </nav>
          <Link
            href="/products"
            className="rounded-full bg-stone-950 px-5 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-white transition hover:bg-stone-800"
          >
            Shop
          </Link>
        </motion.div>
      </header>

      <main>
        <section className="relative min-h-[85vh] px-4 pb-12 pt-24 sm:px-6 lg:min-h-screen lg:pb-14 lg:pt-28">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_18%,rgba(142,113,75,0.25),transparent_30%),radial-gradient(circle_at_82%_12%,rgba(117,133,93,0.22),transparent_28%),linear-gradient(135deg,#fbf7ef_0%,#efe3d2_52%,#dbc9b3_100%)]" />
          <div className="absolute inset-x-4 bottom-6 top-24 rounded-[2.5rem] border border-white/45 sm:inset-x-6 sm:rounded-[3rem]" />

          <div className="relative mx-auto grid max-w-7xl items-center gap-6 lg:grid-cols-[1.02fr_0.98fr] lg:gap-8">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              transition={{ delay: 1.02, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-3xl"
            >
              <p className="mb-3 inline-flex rounded-full border border-stone-300/70 bg-white/45 px-4 py-2 text-xs font-semibold uppercase tracking-[0.28em] text-stone-700 backdrop-blur">
                Modern botanical beauty
              </p>
              <h1 className="text-4xl font-semibold tracking-[-0.06em] text-stone-950 sm:text-6xl lg:text-7xl">
                Rituals that feel quietly expensive.
              </h1>
              <p className="mt-4 max-w-xl text-base leading-7 text-stone-700 sm:text-lg sm:leading-8">
                Drift Cosmetics blends soft-touch haircare, body care, and fragrance
                into a sculptural everyday routine.
              </p>
              <div className="mt-6 flex flex-wrap gap-3 sm:mt-7">
                <Link
                  href="/products"
                  className="rounded-full bg-stone-950 px-6 py-3 text-sm font-semibold uppercase tracking-[0.22em] text-white shadow-[0_20px_60px_rgba(41,34,25,0.24)] transition hover:-translate-y-0.5 hover:bg-stone-800 sm:px-8 sm:py-4"
                >
                  Explore collection
                </Link>
                <Link
                  href="#products"
                  className="rounded-full border border-stone-300 bg-white/50 px-6 py-3 text-sm font-semibold uppercase tracking-[0.22em] text-stone-950 backdrop-blur transition hover:-translate-y-0.5 hover:bg-white sm:px-8 sm:py-4"
                >
                  Browse collection
                </Link>
              </div>
            </motion.div>

            <motion.div
              className="relative mx-auto aspect-[0.82] w-full max-w-[560px]"
              initial={{ opacity: 0, x: 38, rotate: 2 }}
              animate={{ opacity: 1, x: 0, rotate: 0 }}
              transition={{ delay: 1.12, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="absolute inset-0 rotate-3 rounded-[3rem] bg-white/45" />
              <div className="relative h-full overflow-hidden rounded-[3rem] border border-white/55 bg-stone-100 shadow-[0_40px_120px_rgba(80,61,39,0.24)]">
                <Image
                  src={heroImage}
                  alt="Drift Cosmetics amber shampoo and conditioner"
                  fill
                  priority
                  sizes="(min-width: 1024px) 560px, 92vw"
                  className="object-cover"
                />
              </div>
              <motion.div
                className="absolute -bottom-4 left-4 right-4 rounded-2xl border border-white/60 bg-white/75 p-4 shadow-[0_20px_70px_rgba(65,50,33,0.18)] backdrop-blur-2xl sm:left-8 sm:right-8 sm:rounded-3xl sm:p-5"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.45, duration: 0.55 }}
              >
                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-stone-500">
                  Signature texture
                </p>
                <p className="mt-2 text-lg font-semibold">Amber glass, soft botanicals, clean formulas.</p>
              </motion.div>
            </motion.div>
          </div>
        </section>

        <section id="products" className="bg-[#f8f3eb] px-4 py-14 sm:px-6 sm:py-16">
          <div className="mx-auto max-w-7xl">
            <motion.div
              className="flex flex-col justify-between gap-4 md:flex-row md:items-end md:gap-6"
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.65 }}
            >
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.28em] text-stone-500">
                  Shop
                </p>
                <h2 className="mt-2 max-w-3xl text-3xl font-semibold tracking-[-0.05em] text-stone-950 sm:text-5xl">
                  Shop the full Drift wardrobe.
                </h2>
              </div>
              <p className="max-w-sm text-sm leading-7 text-stone-600">
                Full lineup with pricing and links to each product detail page.
                For filters and a dedicated catalog view, use the Products link above.
              </p>
            </motion.div>

            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
              {products.map((product, index) => (
                <motion.article
                  key={product.name}
                  className="group rounded-[2rem] border border-stone-200/80 bg-white p-3 shadow-[0_24px_80px_rgba(77,58,38,0.08)]"
                  initial={{ opacity: 0, y: 34 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-70px" }}
                  transition={{ delay: index * 0.05, duration: 0.5 }}
                  whileHover={shouldReduceMotion ? undefined : { y: -8 }}
                >
                  <div className="relative aspect-square overflow-hidden rounded-[1.5rem] bg-stone-100">
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      sizes="(min-width: 1024px) 24vw, (min-width: 640px) 48vw, 92vw"
                      className={
                        product.slug === "lumiere-milk-beauty-bar"
                          ? "object-contain object-center p-3 transition duration-700 sm:p-5"
                          : "object-cover transition duration-700 group-hover:scale-105"
                      }
                    />
                    <div className="absolute left-3 top-3 rounded-full bg-white/80 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-stone-700 backdrop-blur">
                      {product.category}
                    </div>
                  </div>
                  <div className="p-3">
                    <div className="flex items-start justify-between gap-4">
                      <h3 className="text-lg font-semibold tracking-[-0.02em]">
                        {product.name}
                      </h3>
                      <span className="rounded-full bg-stone-100 px-3 py-1 text-sm font-semibold">
                        {product.price}
                      </span>
                    </div>
                    <p className="mt-3 text-sm leading-6 text-stone-600">
                      {product.detail}
                    </p>
                    <Link
                      href={`/products/${product.slug}`}
                      className="mt-5 flex w-full justify-center rounded-full bg-stone-950 px-5 py-3 text-xs font-semibold uppercase tracking-[0.22em] text-white transition hover:bg-stone-800"
                    >
                      View details
                    </Link>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        <section id="brand-story" className="bg-[#efe3d2] px-4 py-14 sm:px-6 sm:py-16">
          <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:gap-8">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.65 }}
            >
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-stone-500">
                Brand story
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-[-0.04em] sm:text-5xl">
                Beauty that makes the everyday feel considered.
              </h2>
              <p className="mt-4 max-w-xl text-base leading-7 text-stone-700 sm:text-lg sm:leading-8">
                Drift began with a simple idea: haircare, body care, and scent can
                be effective without feeling clinical. Every formula is built for
                touch, comfort, and a softer pace.
              </p>
            </motion.div>
            <motion.div
              className="relative min-h-[280px] overflow-hidden rounded-[2rem] border border-white/60 shadow-[0_40px_110px_rgba(80,61,39,0.2)] sm:min-h-[360px] lg:min-h-[420px] lg:rounded-[3rem]"
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.65 }}
            >
              <Image
                src="/WhatsApp Image 2026-05-03 at 10.55.46 (4).jpeg"
                alt="Drift Cosmetics gift bag and body ritual products"
                fill
                sizes="(min-width: 1024px) 52vw, 92vw"
                className="object-cover"
              />
            </motion.div>
          </div>

          <div className="mx-auto mt-10 max-w-7xl rounded-[2rem] bg-stone-950 px-4 py-10 text-white sm:px-6 lg:rounded-[2.5rem] lg:py-12">
            <div className="grid gap-6 md:grid-cols-3 md:gap-5">
              {brandValues.map((value, index) => (
                <motion.article
                  key={value}
                  className="rounded-[2rem] border border-white/10 bg-white/[0.06] p-6"
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ delay: index * 0.08, duration: 0.5 }}
                >
                  <p className="text-sm text-stone-400">0{index + 1}</p>
                  <h3 className="mt-4 text-xl font-semibold tracking-[-0.03em] sm:text-2xl">{value}</h3>
                </motion.article>
              ))}
            </div>
          </div>

          <div className="mx-auto mt-10 grid max-w-7xl gap-5 lg:grid-cols-[0.7fr_1fr] lg:gap-8">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-stone-500">
              Formulation philosophy
            </p>
            <div className="space-y-4 text-2xl font-semibold leading-tight tracking-[-0.04em] text-stone-900 sm:space-y-5 sm:text-4xl lg:text-5xl">
              <p>Clean does not have to mean plain.</p>
              <p>Luxury does not have to mean loud.</p>
              <p>Ritual does not have to mean complicated.</p>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-stone-950 px-4 py-7 text-white sm:px-6">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 border-t border-white/10 pt-6 text-sm text-stone-400 md:flex-row">
          <p className="font-semibold tracking-[0.28em] text-white uppercase">Drift Cosmetics</p>
          <nav className="flex flex-wrap gap-4">
            <Link href="#brand-story" className="transition hover:text-white">Story</Link>
            <Link href="/ingredients" className="transition hover:text-white">Ingredients</Link>
            <Link href="/shipping-returns" className="transition hover:text-white">Shipping</Link>
            <Link href="/contact" className="transition hover:text-white">Contact</Link>
          </nav>
        </div>
      </footer>
    </div>
  );
}
