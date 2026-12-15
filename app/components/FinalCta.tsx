import { Phone } from "lucide-react";
import QuoteButton from "@/app/components/QuoteButton";
import ContactLink from "@/app/components/ContactLink";
import { siteConfig } from "@/config/site";

export default function FinalCta() {
  return (
    <section className="px-4 sm:px-6 pb-16 sm:pb-24">
      <div className="max-w-5xl mx-auto rounded-3xl bg-gradient-to-br from-blue-700 to-blue-500 text-white p-8 sm:p-12 text-center shadow-xl space-y-5">
        <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-balance">
          Need a clean this week?
        </h2>
        <p className="text-blue-100 text-base sm:text-lg max-w-2xl mx-auto text-pretty">
          Get a no-obligation quote in minutes. Same & next day bookings across Peterborough and East England.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
          <QuoteButton className="min-h-[48px] bg-white text-blue-700 hover:bg-blue-50 active:scale-[0.98] font-bold text-base px-8 py-3.5 rounded-xl shadow-md transition-all cursor-pointer">
            Get an Instant Quote →
          </QuoteButton>
          <ContactLink
            method="phone"
            location="final_cta"
            className="min-h-[48px] flex items-center justify-center gap-2 border border-white/60 hover:bg-white/10 font-semibold text-base px-6 py-3.5 rounded-xl transition-all"
          >
            <Phone className="w-4 h-4" />
            {siteConfig.contact.phoneDisplay}
          </ContactLink>
        </div>
      </div>
    </section>
  );
}
