import type { Metadata } from "next";
import PageHero from "@/app/components/PageHero";
import SiteFooter from "@/app/components/SiteFooter";
import SiteHeader from "@/app/components/SiteHeader";

export const metadata: Metadata = {
  title: "Privacy Policy | Drift Cosmetics",
  description: "Drift Cosmetics privacy policy.",
};

const sections = [
  "We collect information needed to process orders, provide support, and improve the shopping experience.",
  "Payment details should be handled by a secure payment provider when checkout is connected.",
  "Customers can request access, correction, or deletion of personal information by contacting support.",
];

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-[#f7f1e8] text-stone-950">
      <SiteHeader />
      <PageHero
        eyebrow="Privacy"
        title="A plain-language privacy placeholder."
        copy="This page gives the storefront a professional policy surface. Replace with legal-approved language before launch."
      />
      <section className="px-4 pb-12 sm:px-6 lg:pb-14">
        <div className="mx-auto max-w-3xl rounded-[2.5rem] border border-stone-200 bg-white p-8 shadow-[0_20px_70px_rgba(77,58,38,0.08)]">
          {sections.map((section) => (
            <p key={section} className="border-b border-stone-200 py-6 text-sm leading-7 text-stone-600 last:border-b-0">
              {section}
            </p>
          ))}
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
