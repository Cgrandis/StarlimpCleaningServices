"use client";

import { useState } from "react";
import Link from "next/link";
import QuoteModal from "@/app/components/QuoteModal";
import {
  Clock,
  ShieldCheck,
  Sparkles,
  Tag,
  CheckCircle2,
  ChevronDown,
  ArrowLeft,
  Briefcase,
  HardHat,
  Sparkle,
  Store,
  KeyRound,
} from "lucide-react";

interface FAQItem {
  question: string;
  answer: string;
}

const faqs: FAQItem[] = [
  {
    question: "Do you work outside business hours?",
    answer: "Yes — evenings, overnight, and weekends are fully available to ensure zero disruption to your daily business operations.",
  },
  {
    question: "Do you provide equipment and products?",
    answer: "Yes, all commercial-grade machinery, specialized tools, and eco-friendly cleaning detergents are provided.",
  },
  {
    question: "Do you offer after builders cleaning?",
    answer: "Yes — we specialize in post-construction and post-renovation commercial cleaning, including fine dust extraction.",
  },
  {
    question: "How quickly can you attend?",
    answer: "We offer rapid turnaround times, with same-day or next-day site visits and service delivery often available.",
  },
];

const whyChooseUs = [
  {
    title: "Flexible & Fast",
    description:
      "Out-of-hours, weekend, or last-minute bookings to suit your business. We work when you don't.",
    icon: Clock,
  },
  {
    title: "Fully Insured & Vetted",
    description:
      "Trained professionals with full public liability insurance for complete peace of mind.",
    icon: ShieldCheck,
  },
  {
    title: "Premium Deep Clean",
    description:
      "Industrial-grade equipment and meticulous checklists for a 'business-ready' finish every time.",
    icon: Sparkles,
  },
  {
    title: "No Hidden Costs",
    description:
      "Transparent, fixed quotes tailored to your site. No unexpected surcharges or surprise fees.",
    icon: Tag,
  },
];

const commercialServices = [
  { name: "Office Deep Cleaning", icon: Briefcase },
  { name: "After Builders Commercial Cleaning", icon: HardHat },
  { name: "One-Off Business Cleaning", icon: Sparkle },
  { name: "Pre-Opening Cleaning", icon: Store },
  { name: "End of Tenancy Commercial Cleaning", icon: KeyRound },
];

export default function OfficeCleaningPage() {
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
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          <span>Back to All Services</span>
        </Link>

        <section className="relative overflow-hidden bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-10 lg:p-12 shadow-sm mb-12 sm:mb-16">
          <div className="absolute -top-24 -right-24 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl -z-0 pointer-events-none" />

          <div className="relative z-10 max-w-3xl space-y-4 sm:space-y-6">
            <span className="inline-flex items-center gap-2 bg-blue-50 border border-blue-200/80 px-3.5 py-1.5 rounded-full">
              <span className="w-2 h-2 rounded-full bg-blue-600 animate-pulse" />
              <span className="text-xs font-bold text-blue-800 uppercase tracking-wider">
                Offices, Retail, Clinics & Business Premises
              </span>
            </span>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight leading-[1.12] text-balance">
              Professional Commercial Cleaning You Can Rely On
            </h1>

            <p className="text-base sm:text-lg lg:text-xl text-slate-600 leading-relaxed text-pretty">
              We provide high-standard, one-off commercial cleaning for offices, retail spaces, clinics and business premises across London.
            </p>

            <p className="text-sm sm:text-base text-slate-500 leading-relaxed text-pretty">
              Whether you need a deep clean, after-builders cleaning, or a pre-opening refresh, our teams deliver consistent, high-quality results with minimal disruption. We work around your schedule — including evenings and weekends — so your business is always ready.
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
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                Out-of-Hours Availability
              </span>
            </div>
          </div>
        </section>

        <section className="mb-12 sm:mb-16">
          <div className="text-center max-w-3xl mx-auto mb-10 space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-600 bg-blue-50 border border-blue-200/80 px-3 py-1 rounded-full inline-block">
              Business Benefits
            </span>
            <h2 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight">
              Why Businesses Choose Us
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {whyChooseUs.map((item, idx) => {
              const IconComponent = item.icon;
              return (
                <div
                  key={idx}
                  className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/90 shadow-2xs hover:shadow-md transition-all flex items-start gap-5 group"
                >
                  <div className="w-12 h-12 rounded-2xl bg-blue-50/80 border border-blue-100 flex items-center justify-center text-blue-600 shrink-0 group-hover:scale-105 transition-transform">
                    <IconComponent className="w-6 h-6" strokeWidth={1.75} />
                  </div>
                  <div className="space-y-1.5">
                    <h3 className="text-lg font-bold text-slate-900">
                      {item.title}
                    </h3>
                    <p className="text-slate-600 text-sm leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section className="mb-12 sm:mb-16 bg-slate-900 text-white p-8 sm:p-10 lg:p-12 rounded-3xl shadow-md border border-slate-800">
          <div className="max-w-3xl mb-8 space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-400 bg-slate-800 px-3 py-1 rounded-full inline-block">
              Tailored Solutions
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
              Our Commercial Cleaning Services
            </h2>
            <p className="text-slate-400 text-sm sm:text-base">
              Precision solutions designed for every commercial & operational requirement.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {commercialServices.map((service, idx) => {
              const IconComponent = service.icon;
              return (
                <div
                  key={idx}
                  className="bg-slate-800/80 p-5 rounded-2xl border border-slate-700/60 flex items-center gap-3.5 text-slate-100 font-semibold text-sm hover:border-slate-600 transition-colors"
                >
                  <div className="w-8 h-8 rounded-lg bg-slate-700/80 flex items-center justify-center text-blue-400 shrink-0">
                    <IconComponent className="w-4 h-4" strokeWidth={2} />
                  </div>
                  <span>{service.name}</span>
                </div>
              );
            })}
          </div>
        </section>

        <section className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-10 shadow-2xs">
          <div className="max-w-2xl mx-auto text-center mb-8">
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              Commercial Cleaning — FAQs
            </h2>
            <p className="text-sm text-slate-500 mt-2">
              Common answers for facility managers and business owners.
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
                  <p className="mt-2 text-slate-600 text-sm leading-relaxed text-pretty pl-1">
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