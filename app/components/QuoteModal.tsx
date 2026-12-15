"use client";

import { useEffect, useCallback } from "react";
import { Phone, MessageCircle, X, ArrowRight, ShieldCheck } from "lucide-react";
import { siteConfig } from "@/config/site";

interface QuoteModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function QuoteModal({ isOpen, onClose }: QuoteModalProps) {
  const closeModal = useCallback(() => onClose(), [onClose]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeModal();
    };

    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "unset";
    }

    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, closeModal]);

  const trackConversion = (channel: "whatsapp" | "phone") => {
    if (typeof window !== "undefined" && (window as unknown as Record<string, unknown>).gtag) {
      ((window as unknown as Record<string, unknown>).gtag as (
        command: string,
        eventName: string,
        parameters: Record<string, string>,
      ) => void)("event", "generate_lead", {
        event_category: "Contact Modal",
        event_label: channel,
      });
    }
    closeModal();
  };

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-200"
      onClick={closeModal}
    >
      <div
        className="bg-white rounded-3xl p-6 sm:p-8 max-w-md w-full border border-slate-200 shadow-2xl relative space-y-6"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={closeModal}
          className="absolute top-5 right-5 w-8 h-8 rounded-full bg-slate-100 text-slate-500 flex items-center justify-center hover:bg-slate-200 transition cursor-pointer"
          aria-label="Close modal"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="space-y-1 text-center sm:text-left">
          <span className="text-xs font-bold text-blue-600 uppercase tracking-wider bg-blue-50 border border-blue-100 px-3 py-1 rounded-full inline-block">
            Instant Quote & Booking
          </span>
          <h3 className="text-2xl font-black text-slate-900 tracking-tight">
            How would you like to connect?
          </h3>
          <p className="text-sm text-slate-500">
            Tell us the service, property size and preferred date, and we&apos;ll send your price.
          </p>
        </div>

        <div className="space-y-3">            
          <a
            href={siteConfig.contact.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackConversion("whatsapp")}
            className="flex items-center justify-between bg-emerald-50 hover:bg-emerald-100/80 border border-emerald-200/80 p-4 rounded-2xl transition group"
          >
            <div className="flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0 shadow-2xs">
                <MessageCircle className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold text-slate-900 text-sm group-hover:text-emerald-800">
                  Chat on WhatsApp
                </h4>
                <p className="text-xs text-slate-500">Fastest response time (Under 5 mins)</p>
              </div>
            </div>
            <ArrowRight className="w-4 h-4 text-emerald-600 group-hover:translate-x-1 transition-transform" />
          </a>

          <a
            href={siteConfig.contact.phoneHref}
            onClick={() => trackConversion("phone")}
            className="flex items-center justify-between bg-blue-50 hover:bg-blue-100/80 border border-blue-200/80 p-4 rounded-2xl transition group"
          >
            <div className="flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center shrink-0 shadow-2xs">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold text-slate-900 text-sm group-hover:text-blue-800">
                  Call Us Directly
                </h4>
                <p className="text-xs text-slate-600 font-semibold">{siteConfig.contact.phoneDisplay}</p>
              </div>
            </div>
            <ArrowRight className="w-4 h-4 text-emerald-600 group-hover:translate-x-1 transition-transform" />
          </a>
        </div>

        <div className="flex items-center justify-center gap-2 pt-2 border-t border-slate-100 text-xs font-semibold text-slate-500">
          <ShieldCheck className="w-4 h-4 text-emerald-600" />
          <span>No-obligation quotes • {siteConfig.hours.short}</span>
        </div>
      </div>
    </div>
  );
}