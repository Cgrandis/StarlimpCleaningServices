"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Phone } from "lucide-react";
import QuoteModal from "@/app/components/QuoteModal";
import ContactLink from "@/app/components/ContactLink";
import { siteConfig } from "@/config/site";

export default function Navbar() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-2xs">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          
          <Link 
            href="/" 
            className="flex items-center min-h-[44px] py-1 transition-opacity hover:opacity-90 active:scale-[0.98] transition-transform"
            aria-label="Starlimp Cleaning Services - Home"
          >
            <Image
              src="/starlimp_name_1.1.png"
              alt="Starlimp Cleaning Services"
              width={180}
              height={40}
              className="h-9 sm:h-10 w-auto max-w-[160px] sm:max-w-[200px] object-contain"
              priority
            />
          </Link>

          <nav className="hidden md:flex items-center gap-8 text-sm font-semibold text-slate-600">
            <Link href="/about-us" className="hover:text-blue-600 transition py-2">
              About Us
            </Link>
            <Link href="/#services" className="hover:text-blue-600 transition py-2">
              Services
            </Link>
            <Link href="/areas-we-cover" className="hover:text-blue-600 transition py-2">
              Areas We Cover
            </Link>
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <ContactLink
              method="phone"
              location="navbar"
              className="hidden md:flex items-center gap-1.5 min-h-[44px] px-2 text-sm font-bold text-slate-800 hover:text-blue-600 transition"
            >
              <Phone className="w-4 h-4 text-blue-600" />
              {siteConfig.contact.phoneDisplay}
            </ContactLink>
            <button
              onClick={() => setIsModalOpen(true)}
              aria-haspopup="dialog"
              aria-expanded={isModalOpen}
              className="min-h-[44px] flex items-center justify-center bg-blue-600 hover:bg-blue-700 active:scale-[0.98] text-white text-xs sm:text-sm font-semibold px-4 py-2 rounded-xl shadow-2xs transition-all cursor-pointer"
            >
              Get a Quote
            </button>
          </div>
        </div>
      </header>

      <QuoteModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  );
}