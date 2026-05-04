import type { Metadata } from "next";
import PageHero from "@/app/components/PageHero";
import SiteFooter from "@/app/components/SiteFooter";
import SiteHeader from "@/app/components/SiteHeader";

export const metadata: Metadata = {
  title: "Ingredients | Drift Cosmetics",
  description: "Drift Cosmetics ingredient and formulation standards.",
};

const standards = [
  {
    title: "Botanical-led",
    copy: "We center recognizable oils, extracts, and humectants selected for feel, comfort, and ritual value.",
  },
  {
    title: "Skin-feel first",
    copy: "Every formula should absorb beautifully, layer cleanly, and leave hair or skin touchable.",
  },
  {
    title: "Thoughtful exclusions",
    copy: "Launch copy should clearly list any excluded ingredients once final formulas are approved.",
  },
];

export default function IngredientsPage() {
  return (
    <main className="min-h-screen bg-[#f7f1e8] text-stone-950">
      <SiteHeader />
      <PageHero
        eyebrow="Ingredients"
        title="Formulas customers can understand."
        copy="A dedicated standards page helps build trust around what is inside each product, how it works, and what the brand chooses to avoid."
      />
      <section className="px-4 pb-12 sm:px-6 lg:pb-14">
        <div className="mx-auto grid max-w-7xl gap-4 md:grid-cols-3 md:gap-5">
          {standards.map((standard) => (
            <article key={standard.title} className="rounded-[2rem] border border-stone-200 bg-white p-6 shadow-[0_20px_70px_rgba(77,58,38,0.08)]">
              <h2 className="text-2xl font-semibold tracking-[-0.03em]">{standard.title}</h2>
              <p className="mt-4 text-sm leading-7 text-stone-600">{standard.copy}</p>
            </article>
          ))}
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
