"use client";

import { useState } from "react";
import Link from "next/link";

interface FAQItem {
  question: string;
  answer: string;
}

const faqs: FAQItem[] = [
  {
    question: "How long does a move in / move out clean take?",
    answer:
      "It depends on the size and condition of the property. A 1–2 bedroom flat usually takes 4–6 hours, while larger houses may take most of the day. We always send a team large enough to finish efficiently without compromising quality.",
  },
  {
    question: "Do I need to be at the property during the clean?",
    answer:
      "No — you don’t have to be present. Many clients give us access via keys, agents or codes. We can send you photo updates and will notify you when the clean is complete.",
  },
  {
    question: "Do you bring your own cleaning supplies and equipment?",
    answer:
      "Yes. Our team arrives fully equipped with professional tools, products and machines, so you don’t need to provide anything on site.",
  },
  {
    question: "What does a move in / move out clean include?",
    answer:
      "It’s a complete top-to-bottom deep clean of all rooms, appliances, and surfaces — including internal windows, doors, skirting boards, switches, kitchen cupboards, oven, fridge, and bathrooms. We follow an agency-approved checklist to ensure the property is ready for the next tenant or your family to move in.",
  },
  {
    question: "Are appliances included in the clean?",
    answer:
      "Yes — we clean oven, hob, extractor fan, fridge/freezer, microwave, and dishwasher inside and out, unless stated otherwise. Please ensure appliances are unplugged and defrosted before the clean.",
  },
  {
    question: "Do you offer a guarantee?",
    answer:
      "Yes — if you’re not satisfied, contact us within 24 hours and we’ll return to fix any missed areas free of charge. Your satisfaction matters to us.",
  },
  {
    question: "Can you clean carpets and upholstery too?",
    answer:
      "Yes — carpet and upholstery cleaning can be added as an optional extra if needed. Just mention it when requesting your quote.",
  },
  {
    question: "How much does move in / move out cleaning cost?",
    answer:
      "Pricing depends on your property size and specific requirements. Studio flats start from £170, and we provide fixed quotes — all equipment, products, and labour included. No hidden fees.",
  },
];

const highlights = [
  "Best price-quality ratio",
  "Professional vetted cleaners",
  "Same-day & weekend slots",
  "Key collection available",
];

const pricingItems = [
  { item: "Studio Flat", price: "From £170" },
  { item: "1 Bedroom 1 Bathroom", price: "From £235" },
  { item: "2 Bedroom 1 Bathroom", price: "From £260" },
  { item: "3 Bedroom 1 Bathroom", price: "From £300" },
  { item: "4 Bedroom 1 Bathroom", price: "From £420" },
  { item: "5 Bedroom 1 Bathroom", price: "From £500" },
];

export default function MoveInMoveOutCleaningPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <main className="min-h-screen bg-slate-50 text-slate-800 font-sans pb-20">
    
      <div className="max-w-5xl mx-auto px-6 pt-8">
        <Link
          href="/"
          className="text-sm font-medium text-blue-600 hover:underline mb-6 inline-block"
        >
          ← Back to All Services
        </Link>

        <section className="bg-white rounded-2xl border border-slate-200 p-8 md:p-12 shadow-sm mb-12">
          <div className="max-w-3xl">
            <span className="inline-block bg-blue-100 text-blue-700 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full mb-4">
              7-Day Guarantee Included
            </span>
            <h1 className="text-3xl md:text-5xl font-extrabold text-slate-900 tracking-tight mb-4">
              Professional Move In / Move Out Cleaning
            </h1>
            <p className="text-lg text-slate-600 mb-6 leading-relaxed">
              Moving house is stressful — cleaning shouldn’t be. Dust, stains, and old odours can make a bad impression when leaving — or spoil the feeling of a fresh start when arriving.
            </p>
            <p className="text-base text-slate-600 mb-8 leading-relaxed">
              Our specialist moving-home cleaners use professional-grade equipment and eco-friendly products to deep-clean every corner: kitchens, bathrooms, floors, and inside appliances. Whether you’re moving out or moving in, CMH Cleaning guarantees your property will be left spotless, hygienic and inspection-ready.
            </p>
            <div className="flex flex-wrap items-center gap-6">
              <a
                href="#pricing"
                className="bg-blue-600 text-white font-semibold px-6 py-3 rounded-xl hover:bg-blue-700 transition shadow-md"
              >
                View Pricing Below
              </a>
              <span className="text-sm text-slate-500 font-medium">
                Key Collection Available
              </span>
            </div>
          </div>
        </section>

        <section className="mb-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {highlights.map((highlight, idx) => (
              <div
                key={idx}
                className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex items-center gap-3"
              >
                <span className="text-blue-600 font-bold text-xl">✓</span>
                <span className="text-slate-800 text-sm font-semibold">
                  {highlight}
                </span>
              </div>
            ))}
          </div>
        </section>

        <section id="pricing" className="mb-12">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <h2 className="text-2xl md:text-3xl font-bold text-slate-900">
              Move In / Move Out Cleaning Prices
            </h2>
            <p className="text-slate-600 mt-2">
              We offer transparent pricing based on property size and cleaning needs.
            </p>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden max-w-3xl mx-auto">
            <div className="divide-y divide-slate-100">
              {pricingItems.map((row, index) => (
                <div
                  key={index}
                  className="flex justify-between items-center px-6 py-4 hover:bg-slate-50 transition"
                >
                  <span className="text-slate-800 font-medium text-sm md:text-base">
                    {row.item}
                  </span>
                  <span className="text-blue-600 font-bold text-sm md:text-base">
                    {row.price}
                  </span>
                </div>
              ))}
            </div>
            <div className="bg-slate-50 border-t border-slate-200 p-4 text-center">
              <p className="text-xs text-slate-500 italic">
                Note: Prices may vary depending on your location, please contact us for a personalized quote.
              </p>
            </div>
          </div>
        </section>

        <section className="mb-12">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="text-2xl md:text-3xl font-bold text-slate-900">
              Move In / Move Out Cleaning Checklist
            </h2>
            <p className="text-slate-600 mt-2">
              Our cleaners follow a detailed checklist so nothing is missed. From ceilings to skirting boards, every surface is left clean, safe and ready to use — so you can move with peace of mind.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">          
            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
              <div className="flex items-center gap-3 mb-4">
                <span className="text-2xl">🏠</span>
                <h3 className="text-xl font-bold text-slate-900">General Areas</h3>
              </div>
              <ul className="space-y-2 text-slate-700 text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 font-bold">✓</span> Remove dust & cobwebs from all reachable surfaces
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 font-bold">✓</span> Clean skirting boards, doors, frames & handles
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 font-bold">✓</span> Wipe switches, sockets & radiators
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 font-bold">✓</span> Clean internal windows, sills & frames
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 font-bold">✓</span> High-level dusting & cobweb removal
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 font-bold">✓</span> Vacuum & mop all floors (carpet, tile, wood, laminate)
                </li>
              </ul>
            </div>

            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
              <div className="flex items-center gap-3 mb-4">
                <span className="text-2xl">🍳</span>
                <h3 className="text-xl font-bold text-slate-900">Kitchens</h3>
              </div>
              <ul className="space-y-2 text-slate-700 text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 font-bold">✓</span> Clean cupboards inside & out
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 font-bold">✓</span> Degrease and polish worktops & splashbacks
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 font-bold">✓</span> Sanitise sink & taps
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 font-bold">✓</span> Clean oven, hob, extractor, fridge & freezer (interior & exterior)
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 font-bold">✓</span> Wipe tiles and appliance fronts
                </li>
              </ul>
            </div>

            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
              <div className="flex items-center gap-3 mb-4">
                <span className="text-2xl">🚿</span>
                <h3 className="text-xl font-bold text-slate-900">Bathrooms</h3>
              </div>
              <ul className="space-y-2 text-slate-700 text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 font-bold">✓</span> Remove limescale and soap residue
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 font-bold">✓</span> Clean toilets, sinks, showers & bathtubs
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 font-bold">✓</span> Polish mirrors and chrome fixtures
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 font-bold">✓</span> Mop and disinfect floors
                </li>
              </ul>
            </div>

            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
              <div className="flex items-center gap-3 mb-4">
                <span className="text-2xl">✨</span>
                <h3 className="text-xl font-bold text-slate-900">Final Detailing</h3>
              </div>
              <ul className="space-y-2 text-slate-700 text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 font-bold">✓</span> Dust furniture and light fittings
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 font-bold">✓</span> Clean doors and handles
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 font-bold">✓</span> Polish glass and mirrors
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 font-bold">✓</span> Remove any remaining smudges or marks
                </li>
              </ul>
            </div>
          </div>
        </section>

        <section className="bg-white rounded-2xl border border-slate-200 p-8 shadow-sm">
          <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-6 text-center">
            Frequently Asked Questions
          </h2>
          <div className="divide-y divide-slate-200">
            {faqs.map((faq, index) => (
              <div key={index} className="py-4">
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full flex justify-between items-center text-left text-slate-900 font-semibold py-2 hover:text-blue-600 transition"
                >
                  <span>{faq.question}</span>
                  <span className="text-xl ml-4">
                    {openFaq === index ? "−" : "+"}
                  </span>
                </button>
                {openFaq === index && (
                  <p className="mt-2 text-slate-600 text-sm leading-relaxed pl-1">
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