import type { Metadata } from "next";
import PageHero from "@/app/components/PageHero";
import SiteFooter from "@/app/components/SiteFooter";
import SiteHeader from "@/app/components/SiteHeader";

export const metadata: Metadata = {
  title: "Contact | Drift Cosmetics",
  description: "Contact Drift Cosmetics for order support, product help, and partnership inquiries.",
};

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-[#f7f1e8] text-stone-950">
      <SiteHeader />
      <PageHero
        eyebrow="Contact"
        title="Support that feels as considered as the formulas."
        copy="Use this page for order questions, wholesale inquiries, ingredient help, and press requests."
      />
      <section className="px-4 pb-12 sm:px-6 lg:pb-14">
        <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-[1fr_420px]">
          <form className="grid gap-4 rounded-[2.5rem] border border-white/70 bg-white/80 p-6 shadow-[0_24px_90px_rgba(77,58,38,0.1)] backdrop-blur-xl sm:p-10">
            {["Name", "Email", "Order number"].map((field) => (
              <label key={field}>
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-stone-500">
                  {field}
                </span>
                <input className="mt-2 w-full rounded-2xl border border-stone-200 bg-[#f8f3eb] px-4 py-3 outline-none transition focus:border-stone-500" />
              </label>
            ))}
            <label>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-stone-500">
                Message
              </span>
              <textarea className="mt-2 min-h-40 w-full rounded-2xl border border-stone-200 bg-[#f8f3eb] px-4 py-3 outline-none transition focus:border-stone-500" />
            </label>
            <button className="rounded-full bg-stone-950 px-6 py-4 text-sm font-semibold uppercase tracking-[0.22em] text-white transition hover:bg-stone-800">
              Send message
            </button>
          </form>
          <aside className="h-fit rounded-[2.5rem] bg-stone-950 p-8 text-white">
            <h2 className="text-2xl font-semibold tracking-[-0.03em]">Support hours</h2>
            <p className="mt-5 text-sm leading-7 text-stone-300">
              Monday to Friday, 9am-5pm. Most messages receive a reply within
              one business day.
            </p>
            <p className="mt-8 text-sm font-semibold uppercase tracking-[0.22em] text-stone-400">
              hello@driftcosmetics.com
            </p>
          </aside>
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
