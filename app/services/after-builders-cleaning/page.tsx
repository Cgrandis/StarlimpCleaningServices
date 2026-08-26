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
    question: "How much does after builders cleaning cost?",
    answer:
      "It depends on the size of the property and how much residue the works left behind — a light dust-off after a bathroom fit-out is a very different job from a full refurbishment with plaster and paint on every surface. Send us photos on WhatsApp and we'll come back with a fixed price the same day.",
  },
  {
    question: "How long does an after builders clean take?",
    answer:
      "A small flat typically takes four to six hours. A larger house or a heavily dusted refurbishment can take a full day, sometimes with a bigger team. We confirm the expected time with your quote so you can plan the handover.",
  },
  {
    question: "Is it safe on brand-new surfaces?",
    answer:
      "Yes. We use non-abrasive methods and products chosen for the finish — fresh paint, natural stone, engineered flooring and unsealed grout all need different handling. Tell us what's been installed and we'll plan around it.",
  },
  {
    question: "Do you bring your own equipment?",
    answer:
      "Always. Teams arrive with commercial vacuums, HEPA filtration, materials and everything else needed. Nothing has to be provided on site — useful when the property has no water or power connected yet.",
  },
  {
    question: "Can you come at short notice?",
    answer:
      "Usually, yes. Building work overruns and handover dates don't move, so we hold short-notice and weekend slots. WhatsApp is the fastest way to check availability.",
  },
  {
    question: "Do I need to be there?",
    answer:
      "No. Most of our after builders work is done in empty properties. We can collect keys from you, an agent or a site manager, and send photos when the clean is finished.",
  },
  {
    question: "Do you clean windows?",
    answer:
      "Internal glass, frames, handles, tracks and sills are included, along with paint splashes and sticky residue on the glass. External window cleaning is available as an add-on.",
  },
  {
    question: "Can you remove building waste?",
    answer:
      "We collect and bag loose debris as part of the clean. Removing rubble, packaging or larger waste from site is available as an add-on — mention it when you request your quote so we bring the right vehicle.",
  },
  {
    question: "What if something is missed?",
    answer:
      "We offer a 7-day re-clean guarantee. If anything has been missed, contact us within seven days and we return to put it right free of charge.",
  },
  {
    question: "Are you insured?",
    answer:
      "Yes — We hold £10 million public liability insurance.",
  },
];

const removals = [
  {
    number: "01",
    title: "Plaster & gypsum dust",
    description:
      "Lifted from walls, ceilings, skirting, window tracks and radiator fins — not just the surfaces you can see.",
  },
  {
    number: "02",
    title: "Paint splashes & overspray",
    description:
      "Removed from glass, tiles, handles, sockets and flooring without damaging the new finish underneath.",
  },
  {
    number: "03",
    title: "Silicone & adhesive residue",
    description:
      "Sealant smears around baths, worktops and shower screens, plus tape marks and sticker glue on new units.",
  },
  {
    number: "04",
    title: "Grout haze & cement film",
    description:
      "The cloudy layer left on new tiling and stone that only shows once the light hits it.",
  },
  {
    number: "05",
    title: "Protective film & labels",
    description:
      "Peeled from appliances, glazing and sanitaryware, with the adhesive line cleaned off properly.",
  },
];

const addOns = [
  "Carpet steam cleaning",
  "Upholstery cleaning",
  "External window cleaning",
  "Oven deep clean",
  "Balcony & terrace",
  "Waste and debris removal",
  "Second visit after snagging",
];

export default function AfterBuildersCleaningPage() {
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
                  Post-Construction Specialists
                </span>
              </span>

              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight leading-[1.12] text-balance">
                After Builders Cleaning
              </h1>

              <p className="text-base sm:text-lg lg:text-xl text-slate-600 leading-relaxed text-pretty">
                Specialized deep cleaning to remove fine plaster dust, paint overspray, silicone residue, and grout haze safely from brand-new finishes.
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(true)}
                  className="min-h-[48px] bg-blue-600 hover:bg-blue-700 active:bg-blue-800 active:scale-[0.98] text-white font-bold text-base px-8 py-3.5 rounded-xl shadow-md hover:shadow-lg transition-all flex items-center justify-center text-center cursor-pointer"
                >
                  Request a Custom Quote →
                </button>
                <span className="inline-flex items-center justify-center gap-2 text-xs font-semibold text-slate-500 bg-slate-50 border border-slate-200/80 px-4 py-3 rounded-xl">
                  <svg className="w-4 h-4 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                  Protected by £10M Public Liability
                </span>
              </div>
            </div>
          </section>

          <section className="mb-12 sm:mb-16">
            {/* Highlight Banner */}
            <div className="relative overflow-hidden bg-slate-900 text-white p-8 sm:p-10 rounded-3xl mb-10 shadow-md">
              <div className="relative z-10 max-w-3xl space-y-3">
                <span className="text-xs font-bold uppercase tracking-wider text-blue-400 bg-blue-950/80 border border-blue-800/80 px-3 py-1 rounded-full inline-block">
                  Technical Knowledge
                </span>
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white tracking-tight">
                  Builders dust isn&apos;t normal dust
                </h2>
                <p className="text-slate-300 text-sm sm:text-base leading-relaxed text-pretty">
                  Plaster and gypsum particles are fine enough to travel through a whole property and settle again hours after a standard clean. Domestic vacuums push them back into the air. This is what our teams are equipped for.
                </p>
              </div>
            </div>

            <div className="mb-6">
              <h3 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
                What We&apos;re Actually Removing
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {removals.map((item) => (
                <div
                  key={item.number}
                  className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/90 shadow-2xs hover:shadow-md transition-all flex flex-col justify-between"
                >
                  <div>
                    <span className="text-xs font-black text-blue-600 bg-blue-50 border border-blue-200/80 px-3 py-1 rounded-full inline-block mb-4">
                      {item.number}
                    </span>
                    <h4 className="text-lg font-bold text-slate-900 mb-2">
                      {item.title}
                    </h4>
                    <p className="text-slate-600 text-sm leading-relaxed text-pretty">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="mb-12 sm:mb-16">
            <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12 space-y-3">
              <span className="text-xs font-bold uppercase tracking-wider text-blue-600 bg-blue-50 border border-blue-200/80 px-3 py-1 rounded-full inline-block">
                Full Scope Checklist
              </span>
              <h2 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight text-balance">
                What&apos;s Included: Top to Bottom
              </h2>
              <p className="text-base text-slate-600 text-pretty">
                One visit, the whole property. Our teams arrive with industrial vacuums, HEPA filtration and non-abrasive products needed for brand-new surfaces.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
              {/* Kitchen */}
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
                    <span>Worktops, splashbacks and upstands degreased and polished</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-5 h-5 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 text-xs font-black mt-0.5">✓</span>
                    <span>New units wiped inside and out, handles and edges detailed</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-5 h-5 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 text-xs font-black mt-0.5">✓</span>
                    <span>Appliances cleaned externally, protective film and labels removed</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-5 h-5 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 text-xs font-black mt-0.5">✓</span>
                    <span>Sink and taps descaled, cement film cleared</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-5 h-5 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 text-xs font-black mt-0.5">✓</span>
                    <span>Extractor, hob and surrounds cleaned</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-5 h-5 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 text-xs font-black mt-0.5">✓</span>
                    <span>Sockets, switches and skirting wiped</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-5 h-5 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 text-xs font-black mt-0.5">✓</span>
                    <span>Floors vacuumed and mopped, grout haze lifted</span>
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
                    <span>Grout haze and cement film removed from new tiling</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-5 h-5 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 text-xs font-black mt-0.5">✓</span>
                    <span>Silicone smears cleared around bath, basin and shower</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-5 h-5 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 text-xs font-black mt-0.5">✓</span>
                    <span>Screens, mirrors and glass polished streak-free</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-5 h-5 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 text-xs font-black mt-0.5">✓</span>
                    <span>Sanitaryware cleaned inside, outside and behind</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-5 h-5 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 text-xs font-black mt-0.5">✓</span>
                    <span>Taps, fittings and towel rails detailed</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-5 h-5 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 text-xs font-black mt-0.5">✓</span>
                    <span>Extractor vents dusted</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-5 h-5 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 text-xs font-black mt-0.5">✓</span>
                    <span>Floors scrubbed and mopped</span>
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
                  <h3 className="text-xl font-bold text-slate-900">Bedrooms & Living Spaces</h3>
                </div>
                <ul className="space-y-3 text-slate-700 text-sm">
                  <li className="flex items-start gap-3">
                    <span className="w-5 h-5 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 text-xs font-black mt-0.5">✓</span>
                    <span>Fine dust removed from all surfaces, shelving and fitted units</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-5 h-5 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 text-xs font-black mt-0.5">✓</span>
                    <span>Wardrobes and storage wiped inside where empty</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-5 h-5 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 text-xs font-black mt-0.5">✓</span>
                    <span>Skirting, architrave and woodwork detailed</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-5 h-5 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 text-xs font-black mt-0.5">✓</span>
                    <span>Radiators cleaned, including between the internal fins</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-5 h-5 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 text-xs font-black mt-0.5">✓</span>
                    <span>Doors, frames, handles and light switches</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-5 h-5 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 text-xs font-black mt-0.5">✓</span>
                    <span>Carpets vacuumed thoroughly, hard floors mopped</span>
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
                  <h3 className="text-xl font-bold text-slate-900">Throughout the Property</h3>
                </div>
                <ul className="space-y-3 text-slate-700 text-sm">
                  <li className="flex items-start gap-3">
                    <span className="w-5 h-5 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 text-xs font-black mt-0.5">✓</span>
                    <span>Internal glass, frames, sills and window tracks</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-5 h-5 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 text-xs font-black mt-0.5">✓</span>
                    <span>Paint splashes lifted from glass and hardware</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-5 h-5 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 text-xs font-black mt-0.5">✓</span>
                    <span>Light fittings and reachable ceiling fixtures</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-5 h-5 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 text-xs font-black mt-0.5">✓</span>
                    <span>Stairs, banisters and handrails</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-5 h-5 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 text-xs font-black mt-0.5">✓</span>
                    <span>High-level dusting and cobweb removal</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-5 h-5 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 text-xs font-black mt-0.5">✓</span>
                    <span>Loose debris collected and bagged</span>
                  </li>
                </ul>
              </div>
            </div>
          </section>

          <section className="mb-12 sm:mb-16 bg-blue-50/60 border border-blue-100/90 rounded-3xl p-6 sm:p-10">
            <div className="max-w-2xl mb-6 space-y-2">
              <h3 className="text-xl sm:text-2xl font-bold text-slate-900">
                Available Add-On Services
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed text-pretty">
                Not included in standard after-builders cleaning, but frequently added while the site is clear. Mention these when requesting your quote.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3.5">
              {addOns.map((item, idx) => (
                <div
                  key={idx}
                  className="bg-white px-4 py-3.5 rounded-2xl border border-blue-200/80 text-slate-800 text-sm font-semibold flex items-center gap-3 shadow-2xs hover:border-blue-300 transition-colors"
                >
                  <span className="w-5 h-5 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center text-xs font-bold shrink-0">
                    +
                  </span>
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </section>

          <section className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-10 shadow-2xs">
            <div className="max-w-2xl mx-auto text-center mb-8">
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                Frequently Asked Questions
              </h2>
              <p className="text-sm text-slate-500 mt-2">
                Everything you need to know about after builders cleaning.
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