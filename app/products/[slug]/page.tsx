import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import SiteFooter from "@/app/components/SiteFooter";
import SiteHeader from "@/app/components/SiteHeader";
import { products } from "@/app/product-data";

type ProductPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = products.find((item) => item.slug === slug);

  if (!product) {
    return { title: "Product | Drift Cosmetics" };
  }

  return {
    title: `${product.name} | Drift Cosmetics`,
    description: product.description,
  };
}

export default async function ProductDetailPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = products.find((item) => item.slug === slug);

  if (!product) {
    notFound();
  }

  const related = products.filter((item) => item.slug !== product.slug).slice(0, 3);

  return (
    <main className="min-h-screen bg-[#f7f1e8] text-stone-950">
      <SiteHeader />
      <section className="px-4 py-10 sm:px-6 lg:py-14">
        <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-[1fr_0.9fr] lg:items-start lg:gap-8">
          <div
            className={`relative min-h-[420px] overflow-hidden rounded-[2rem] border border-white/60 bg-stone-100 shadow-[0_40px_110px_rgba(80,61,39,0.2)] sm:min-h-[480px] lg:min-h-[560px] lg:rounded-[3rem] ${
              product.slug === "lumiere-milk-beauty-bar" ? "lg:min-h-[600px]" : ""
            }`}
          >
            <Image
              src={product.image}
              alt={product.name}
              fill
              priority
              sizes="(min-width: 1024px) 55vw, 92vw"
              className={
                product.slug === "lumiere-milk-beauty-bar"
                  ? "object-contain object-center p-5 sm:p-8 lg:p-10"
                  : "object-cover"
              }
            />
          </div>

          <div className="rounded-[2rem] border border-white/70 bg-white/75 p-5 shadow-[0_24px_90px_rgba(77,58,38,0.1)] backdrop-blur-xl sm:rounded-[3rem] sm:p-7 lg:p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-stone-500">
              {product.category}
            </p>
            <h1 className="mt-3 text-3xl font-semibold tracking-[-0.06em] sm:text-5xl">
              {product.name}
            </h1>
            <p className="mt-3 text-base leading-7 text-stone-700 sm:text-lg sm:leading-8">{product.description}</p>
            <div className="mt-5 flex flex-wrap items-center gap-2 sm:gap-3">
              <span className="rounded-full bg-stone-950 px-5 py-2 text-sm font-semibold text-white">
                {product.price}
              </span>
              <span className="rounded-full bg-stone-100 px-5 py-2 text-sm font-semibold text-stone-700">
                {product.size}
              </span>
            </div>
            <Link
              href="/cart"
              className="mt-6 flex w-full justify-center rounded-full bg-stone-950 px-6 py-3.5 text-sm font-semibold uppercase tracking-[0.22em] text-white transition hover:bg-stone-800"
            >
              Add to bag
            </Link>

            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <div>
                <h2 className="text-sm font-semibold uppercase tracking-[0.24em]">
                  Benefits
                </h2>
                <ul className="mt-4 space-y-3 text-sm text-stone-600">
                  {product.benefits.map((benefit) => (
                    <li key={benefit}>+ {benefit}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h2 className="text-sm font-semibold uppercase tracking-[0.24em]">
                  Key ingredients
                </h2>
                <ul className="mt-4 space-y-3 text-sm text-stone-600">
                  {product.ingredients.map((ingredient) => (
                    <li key={ingredient}>+ {ingredient}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-6 rounded-[2rem] bg-[#f5eee4] p-5 sm:p-6">
              <h2 className="text-sm font-semibold uppercase tracking-[0.24em]">
                How to use
              </h2>
              <p className="mt-3 text-sm leading-7 text-stone-600">{product.howToUse}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 pb-12 sm:px-6 lg:pb-14">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-2xl font-semibold tracking-[-0.04em] sm:text-3xl">Complete the ritual</h2>
          <div className="mt-5 grid gap-4 md:grid-cols-3 md:gap-5">
            {related.map((item) => (
              <Link
                key={item.slug}
                href={`/products/${item.slug}`}
                className="group rounded-[2rem] border border-stone-200 bg-white p-3 shadow-[0_20px_70px_rgba(77,58,38,0.08)]"
              >
                <div className="relative aspect-square overflow-hidden rounded-[1.5rem] bg-stone-100">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    sizes="(min-width: 768px) 32vw, 92vw"
                    className="object-cover transition duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="p-3">
                  <p className="text-xs uppercase tracking-[0.22em] text-stone-500">
                    {item.category}
                  </p>
                  <h3 className="mt-2 font-semibold">{item.name}</h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
