"use client";

import { useState } from "react";
import Link from "next/link";
import QuoteModal from "@/app/components/QuoteModal";
import {
  Sparkles,
  ShieldCheck,
  PackageCheck,
  CalendarCheck2,
  Tag,
  Star,
  Utensils,
  Bath,
  Armchair,
  Home,
  Building2,
  CheckCircle2,
  ChevronDown,
  ArrowLeft,
} from "lucide-react";

interface FAQItem {
  question: string;
  answer: string;
}

const faqs: FAQItem[] = [
  {
    question: "What is the difference between a deep clean and a regular clean?",
    answer:
      "A deep clean is a one-off intensive service that removes built-up dirt, grease, limescale and dust from areas routine cleaning doesn’t cover.",
  },
  {
    question: "Do you provide your own cleaning products and equipment?",
    answer:
      "Yes — all professional equipment, materials and eco-friendly detergents are included. You don’t need to supply anything.",
  },
  {
    question: "Is carpet or upholstery cleaning included?",
    answer:
      "Our deep clean includes vacuuming carpets and soft furnishings. Shampoo or steam cleaning for carpets, rugs and upholstery is available as an add-on if requested in advance.",
  },
  {
    question: "Do you clean inside appliances?",
    answer:
      "Yes — ovens, fridges, freezers and washing machines on request.",
  },
  {
    question: "Can I book a same-day deep clean?",
    answer:
      "In many cases, yes. Send us your postcode and preferred date and we’ll confirm availability.",
  },
  {
    question: "Do I have to be at the property during the clean?",
    answer:
      "No — as long as we have access, you don’t need to stay. We can collect and return keys from your agent or landlord if needed.",
  },
  {
    question: "Do you cover shared houses and HMOs?",
    answer:
      "Yes. We regularly deep clean shared houses and HMOs across the UK — including communal kitchens, bathrooms and hallways. Just tell us the number of bedrooms and bathrooms when you book and we’ll quote accordingly.",
  },
];

const whyChooseUs = [
  {
    title: "Trained Deep-Clean Specialists",
    description:
      "Our teams are trained specifically for intensive deep cleans — built-up grime, limescale and detail work, not general tidying.",
    icon: Sparkles,
  },
  {
    title: "Fully Insured & Vetted",
    description:
      "All cleaners are carefully vetted, experienced and fully insured for total peace of mind.",
    icon: ShieldCheck,
  },
  {
    title: "All Equipment Included",
    description:
      "We bring all products, tools and commercial equipment required for the deep service.",
    icon: PackageCheck,
  },
  {
    title: "Flexible Availability",
    description:
      "Same-day and next-day slots available for urgent or end-of-tenancy deadlines.",
    icon: CalendarCheck2,
  },
  {
    title: "Guaranteed Fixed Pricing",
    description:
      "Clear, transparent quotations with no hidden charges or post-service surprises.",
    icon: Tag,
  },
  {
    title: "Trusted & Highly Rated",
    description:
      "Consistently top-rated by homeowners, tenants, and leading letting agents across the UK.",
    icon: Star,
  },
];

const propertyTypes = [
  "Victorian terraces & period conversions",
  "Flats and apartments nationwide",
  "Shared houses & HMOs",
  "New-build apartments",
  "Rental & pre-sale properties",
];

export default function DeepCleaningPage() {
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
                Intensive & Detail-Focused
              </span>
            </span>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight leading-[1.12] text-balance">
              Professional Deep Cleaning
            </h1>

            <p className="text-base sm:text-lg lg:text-xl text-slate-600 leading-relaxed text-pretty">
              An intensive, top-to-bottom service designed to tackle built-up grime, heavy limescale, and critical detail areas standard cleaning misses.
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
                Equipment & Materials Included
              </span>
            </div>
          </div>
        </section>

        <section className="mb-12 sm:mb-16">
          <div className="text-center max-w-3xl mx-auto mb-10 space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-600 bg-blue-50 border border-blue-200/80 px-3 py-1 rounded-full inline-block">
              Why Us
            </span>
            <h2 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight">
              Why Choose Us for Deep Cleaning
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {whyChooseUs.map((item, idx) => {
              const IconComponent = item.icon;
              return (
                <div
                  key={idx}
                  className="bg-white p-6 rounded-2xl border border-slate-200/90 shadow-2xs hover:shadow-md transition-all flex flex-col justify-between group"
                >
                  <div>
                    <div className="w-12 h-12 rounded-xl bg-blue-50/70 border border-blue-100 flex items-center justify-center text-blue-600 mb-4 group-hover:scale-105 transition-transform">
                      <IconComponent className="w-6 h-6" strokeWidth={1.75} />
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 mb-2">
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

        <section className="mb-12 sm:mb-16">
          <div className="text-center max-w-3xl mx-auto mb-10 space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-600 bg-blue-50 border border-blue-200/80 px-3 py-1 rounded-full inline-block">
              Comprehensive Scope
            </span>
            <h2 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight">
              What&apos;s Included in Our Deep Clean
            </h2>
            <p className="text-base text-slate-600">
              Every room covered top to bottom. Nothing is left to chance.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/90 shadow-2xs flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-slate-700">
                      <Utensils className="w-5 h-5" strokeWidth={1.75} />
                    </div>
                    <h3 className="text-xl font-bold text-slate-900">Kitchen</h3>
                  </div>
                  <span className="text-xs font-bold text-blue-700 bg-blue-50 border border-blue-200/80 px-2.5 py-1 rounded-full">
                    Degreased & Sanitized
                  </span>
                </div>
                <ul className="space-y-3 text-slate-700 text-sm">
                  {[
                    "Degreasing worktops & heavy-use surfaces",
                    "Cupboard exteriors & handles wiped down",
                    "Deep sink & tap limescale removal",
                    "Splashback tiles cleaned & polished",
                    "Appliance exteriors cleaned",
                    "Inside appliances cleaned (available on request)",
                    "Floors vacuumed & thoroughly mopped",
                  ].map((task, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" strokeWidth={2} />
                      <span>{task}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/90 shadow-2xs flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-slate-700">
                      <Bath className="w-5 h-5" strokeWidth={1.75} />
                    </div>
                    <h3 className="text-xl font-bold text-slate-900">Bathrooms</h3>
                  </div>
                  <span className="text-xs font-bold text-blue-700 bg-blue-50 border border-blue-200/80 px-2.5 py-1 rounded-full">
                    Descaled & Polished
                  </span>
                </div>
                <ul className="space-y-3 text-slate-700 text-sm">
                  {[
                    "Shower enclosure, bath, toilet & sink deep cleaned",
                    "Wall tiles & grout scrubbed clean",
                    "Limescale removal from taps & showerheads",
                    "Chrome fixtures polished to a high shine",
                    "Mirrors & glass surfaces streak-free polished",
                    "Floors scrubbed, disinfected & mopped",
                  ].map((task, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" strokeWidth={2} />
                      <span>{task}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/90 shadow-2xs flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-slate-700">
                      <Armchair className="w-5 h-5" strokeWidth={1.75} />
                    </div>
                    <h3 className="text-xl font-bold text-slate-900">Living Areas & Bedrooms</h3>
                  </div>
                  <span className="text-xs font-bold text-blue-700 bg-blue-50 border border-blue-200/80 px-2.5 py-1 rounded-full">
                    Detailed Dusting
                  </span>
                </div>
                <ul className="space-y-3 text-slate-700 text-sm">
                  {[
                    "Deep dusting of all accessible surfaces & furniture",
                    "Skirting boards, door frames & doors wiped",
                    "Light switches, plug sockets & handles wiped",
                    "Internal window glass cleaned",
                    "Under & behind reachable furniture cleaned",
                    "Detailed vacuuming & hard floor mopping",
                  ].map((task, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" strokeWidth={2} />
                      <span>{task}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/90 shadow-2xs flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-slate-700">
                      <Home className="w-5 h-5" strokeWidth={1.75} />
                    </div>
                    <h3 className="text-xl font-bold text-slate-900">Hallways & Entrances</h3>
                  </div>
                  <span className="text-xs font-bold text-blue-700 bg-blue-50 border border-blue-200/80 px-2.5 py-1 rounded-full">
                    High Traffic Clean
                  </span>
                </div>
                <ul className="space-y-3 text-slate-700 text-sm">
                  {[
                    "Cobweb removal & ceiling edge dusting",
                    "Skirting boards & woodwork wiped down",
                    "Staircase banisters, handrails & spindles cleaned",
                    "Entrance door interiors & glass panels cleaned",
                    "Thorough vacuuming & mopping throughout",
                  ].map((task, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" strokeWidth={2} />
                      <span>{task}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="mb-12 sm:mb-16 bg-slate-900 text-white p-8 sm:p-10 rounded-3xl shadow-md border border-slate-800">
          <div className="max-w-3xl mb-6 space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-400 bg-slate-800 px-3 py-1 rounded-full inline-block">
              Versatile Service
            </span>
            <h3 className="text-2xl sm:text-3xl font-black text-white">
              Properties We Regularly Deep Clean
            </h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {propertyTypes.map((property, idx) => (
              <div
                key={idx}
                className="bg-slate-800/80 px-4 py-3.5 rounded-xl text-slate-200 text-sm font-semibold flex items-center gap-3 border border-slate-700/60"
              >
                <Building2 className="w-4 h-4 text-blue-400 shrink-0" strokeWidth={1.75} />
                <span>{property}</span>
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
              Everything you need to know about our deep cleaning services.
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