"use client";

import { useState } from "react";
import Link from "next/link";

interface FAQItem {
  question: string;
  answer: string;
}

const faqs: FAQItem[] = [
  {
    question: "How long does carpet cleaning take?",
    answer:
      "Usually 2–4 hours for a standard 2-bedroom flat. Drying may take a few more hours depending on ventilation.",
  },
  {
    question: "Do you bring your own machines and products?",
    answer:
      "Yes. Our team arrives fully equipped with professional tools, products and machines, so you don’t need to provide anything on site.",
  },
  {
    question: "Is the service safe for pets and children?",
    answer:
      "Absolutely. We only use non-toxic, biodegradable detergents that are completely safe once dry.",
  },
  {
    question: "Do you offer a guarantee?",
    answer:
      "Yes. When you book directly with CMH Cleaning, you’re covered by our 7-Day Satisfaction Guarantee — if something isn’t perfect, we’ll return free of charge.",
  },
  {
    question: "Do you also clean sofas, mattresses and rugs?",
    answer:
      "Yes — you can book upholstery, mattress and rug cleaning together for the same visit at a discounted rate.",
  },
  {
    question: "Can you remove tough stains or odours?",
    answer:
      "Yes, our trained technicians use specialist stain-removal treatments and deodorising products to eliminate deep-set stains and unpleasant smells.",
  },
];

const highlights = [
  "Best price-quality ratio",
  "Professional vetted cleaners",
  "Same-day & weekend slots",
  "Upholstery & mattress add-ons",
];

const pricingItems = [
  { item: "Bedroom", detail: "Up to 22 sq.m.", price: "From £40" },
  { item: "Lounge / Dining room", detail: "Standard size (13 x 13 ft)", price: "From £45" },
  { item: "Through Lounge", detail: "Large size (27 x 12 ft)", price: "From £55" },
  { item: "Hallway", detail: "Standard area (11 x 4 ft)", price: "From £30" },
  { item: "Staircase", detail: "Up to 14 steps", price: "From £50" },
  { item: "Small Rug", detail: "Up to 4 sq.m.", price: "From £32" },
  { item: "Medium Rug", detail: "Standard area", price: "From £35" },
  { item: "Mattress Deep Clean", detail: "Single or Double", price: "From £45" },
];

export default function CarpetCleaningPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <main className="min-h-screen bg-slate-50 text-slate-800 font-sans pb-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-6 sm:pt-8">
        
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-slate-600 hover:text-blue-600 active:text-blue-700 transition-colors mb-6 group"
        >
          <span className="group-hover:-translate-x-1 transition-transform">←</span>
          <span>Back to All Services</span>
        </Link>

        <section className="relative overflow-hidden bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-10 lg:p-12 shadow-sm mb-12 sm:mb-16">
          <div className="absolute -top-24 -right-24 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl -z-0 pointer-events-none" />

          <div className="relative z-10 max-w-3xl space-y-4 sm:space-y-6">
            <span className="inline-flex items-center gap-2 bg-blue-50 border border-blue-200/80 px-3.5 py-1.5 rounded-full">
              <span className="w-2 h-2 rounded-full bg-blue-600 animate-pulse" />
              <span className="text-xs font-bold text-blue-800 uppercase tracking-wider">
                Homes & Businesses
              </span>
            </span>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight leading-[1.12] text-balance">
              Professional Carpet Cleaning
            </h1>

            <p className="text-base sm:text-lg lg:text-xl text-slate-600 leading-relaxed text-pretty">
              Keeping carpets clean is key to a healthier home. Carpets act as natural air filters, trapping dust, allergens, and bacteria deep inside their fibers that standard vacuums miss.
            </p>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed text-pretty">
              Our extraction cleaning removes deep-seated dirt, odours, and stubborn stains using non-toxic, eco-friendly formulas that leave your carpets fresh, soft, and sanitized.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
              <a
                href="#pricing"
                className="min-h-[48px] bg-blue-600 hover:bg-blue-700 active:bg-blue-800 active:scale-[0.98] text-white font-bold text-base px-8 py-3.5 rounded-xl shadow-md hover:shadow-lg transition-all flex items-center justify-center text-center"
              >
                View Pricing Below ↓
              </a>
              <span className="inline-flex items-center justify-center gap-2 text-xs font-semibold text-slate-500 bg-slate-50 border border-slate-200/80 px-4 py-3 rounded-xl">
                <svg className="w-4 h-4 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                100% Non-Toxic & Pet Safe
              </span>
            </div>
          </div>
        </section>

        <section className="mb-12 sm:mb-16">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {highlights.map((highlight, idx) => (
              <div
                key={idx}
                className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-2xs hover:shadow-md transition-all flex items-center gap-4"
              >
                <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 font-black">
                  ✓
                </div>
                <span className="text-slate-900 text-sm font-bold leading-snug">
                  {highlight}
                </span>
              </div>
            ))}
          </div>
        </section>

        <section id="pricing" className="mb-12 sm:mb-16">
          <div className="text-center max-w-3xl mx-auto mb-10 space-y-3">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-600 bg-blue-50 border border-blue-200/80 px-3 py-1 rounded-full inline-block">
              Clear & Honest Rates
            </span>
            <h2 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight">
              Carpet Cleaning Pricing
            </h2>
            <p className="text-base text-slate-600">
              Transparent, fixed pricing based on room size — no hidden surcharges.
            </p>
          </div>

          <div className="bg-white rounded-3xl border border-slate-200/90 shadow-2xs overflow-hidden max-w-4xl mx-auto">
            <div className="divide-y divide-slate-100">
              {pricingItems.map((row, index) => (
                <div
                  key={index}
                  className="flex flex-col sm:flex-row sm:items-center justify-between px-6 py-4 sm:py-5 hover:bg-slate-50/80 transition-colors gap-1 sm:gap-4"
                >
                  <div>
                    <span className="text-slate-900 font-bold text-base block">
                      {row.item}
                    </span>
                    <span className="text-xs font-medium text-slate-400">
                      {row.detail}
                    </span>
                  </div>
                  <span className="text-blue-600 font-black text-base sm:text-lg bg-blue-50/80 border border-blue-100 px-3 py-1 rounded-xl w-fit sm:w-auto">
                    {row.price}
                  </span>
                </div>
              ))}
            </div>

            <div className="bg-slate-50/80 border-t border-slate-100 p-4 text-center">
              <p className="text-xs text-slate-500 font-medium italic">
                Note: Standard minimum call-out fees apply. Contact us for a precise personalized quote based on your post-code.
              </p>
            </div>
          </div>
        </section>

        <section className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-10 shadow-2xs">
          <div className="max-w-2xl mx-auto text-center mb-8">
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              Frequently Asked Questions
            </h2>
            <p className="text-sm text-slate-500 mt-2">
              Everything you need to know about our carpet cleaning service.
            </p>
          </div>

          <div className="divide-y divide-slate-100 max-w-3xl mx-auto">
            {faqs.map((faq, index) => (
              <div key={index} className="py-4">
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full flex justify-between items-center text-left text-slate-900 font-bold py-2 hover:text-blue-600 transition-colors gap-4"
                >
                  <span className="text-base">{faq.question}</span>
                  <span className="w-7 h-7 rounded-full bg-slate-100 text-slate-600 flex items-center justify-center shrink-0 text-base font-bold">
                    {openFaq === index ? "−" : "+"}
                  </span>
                </button>
                {openFaq === index && (
                  <p className="mt-2 text-slate-600 text-sm leading-relaxed text-pretty pl-1 animate-fade-in-up">
                    {faq.answer}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}