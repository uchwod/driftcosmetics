import type { Metadata } from "next";
import PageHero from "@/app/components/PageHero";
import SiteFooter from "@/app/components/SiteFooter";
import SiteHeader from "@/app/components/SiteHeader";

export const metadata: Metadata = {
  title: "Shipping & Returns | Drift Cosmetics",
  description: "Shipping, delivery, return, and exchange information for Drift Cosmetics.",
};

const policies = [
  {
    title: "Shipping",
    copy: "Orders process within 1-2 business days. Standard delivery typically arrives within 3-5 business days after dispatch.",
  },
  {
    title: "Free delivery",
    copy: "Complimentary standard shipping is available on orders over $75 before taxes and discounts.",
  },
  {
    title: "Returns",
    copy: "Unopened products may be returned within 30 days. Opened cosmetics cannot be returned for hygiene and safety reasons.",
  },
  {
    title: "Damaged orders",
    copy: "If your order arrives damaged, contact support within 72 hours with photos of the packaging and product.",
  },
];

export default function ShippingReturnsPage() {
  return (
    <main className="min-h-screen bg-[#f7f1e8] text-stone-950">
      <SiteHeader />
      <PageHero
        eyebrow="Shipping & returns"
        title="Clear policies, no fine-print fog."
        copy="Everything customers need before they place an order: processing windows, delivery estimates, returns, exchanges, and damaged parcel support."
      />
      <section className="px-4 pb-12 sm:px-6 lg:pb-14">
        <div className="mx-auto grid max-w-7xl gap-4 md:grid-cols-2 md:gap-5">
          {policies.map((policy) => (
            <article key={policy.title} className="rounded-[2rem] border border-stone-200 bg-white p-6 shadow-[0_20px_70px_rgba(77,58,38,0.08)]">
              <h2 className="text-2xl font-semibold tracking-[-0.03em]">{policy.title}</h2>
              <p className="mt-4 text-sm leading-7 text-stone-600">{policy.copy}</p>
            </article>
          ))}
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
