import type { Metadata } from "next";
import PageHero from "@/app/components/PageHero";
import SiteFooter from "@/app/components/SiteFooter";
import SiteHeader from "@/app/components/SiteHeader";

export const metadata: Metadata = {
  title: "Terms | Drift Cosmetics",
  description: "Drift Cosmetics terms and conditions.",
};

const terms = [
  "Product descriptions, pricing, and availability may change as the storefront evolves.",
  "Customers are responsible for reviewing ingredient information before use.",
  "This placeholder should be replaced with legal-approved ecommerce terms before launch.",
];

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-[#f7f1e8] text-stone-950">
      <SiteHeader />
      <PageHero
        eyebrow="Terms"
        title="Terms for a polished storefront foundation."
        copy="A simple terms page is included so the brand experience feels complete while final legal copy is prepared."
      />
      <section className="px-4 pb-12 sm:px-6 lg:pb-14">
        <div className="mx-auto max-w-3xl rounded-[2.5rem] border border-stone-200 bg-white p-8 shadow-[0_20px_70px_rgba(77,58,38,0.08)]">
          {terms.map((term) => (
            <p key={term} className="border-b border-stone-200 py-6 text-sm leading-7 text-stone-600 last:border-b-0">
              {term}
            </p>
          ))}
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
