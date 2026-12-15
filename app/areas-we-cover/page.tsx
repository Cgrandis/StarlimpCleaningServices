"use client";

import { useState } from "react";
import Link from "next/link";
import {
  MapPin,  
  ChevronDown,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  ShieldCheck,
} from "lucide-react";

interface FAQItem {
  question: string;
  answer: React.ReactNode;
}

const faqs: FAQItem[] = [
  {
    question: "Do you cover my area?",
    answer:
      "Most likely, yes. We cover all major cities and the majority of surrounding postcodes across East England. Send us your postcode and we confirm availability in seconds.",
  },
  {
    question: "How fast can you send a cleaning team?",
    answer:
      "We’re one of the fastest cleaning companies in our area. In most cities, we can send a team same-day or next-day, and urgent slots are often available.",
  },
  {
    question: "Is carpet or upholstery cleaning included?",
    answer:
      "Standard end of tenancy cleaning includes hoovering carpets and soft furnishings. Shampoo/steam cleaning for carpets, rugs and upholstery is available as an add-on if requested in advance.",
  },
  {
    question: "What if my town isn’t listed on your website?",
    answer:
      "No problem — we still may cover you. Our page lists only the main cities, but we service hundreds of surrounding towns, villages and commuter areas. Just send your postcode to check instantly.",
  },
  {
    question: "Do you bring all equipment and cleaning products?",
    answer:
      "Yes. Every service includes professional products, equipment and materials — you don’t need to provide anything.",
  },
  {
    question: "Is the quality the same in every city?",
    answer:
      "Absolutely. All Starlimp cleaners follow the same agency-approved checklist, and every job is delivered to the same high standard — no matter the location.",
  },
  {
    question: "Are your cleaners insured and vetted?",
    answer: "Yes. All teams are fully insured, DBS-checked and professionally trained.",
  },
  {
    question: "Do you offer the 7-day guarantee everywhere?",
    answer:
      "Yes — the 7-day re-clean guarantee applies nationwide. If your agent or landlord flags anything related to cleaning, we return free of charge.",
  },
  {
    question: "Do you offer urgent or last-minute bookings?",
    answer:
      "Yes — urgency is one of our strengths. We handle same-day, last-minute and emergency move-outs in most major cities.",
  },
  {
    question: "Is carpet or appliance cleaning available in my area?",
    answer:
      "Yes, in all major cities and most surrounding areas. Some remote locations may have limited availability — we confirm instantly when you send your postcode.",
  },
  {
    question: "Do I need to be present during the clean?",
    answer:
      "No. As long as we have access (keys, code or concierge), you don’t need to be there.",
  },
  {
    question: "How do I book?",
    answer: (
      <div className="space-y-3 pt-1">
        <p className="font-medium text-slate-700">Just send us:</p>
        <ul className="space-y-2 text-slate-600 pl-1">
          {["Your postcode", "Preferred date", "Service required", "Number of bedrooms/bathrooms"].map((item, idx) => (
            <li key={idx} className="flex items-center gap-2 text-xs sm:text-sm">
              <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <p className="font-semibold text-blue-600 text-sm">
          We reply in minutes with availability and a full quote.
        </p>
      </div>
    ),
  },
];

const coveredLocations = [
  "Peterborough",
  "Cambridge",
  "St Neots",
  "Bedford",
  "Milton Keynes",
  "Northampton",
  "Leicester",
  "Kettering",
  "Corby",
  "Nottingham",
  "Grantham",
  "Boston",
  "King's Lynn",
  "Wisbech",
  "Spalding",
  "March",
  "Ely",
];

export default function AreasWeCoverPage() {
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
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          <span>Back to Home</span>
        </Link>

        <section className="relative overflow-hidden bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-10 lg:p-12 shadow-sm mb-12 sm:mb-16">
          <div className="absolute -top-24 -right-24 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl -z-0 pointer-events-none" />

          <div className="relative z-10 max-w-3xl space-y-4 sm:space-y-6">
            <span className="inline-flex items-center gap-2 bg-blue-50 border border-blue-200/80 px-3.5 py-1.5 rounded-full">
              <MapPin className="w-3.5 h-3.5 text-blue-600" />
              <span className="text-xs font-bold text-blue-800 uppercase tracking-wider">
                East England Coverage & Surrounding Postcodes
              </span>
            </span>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight leading-[1.12] text-balance">
              Areas We Cover Across the UK
            </h1>

            <p className="text-base sm:text-lg lg:text-xl text-slate-600 leading-relaxed text-pretty">
              Starlimp Cleaning Services provides professional end of tenancy cleaning across East England, serving major cities, commuter towns, and hundreds of surrounding postcodes.
            </p>

            <p className="text-sm sm:text-base text-slate-500 leading-relaxed text-pretty">
              Our trained and fully insured teams deliver agency-approved cleaning designed to help tenants secure their full deposit and help landlords prepare properties for new tenants — always backed by a 7-day re-clean guarantee.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
              <a
                href="#locations"
                className="min-h-[48px] bg-blue-600 hover:bg-blue-700 active:bg-blue-800 active:scale-[0.98] text-white font-bold text-base px-8 py-3.5 rounded-xl shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 text-center"
              >
                <span>View Main Locations</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <span className="inline-flex items-center justify-center gap-2 text-xs font-semibold text-slate-500 bg-slate-50 border border-slate-200/80 px-4 py-3 rounded-xl">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                Same-Day & Next-Day Availability
              </span>
            </div>
          </div>
        </section>

        <section id="locations" className="mb-12 sm:mb-16">
          <div className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-10 shadow-2xs">
            <div className="max-w-3xl mb-8 space-y-2">
              <span className="text-xs font-bold uppercase tracking-wider text-blue-600 bg-blue-50 border border-blue-200/80 px-3 py-1 rounded-full inline-block">
                Regional Hubs
              </span>
              <h2 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight">
                Areas We Cover
              </h2>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                We operate across the East of England, ensuring you can access reliable, high-quality tenancy cleaning wherever you live. Our teams bring all equipment, materials, and professional cleaning products — you don’t need to provide anything.
              </p>
            </div>

            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-4 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-slate-400" />
              <span>Main Cities & Surrounding Areas</span>
            </h3>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 mb-8">
              {coveredLocations.map((location, idx) => (
                <div
                  key={idx}
                  className="bg-slate-50/80 border border-slate-200/80 rounded-2xl px-4 py-3 flex items-center justify-center gap-2 text-slate-800 font-bold text-sm hover:border-blue-300 hover:bg-blue-50/50 hover:text-blue-700 transition-all group"
                >
                  <MapPin className="w-3.5 h-3.5 text-slate-400 group-hover:text-blue-600 transition-colors shrink-0" />
                  <span>{location}</span>
                </div>
              ))}
            </div>

            <div className="bg-blue-50/60 border border-blue-200/80 rounded-2xl p-5 text-center max-w-2xl mx-auto flex items-center justify-center gap-3">
              <ShieldCheck className="w-5 h-5 text-blue-600 shrink-0 hidden sm:block" />
              <p className="text-slate-700 font-medium text-xs sm:text-sm">
                Wherever you are, our teams deliver the same high-quality clean — fully insured, fully equipped, and guaranteed for 7 days.
              </p>
            </div>
          </div>
        </section>

        <section className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-10 shadow-2xs">
          <div className="max-w-2xl mx-auto text-center mb-8">
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              FAQ – Areas We Cover
            </h2>
            <p className="text-sm text-slate-500 mt-2">
              Everything you need to know about our coverage and availability.
            </p>
          </div>

          <div className="divide-y divide-slate-100 max-w-3xl mx-auto">
            {faqs.map((faq, index) => (
              <div key={index} className="py-4">
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full flex justify-between items-center text-left text-slate-900 font-bold py-2 hover:text-blue-600 transition-colors gap-4 group"
                >
                  <span className="text-base">{faq.question}</span>
                  <div className="w-7 h-7 rounded-full bg-slate-100 text-slate-600 flex items-center justify-center shrink-0 transition-transform group-hover:bg-blue-50 group-hover:text-blue-600">
                    <ChevronDown
                      className={`w-4 h-4 transition-transform duration-200 ${
                        openFaq === index ? "rotate-180" : ""
                      }`}
                    />
                  </div>
                </button>
                {openFaq === index && (
                  <div className="mt-2 text-slate-600 text-sm leading-relaxed text-pretty pl-1">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}