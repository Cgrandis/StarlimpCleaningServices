import { Phone, MessageCircle } from "lucide-react";
import ContactLink from "@/app/components/ContactLink";

// Always-visible call / WhatsApp bar on small screens.
export default function MobileContactBar() {
  return (
    <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200 shadow-[0_-4px_16px_rgba(15,23,42,0.08)] pb-[env(safe-area-inset-bottom)]">
      <div className="grid grid-cols-2 gap-2 p-2">
        <ContactLink
          method="phone"
          location="mobile_bar"
          className="min-h-[48px] flex items-center justify-center gap-2 rounded-xl bg-blue-600 active:bg-blue-800 text-white text-sm font-bold"
        >
          <Phone className="w-4 h-4" />
          Call Now
        </ContactLink>
        <ContactLink
          method="whatsapp"
          location="mobile_bar"
          className="min-h-[48px] flex items-center justify-center gap-2 rounded-xl bg-emerald-600 active:bg-emerald-800 text-white text-sm font-bold"
        >
          <MessageCircle className="w-4 h-4" />
          WhatsApp
        </ContactLink>
      </div>
    </div>
  );
}
