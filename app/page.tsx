import type { Metadata } from "next";
import Link from "next/link";
import Hero from "@/app/components/Hero";
import HowItWorks from "@/app/components/HowItWorks";
import HomeFaq from "@/app/components/HomeFaq";
import FinalCta from "@/app/components/FinalCta";

export const metadata: Metadata = {
  title: {
    absolute: "Cleaning Services in Peterborough & East England | Starlimp",
  },
  alternates: {
    canonical: "/",
  },
};

export default function Home() {
  const services = [
    {
      title: "End of Tenancy Cleaning",
      description: "Guaranteed deposit-back cleaning tailored for tenants, landlords, and letting agencies.",
      href: "/services/end-of-tenancy-cleaning",
      icon: (
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 0121 9z" />
        </svg>
      ),
    },
    {
      title: "After Builders Cleaning",
      description: "Post-construction cleanup removing stubborn fine dust, paint spots, and building debris.",
      href: "/services/after-builders-cleaning",
      icon: (
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5m0 0h4m-4 0V10m0 0l-3 3m3-3l3 3" />
        </svg>
      ),
    },
    {
      title: "One-Off Deep Cleaning",
      description: "Comprehensive refresh targeting overlooked spots, heavy buildup, and kitchen grease.",
      href: "/services/deep-cleaning",
      icon: (
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
        </svg>
      ),
    },/*
    {
      title: "Carpet & Upholstery",
      description: "Hot-water extraction removing deep-seated dirt, stubborn stains, allergens, and odors.",
      href: "/services/carpet-cleaning",
      icon: (
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
        </svg>
      ),
    },*/
    {
      title: "Office & Commercial",
      description: "Flexible, high-standard janitorial solutions creating healthy, productive workspaces.",
      href: "/services/office-cleaning",
      icon: (
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5m0 0h4m-4 0V3" />
        </svg>
      ),
    },
    {
      title: "Move In / Move Out",
      description: "Detailed relocation prep ensuring old homes are left immaculate and new ones ready.",
      href: "/services/move-in-move-out-cleaning",
      icon: (
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
        </svg>
      ),
    },
  ];

  return (
    <main className="min-h-screen bg-slate-50 text-slate-800 font-sans">
      <Hero />

      <section id="services" className="py-16 sm:py-24 px-4 sm:px-6 max-w-7xl mx-auto">
        
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16 space-y-3">
          <span className="text-xs font-bold uppercase tracking-wider text-blue-600 bg-blue-50 border border-blue-200/80 px-3 py-1 rounded-full inline-block">
            Our Cleaning Solutions
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight text-balance">
            Specialised Services Designed for Your Space
          </h2>
          <p className="text-base sm:text-lg text-slate-600 text-pretty">
            Professional cleaning across Peterborough & East England with fully equipped, vetted experts.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {services.map((service, index) => (
            <Link
              key={index}
              href={service.href}
              className="group relative bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/90 shadow-2xs hover:shadow-xl hover:-translate-y-1 hover:border-blue-500/30 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center mb-6 group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300 shadow-2xs">
                  {service.icon}
                </div>

                <h3 className="text-xl font-bold text-slate-900 mb-2.5 group-hover:text-blue-600 transition-colors">
                  {service.title}
                </h3>

                <p className="text-slate-600 text-sm leading-relaxed text-pretty mb-6">
                  {service.description}
                </p>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center gap-2 text-sm font-bold text-blue-600">
                <span>Explore Service</span>
                <svg
                  className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2.5"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </div>
            </Link>
          ))}
        </div>

      </section>

      <HowItWorks />
      <HomeFaq />
      <FinalCta />
    </main>
  );
}