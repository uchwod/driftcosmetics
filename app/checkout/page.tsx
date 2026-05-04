import type { Metadata } from "next";
import Link from "next/link";
import SiteFooter from "@/app/components/SiteFooter";
import SiteHeader from "@/app/components/SiteHeader";

export const metadata: Metadata = {
  title: "Checkout | Drift Cosmetics",
  description: "Complete your Drift Cosmetics checkout.",
};

const fields = ["Email", "First name", "Last name", "Address", "City", "Postcode"];

export default function CheckoutPage() {
  return (
    <main className="min-h-screen bg-[#f7f1e8] text-stone-950">
      <SiteHeader />
      <section className="px-4 py-10 sm:px-6 lg:py-14">
        <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-[1fr_420px]">
          <div className="rounded-[2rem] border border-white/70 bg-white/80 p-5 shadow-[0_24px_90px_rgba(77,58,38,0.1)] backdrop-blur-xl sm:rounded-[2.5rem] sm:p-7">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-stone-500">
              Secure checkout
            </p>
            <h1 className="mt-3 text-3xl font-semibold tracking-[-0.06em] sm:text-5xl">
              Delivery details.
            </h1>
            <form className="mt-6 grid gap-4 sm:grid-cols-2">
              {fields.map((field) => (
                <label key={field} className={field === "Address" ? "sm:col-span-2" : ""}>
                  <span className="text-xs font-semibold uppercase tracking-[0.2em] text-stone-500">
                    {field}
                  </span>
                  <input
                    className="mt-2 w-full rounded-2xl border border-stone-200 bg-[#f8f3eb] px-4 py-3 outline-none transition focus:border-stone-500"
                    placeholder={field}
                  />
                </label>
              ))}
              <label className="sm:col-span-2">
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-stone-500">
                  Payment
                </span>
                <input
                  className="mt-2 w-full rounded-2xl border border-stone-200 bg-[#f8f3eb] px-4 py-3 outline-none transition focus:border-stone-500"
                  placeholder="Card number"
                />
              </label>
            </form>
            <button className="mt-6 w-full rounded-full bg-stone-950 px-6 py-3.5 text-sm font-semibold uppercase tracking-[0.22em] text-white transition hover:bg-stone-800">
              Place order
            </button>
          </div>

          <aside className="h-fit rounded-[2rem] bg-stone-950 p-5 text-white sm:rounded-[2.5rem] sm:p-6">
            <h2 className="text-xl font-semibold tracking-[-0.03em] sm:text-2xl">Drift care promise</h2>
            <div className="mt-4 space-y-4 text-sm leading-7 text-stone-300">
              <p>Free shipping over $75 and carbon-conscious packaging.</p>
              <p>Returns accepted within 30 days on unopened products.</p>
              <p>Need help? Visit support before placing your order.</p>
            </div>
            <Link
              href="/shipping-returns"
              className="mt-8 inline-flex rounded-full border border-white/20 px-5 py-3 text-xs font-semibold uppercase tracking-[0.2em] transition hover:bg-white hover:text-stone-950"
            >
              Shipping details
            </Link>
          </aside>
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
