"use client";

import { useState } from "react";
import { CheckCircle2, ShieldCheck, Clock, Users, HeartHandshake } from "lucide-react";
import QuoteModal from "@/app/components/QuoteModal"; 
export default function AboutUsContent() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const servicesList = [
    "House & Apartment Cleaning",
    "Deep Cleaning",
    "End of Tenancy Cleaning",
    "Office & Business Cleaning",
    "Regular Cleaning Services",
    "Move-in & Move-out Cleaning",
    "Custom Cleaning Services",
  ];

  const promisePoints = [
    { title: "Fast", desc: "We respect your time and work efficiently.", icon: Clock },
    { title: "Reliable", desc: "We do what we say and strive to provide a dependable service.", icon: ShieldCheck },
    { title: "Professional", desc: "We take pride in the quality of our work and the way we treat every customer.", icon: CheckCircle2 },
    { title: "Family-run", desc: "Our family works together, giving us a strong sense of responsibility and pride in what we do.", icon: Users },
    { title: "Community-focused", desc: "We want to build lasting relationships with the local community and become a cleaning service that people are happy to recommend.", icon: HeartHandshake },
  ];

  return (
    <>
      <main className="bg-slate-50 min-h-screen py-12 sm:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-12">
          
          <div className="bg-white rounded-3xl p-8 sm:p-10 border border-slate-200 shadow-sm space-y-4 text-center sm:text-left">
            <span className="text-xs font-bold text-blue-600 uppercase tracking-wider bg-blue-50 border border-blue-100 px-3 py-1 rounded-full inline-block">
              About Starlimp
            </span>
            <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
              Family-run cleaning services in Peterborough
            </h1>
            <p className="text-slate-600 leading-relaxed text-base sm:text-lg">
              Starlimp Cleaning Services is a family-run cleaning business based in Peterborough, dedicated to providing fast, reliable and professional cleaning services to homes and businesses across the local community.
            </p>
          </div>

          <div className="bg-white rounded-3xl p-8 sm:p-10 border border-slate-200 shadow-sm space-y-6">
            <h2 className="text-2xl font-bold text-slate-900 tracking-tight">What makes us different</h2>
            <div className="space-y-4 text-slate-600 leading-relaxed">
              <p>
                What makes us different is simple: we are a family business, and our cleaners are all members of the same family. We take pride in working together and treating every property we clean with the same care, respect and attention to detail that we would give to our own home.
              </p>
              <p>
                As self-employed cleaning professionals, we understand how important it is to be dependable. Our customers need a cleaning team they can trust to arrive on time, work efficiently and deliver a consistently high standard of service.
              </p>
              <p>
                Our goal is not simply to clean a property. We want to build long-term relationships with the people and businesses we serve. By providing honest communication, reliable service and attention to detail, we aim to become a trusted part of the Peterborough community.
              </p>
            </div>
          </div>

          <div className="bg-white rounded-3xl p-8 sm:p-10 border border-slate-200 shadow-sm space-y-6">
            <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Our Services</h2>
            <p className="text-slate-600">
              We provide cleaning services for a wide range of needs, including:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {servicesList.map((service, idx) => (
                <div key={idx} className="flex items-center gap-3 bg-slate-50 border border-slate-100 p-3.5 rounded-2xl">
                  <CheckCircle2 className="w-5 h-5 text-blue-600 shrink-0" />
                  <span className="text-sm font-semibold text-slate-800">{service}</span>
                </div>
              ))}
            </div>
            <p className="text-sm text-slate-500 pt-2">
              Whether you need a one-off deep clean, help preparing a property for a new tenant, or a reliable team for regular cleaning, we are here to help.
            </p>
          </div>

          <div className="bg-white rounded-3xl p-8 sm:p-10 border border-slate-200 shadow-sm space-y-6">
            <div className="space-y-2">
              <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Our Promise</h2>
              <p className="text-slate-600">
                At Starlimp Cleaning Services, we believe that a great cleaning service starts with trust. We are committed to being:
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {promisePoints.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div key={idx} className="bg-blue-50/50 border border-blue-100 p-5 rounded-2xl space-y-2">
                    <div className="flex items-center gap-2 text-blue-700 font-bold">
                      <Icon className="w-5 h-5 text-blue-600" />
                      <span>{item.title}</span>
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed">{item.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="bg-blue-600 text-white rounded-3xl p-8 text-center space-y-4 shadow-md">
            <h3 className="text-2xl font-black">Starlimp Cleaning Services</h3>
            <p className="text-blue-100 font-medium">Fast. Reliable. Family-run.</p>
            <p className="text-sm text-blue-100 max-w-md mx-auto">
              Making your space shine while building trust in our community.
            </p>
            <div className="pt-2">
              <button
                onClick={() => setIsModalOpen(true)}
                className="inline-flex items-center justify-center bg-white text-blue-600 hover:bg-blue-50 font-bold px-6 py-3 rounded-xl shadow-xs transition cursor-pointer active:scale-[0.98]"
              >
                Get a Free Quote
              </button>
            </div>
          </div>

        </div>
      </main>

      <QuoteModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  );
}