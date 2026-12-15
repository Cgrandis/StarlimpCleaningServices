"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import QuoteModal from "@/app/components/QuoteModal"; // Adjust import path if needed (e.g., "@/app/components/QuoteModal")

export default function Hero() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <section className="relative overflow-hidden bg-gradient-to-b from-blue-50/60 via-slate-50 to-slate-50 py-8 sm:py-12 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            
            <div className="lg:col-span-6 space-y-5 sm:space-y-6 text-left animate-fade-in-up">
              
              <div className="inline-flex items-center gap-2 bg-blue-100/80 border border-blue-200/90 px-3 py-1.5 rounded-full animate-slide-in-left max-w-full">
                <span className="w-2 h-2 rounded-full bg-blue-600 animate-pulse shrink-0" />
                <span className="text-[11px] sm:text-xs font-bold text-blue-800 tracking-wide uppercase truncate">
                  Instant Quotes • Same & Next Day Service
                </span>
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight leading-[1.12] text-balance animate-slide-in-up">
                Fast, Reliable & Professional{" "}
                <span className="text-blue-600">Cleaning Services</span>{" "}
                in Peterborough
              </h1>

              <p className="text-base sm:text-lg lg:text-xl text-slate-600 leading-relaxed text-pretty animate-slide-in-up-delayed">
                Need urgent cleaning? We provide <strong className="text-slate-800 font-semibold">fast quotes in minutes</strong> and send fully equipped, vetted teams on <strong className="text-slate-800 font-semibold">same-day or next-day availability</strong> across Peterborough and East England.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                <div className="flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-slate-800">
                  <span className="w-5 h-5 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center shrink-0 text-xs font-black">✓</span>
                  <span>Fast Quotes in Minutes</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-slate-800">
                  <span className="w-5 h-5 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center shrink-0 text-xs font-black">✓</span>
                  <span>Same & Next Day Booking</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-slate-800">
                  <span className="w-5 h-5 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center shrink-0 text-xs font-black">✓</span>
                  <span>7-Day Quality Guarantee</span>
                </div>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-3 pt-3">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(true)}
                  className="w-full sm:w-auto min-h-[48px] bg-blue-600 hover:bg-blue-700 active:bg-blue-800 active:scale-[0.98] text-white font-bold text-base px-8 py-3.5 rounded-xl shadow-md hover:shadow-lg transition-all flex items-center justify-center text-center cursor-pointer"
                >
                  Get an Instant Quote →
                </button>
                <Link
                  href="/areas-we-cover"
                  className="w-full sm:w-auto min-h-[48px] bg-white hover:bg-slate-100 active:bg-slate-200 active:scale-[0.98] text-slate-800 border border-slate-300 font-semibold text-base px-6 py-3.5 rounded-xl transition-all flex items-center justify-center text-center shadow-2xs"
                >
                  Check Coverage Area
                </Link>
              </div>
            </div>

            <div className="hidden lg:block lg:col-span-6 relative animate-fade-in-right">
              <div className="relative w-full max-w-xl mx-auto">
                <div className="absolute -inset-3 rounded-3xl bg-gradient-to-tr from-blue-600/30 to-sky-400/20 blur-2xl -z-10" />

                <div className="relative rounded-3xl overflow-hidden border border-slate-200/80 shadow-2xl bg-white aspect-4/3">
                  <Image
                    src="/Gemini_Generated_Image_x9xg8bx9xg8bx9xg.jpeg"
                    alt="Starlimp professional cleaner deep cleaning a kitchen"
                    fill
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    priority
                    className="object-cover hover:scale-105 transition-transform duration-700"
                  />

                  <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-md p-4 rounded-2xl border border-slate-200/80 shadow-xl flex items-center justify-between">
                    <div>
                      <p className="text-sm font-bold text-slate-900">7-Day Re-Clean Guarantee</p>
                      <p className="text-xs text-slate-500">Missed something? We come back and put it right.</p>
                    </div>
                    <span className="bg-emerald-100 text-emerald-800 text-xs font-black px-3 py-1.5 rounded-full">
                      Included
                    </span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Render Reusable Modal */}
      <QuoteModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  );
}