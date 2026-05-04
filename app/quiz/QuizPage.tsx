"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import SiteFooter from "@/app/components/SiteFooter";
import SiteHeader from "@/app/components/SiteHeader";
import { products } from "@/app/product-data";

const questions = [
  {
    label: "What are you shopping for first?",
    options: ["Hair softness", "Body glow", "Scent layering"],
  },
  {
    label: "How should the ritual feel?",
    options: ["Deeply restorative", "Fast and fresh", "Gift-worthy"],
  },
  {
    label: "Pick a texture.",
    options: ["Cream", "Oil", "Mist"],
  },
];

export default function QuizPage() {
  const [answers, setAnswers] = useState<string[]>([]);

  const recommendation = useMemo(() => {
    if (answers.includes("Scent layering") || answers.includes("Oil")) {
      return products.find((product) => product.slug === "body-mist-bath-oil") ?? products[0];
    }

    if (answers.includes("Gift-worthy")) {
      return products.find((product) => product.slug === "curated-selection-gift") ?? products[0];
    }

    if (answers.includes("Fast and fresh") || answers.includes("Mist")) {
      return products.find((product) => product.slug === "glow-mist-facial-scrub") ?? products[0];
    }

    return products.find((product) => product.slug === "deep-hydration-set") ?? products[0];
  }, [answers]);

  return (
    <main className="min-h-screen bg-[#f7f1e8] text-stone-950">
      <SiteHeader />
      <section className="px-4 py-10 sm:px-6 lg:py-14">
        <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-[0.95fr_1.05fr] lg:gap-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-stone-500">
              Ritual quiz
            </p>
            <h1 className="mt-3 text-4xl font-semibold tracking-[-0.06em] sm:text-6xl">
              Find your Drift routine.
            </h1>
            <p className="mt-4 max-w-xl text-base leading-7 text-stone-700 sm:text-lg sm:leading-8">
              Answer three quick prompts and we will suggest the product ritual
              that best matches your mood.
            </p>

            <div className="mt-6 space-y-4">
              {questions.map((question, questionIndex) => (
                <div key={question.label} className="rounded-[2rem] border border-stone-200 bg-white p-5">
                  <h2 className="font-semibold">{question.label}</h2>
                  <div className="mt-4 flex flex-wrap gap-3">
                    {question.options.map((option) => {
                      const selected = answers[questionIndex] === option;

                      return (
                        <button
                          key={option}
                          onClick={() =>
                            setAnswers((current) => {
                              const next = [...current];
                              next[questionIndex] = option;
                              return next;
                            })
                          }
                          className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                            selected
                              ? "bg-stone-950 text-white"
                              : "bg-[#f5eee4] text-stone-700 hover:bg-stone-200"
                          }`}
                        >
                          {option}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <motion.aside
            className="h-fit rounded-[3rem] border border-white/70 bg-white/80 p-5 shadow-[0_24px_90px_rgba(77,58,38,0.1)] backdrop-blur-xl"
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="relative aspect-square overflow-hidden rounded-[2.2rem] bg-stone-100">
              <Image
                src={recommendation.image}
                alt={recommendation.name}
                fill
                priority
                sizes="(min-width: 1024px) 48vw, 92vw"
                className="object-cover"
              />
            </div>
            <div className="p-4">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-stone-500">
                Your recommendation
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-[-0.04em]">
                {recommendation.name}
              </h2>
              <p className="mt-3 text-sm leading-7 text-stone-600">{recommendation.detail}</p>
              <Link
                href={`/products/${recommendation.slug}`}
                className="mt-6 flex justify-center rounded-full bg-stone-950 px-5 py-3 text-xs font-semibold uppercase tracking-[0.22em] text-white transition hover:bg-stone-800"
              >
                View ritual
              </Link>
            </div>
          </motion.aside>
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
