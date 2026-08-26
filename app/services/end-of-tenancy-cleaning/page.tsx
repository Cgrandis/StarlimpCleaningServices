"use client";

import { useState } from "react";
import Link from "next/link";
import QuoteModal from "@/app/components/QuoteModal";

interface FAQItem {
  question: string;
  answer: string;
}

const faqs: FAQItem[] = [
  {
    question: "How much does end of tenancy cleaning cost?",
    answer:
      "Our end of tenancy cleans start from £140. The exact price depends on the size and condition of the property — you get a fixed quote upfront, with no hidden extras added on the day.",
  },
  {
    question: "Do you guarantee my deposit back?",
    answer:
      "We guarantee the clean to your letting agent's standard. If your agent flags anything cleaning-related within 7 days, we return and put it right free of charge. We can't control wear, tear or damage — but the cleaning will be inspection-ready.",
  },
  {
    question: "How long does it take?",
    answer:
      "Most cleans take between 3 and 6 hours depending on the size and condition of the property. We don't work to the clock — the job is finished when it passes inspection.",
  },
  {
    question: "Which appliances are included?",
    answer:
      "Oven, hob, extractor, fridge, washing machine and dishwasher are cleaned inside and out as standard. Please defrost freezers before we arrive so we can clean them fully.",
  },
  {
    question: "Can you come at short notice?",
    answer:
      "Often yes — including next-day and weekend slots across most of the cities we cover. Book online or message us on WhatsApp and we'll confirm the soonest available team.",
  },
];

export default function EndOfTenancyCleaningPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <>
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
                7-Day Re-Clean Guarantee Included
              </span>
            </span>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight leading-[1.12] text-balance">
              End of Tenancy Cleaning
            </h1>

            <p className="text-base sm:text-lg lg:text-xl text-slate-600 leading-relaxed text-pretty">
              Professional move-out cleaning tailored to pass strict letting agent and landlord deposit inspections. Fast, reliable, and guaranteed.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-6 pt-2">
              <div className="flex items-center gap-3 bg-slate-50 border border-slate-200/80 px-5 py-3 rounded-2xl w-fit">
                <div>
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                    Starting Price
                  </span>
                  <span className="text-2xl sm:text-3xl font-black text-slate-900 leading-none">
                    £140
                  </span>
                </div>
                <span className="text-xs text-slate-500 font-medium border-l border-slate-200 pl-3">
                  Fixed quote <br />no hidden fees
                </span>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(true)}
                  className="min-h-[48px] bg-blue-600 hover:bg-blue-700 active:bg-blue-800 active:scale-[0.98] text-white font-bold text-base px-8 py-3.5 rounded-xl shadow-md hover:shadow-lg transition-all flex items-center justify-center text-center cursor-pointer"
                >
                  Request a Custom Quote →
                </button>
              </div>
            </div>
          </div>
        </section>

        <section className="mb-12 sm:mb-16">
          <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12 space-y-3">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-600 bg-blue-50 border border-blue-200/80 px-3 py-1 rounded-full inline-block">
              Full Inspection Checklist
            </span>
            <h2 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight text-balance">
              What&apos;s Included as Standard
            </h2>
            <p className="text-base text-slate-600 text-pretty">
              Every end of tenancy clean covers the full agent move-out checklist — no hidden upsells or basic cleaning surcharges.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          
            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/90 shadow-2xs hover:shadow-md transition-shadow">
              <div className="flex items-center gap-3.5 mb-6">
                <div className="w-10 h-10 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-slate-900">Kitchen</h3>
              </div>
              <ul className="space-y-3 text-slate-700 text-sm">
                <li className="flex items-start gap-3">
                  <span className="w-5 h-5 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 text-xs font-black mt-0.5">✓</span>
                  <span>Oven, hob & extractor degreased and polished</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-5 h-5 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 text-xs font-black mt-0.5">✓</span>
                  <span>All white goods cleaned inside & out (fridge, washer, dishwasher)</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-5 h-5 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 text-xs font-black mt-0.5">✓</span>
                  <span>Cupboards and drawers thoroughly wiped inside</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-5 h-5 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 text-xs font-black mt-0.5">✓</span>
                  <span>Sinks, taps & drainers descaled and buffed</span>
                </li>
              </ul>
            </div>

            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/90 shadow-2xs hover:shadow-md transition-shadow">
              <div className="flex items-center gap-3.5 mb-6">
                <div className="w-10 h-10 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-slate-900">Bathrooms</h3>
              </div>
              <ul className="space-y-3 text-slate-700 text-sm">
                <li className="flex items-start gap-3">
                  <span className="w-5 h-5 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 text-xs font-black mt-0.5">✓</span>
                  <span>Heavy limescale removed from showers, baths & sinks</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-5 h-5 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 text-xs font-black mt-0.5">✓</span>
                  <span>Surface mould treated on tiles and shower screens</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-5 h-5 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 text-xs font-black mt-0.5">✓</span>
                  <span>Wall tiles, grout lines & sanitaryware sanitized</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-5 h-5 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 text-xs font-black mt-0.5">✓</span>
                  <span>Mirrors, glass & chrome fittings polished streak-free</span>
                </li>
              </ul>
            </div>

            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/90 shadow-2xs hover:shadow-md transition-shadow">
              <div className="flex items-center gap-3.5 mb-6">
                <div className="w-10 h-10 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-slate-900">Living Spaces</h3>
              </div>
              <ul className="space-y-3 text-slate-700 text-sm">
                <li className="flex items-start gap-3">
                  <span className="w-5 h-5 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 text-xs font-black mt-0.5">✓</span>
                  <span>Carpets thoroughly vacuumed edge-to-edge</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-5 h-5 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 text-xs font-black mt-0.5">✓</span>
                  <span>Internal window glass, frames & sills cleaned</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-5 h-5 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 text-xs font-black mt-0.5">✓</span>
                  <span>Skirting boards, doors, frames & switches wiped</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-5 h-5 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 text-xs font-black mt-0.5">✓</span>
                  <span>Full high-and-low dusting top to bottom</span>
                </li>
              </ul>
            </div>

            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/90 shadow-2xs hover:shadow-md transition-shadow">
              <div className="flex items-center gap-3.5 mb-6">
                <div className="w-10 h-10 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-slate-900">Throughout Property</h3>
              </div>
              <ul className="space-y-3 text-slate-700 text-sm">
                <li className="flex items-start gap-3">
                  <span className="w-5 h-5 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 text-xs font-black mt-0.5">✓</span>
                  <span>All hard flooring vacuumed and damp mopped</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-5 h-5 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 text-xs font-black mt-0.5">✓</span>
                  <span>Light fittings, shades, and picture frames dusted</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-5 h-5 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 text-xs font-black mt-0.5">✓</span>
                  <span>Door handles, switch plates & sockets sanitised</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-5 h-5 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 text-xs font-black mt-0.5">✓</span>
                  <span>Cobweb removal from corners and high ceilings</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        <section className="mb-12 sm:mb-16 bg-gradient-to-r from-amber-50 to-orange-50/60 border border-amber-200/90 rounded-3xl p-6 sm:p-8 flex items-start gap-4">
          <div className="w-10 h-10 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center shrink-0 mt-0.5">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <div>
            <h3 className="text-base font-bold text-amber-950 mb-1">
              Important Pre-Arrival Preparation Notes
            </h3>
            <p className="text-amber-800 text-sm leading-relaxed text-pretty">
              Please ensure freezers are fully defrosted prior to team arrival so we can clean them thoroughly inside. Note that structural or embedded mould inside plaster or sealant lies outside standard scope and requires specialist building restoration.
            </p>
          </div>
        </section>

        <section className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-10 shadow-2xs">
          <div className="max-w-2xl mx-auto text-center mb-8">
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              Frequently Asked Questions
            </h2>
            <p className="text-sm text-slate-500 mt-2">
              Have questions about our deposit-back clean? We have answers.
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
    <QuoteModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  );
}