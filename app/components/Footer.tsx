import Link from "next/link";
import { siteConfig } from "@/config/site";
import ContactLink from "@/app/components/ContactLink";
import CookieSettingsButton from "@/app/components/CookieSettingsButton";

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 border-t border-slate-800 mt-auto">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 mb-8">
          <div className="space-y-2">
            <h3 className="text-xl font-bold text-white mb-3">
              Starlimp Cleaning Services
            </h3>
            <p className="text-sm text-slate-400">
              Peterborough Based serving East England area
            </p>
            <p className="text-sm text-slate-400">
              <span className="font-semibold text-slate-200">Hours:</span> {siteConfig.hours.display}
            </p>
            <p className="text-sm text-slate-400">
              <span className="font-semibold text-slate-200">Phone:</span>{" "}
              <ContactLink method="phone" location="footer" className="hover:text-white transition">
                {siteConfig.contact.phoneDisplay}
              </ContactLink>
            </p>
            <p className="text-sm">
              <ContactLink
                method="whatsapp"
                location="footer"
                className="inline-block py-1.5 font-semibold text-emerald-400 hover:text-emerald-300 transition"
              >
                Chat with us on WhatsApp →
              </ContactLink>
            </p>
          </div>

          <div>
            <h4 className="text-base font-semibold text-white mb-3">
              Our Services
            </h4>
            <ul className="space-y-1 text-sm">
              <li>
                <Link href="/services/end-of-tenancy-cleaning"className="inline-block py-1.5 hover:text-white active:text-blue-400 transition">
                  End of Tenancy Cleaning
                </Link>
              </li>
              <li>
                <Link href="/services/after-builders-cleaning" className="inline-block py-1.5 hover:text-white active:text-blue-400 transition">
                  After Builders Cleaning
                </Link>
              </li>
              <li>
                <Link href="/services/deep-cleaning" className="inline-block py-1.5 hover:text-white active:text-blue-400 transition">
                  Deep Cleaning
                </Link>
              </li>
              <li>
                <Link href="/services/carpet-cleaning" className="inline-block py-1.5 hover:text-white active:text-blue-400 transition">
                  Carpet Cleaning
                </Link>
              </li>
              <li>
                <Link href="/services/office-cleaning" className="inline-block py-1.5 hover:text-white active:text-blue-400 transition">
                  Office Cleaning
                </Link>
              </li>
              <li>
                <Link href="/services/move-in-move-out-cleaning" className="inline-block py-1.5 hover:text-white active:text-blue-400 transition">
                  Move In / Move Out
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-base font-semibold text-white mb-3">
              Quick Links
            </h4>
            <ul className="space-y-1 text-sm">
              <li>
                <Link href="/about-us" className="inline-block py-1.5 hover:text-white active:text-blue-400 transition font-medium text-blue-400 sm:text-slate-300">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/terms-and-conditions" className="inline-block py-1.5 hover:text-white active:text-blue-400 transition">
                  Terms and Conditions
                </Link>
              </li>
              <li>
                <Link href="/privacy-policy" className="inline-block py-1.5 hover:text-white active:text-blue-400 transition">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/areas-we-cover" className="inline-block py-1.5 hover:text-white active:text-blue-400 transition">
                  Areas We Cover
                </Link>
              </li>
              {siteConfig.analytics.gtmId && (
                <li>
                  <CookieSettingsButton className="inline-block py-1.5 hover:text-white active:text-blue-400 transition cursor-pointer" />
                </li>
              )}
            </ul>
          </div>
        </div>

        <div className="pt-6 border-t border-slate-800 text-xs text-slate-500 flex flex-col sm:flex-row justify-between items-center gap-3 text-center sm:text-left">
          <p>© {new Date().getFullYear()} Starlimp Cleaning Services. All rights reserved.</p>
          <p>Professional Cleaning Services Across East England</p>
        </div>
      </div>
    </footer>
  );
}