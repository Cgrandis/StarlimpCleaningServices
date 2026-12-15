"use client";

import Link from "next/link";

const privacySections = [
  {
    id: "section-1",
    title: "1. Introduction",
    content: (
      <p className="text-slate-600 text-sm leading-relaxed">
        This Privacy Policy describes how Starlimp Cleaning Services collects, uses, and protects your personal information. We are committed to protecting your privacy and complying with all applicable data protection laws.
      </p>
    ),
  },
  {
    id: "section-2",
    title: "2. Information We Collect",
    content: (
      <p className="text-slate-600 text-sm leading-relaxed">
        We may collect personal information such as your name, address, phone number, email address, and details about the cleaning services you request. This information is collected when you contact us, book services, or use our website.
      </p>
    ),
  },
  {
    id: "section-3",
    title: "3. How We Use Your Information",
    content: (
      <p className="text-slate-600 text-sm leading-relaxed">
        We use your information to provide you with our cleaning services, process payments, communicate with you about your bookings, and improve our services.
      </p>
    ),
  },
  {
    id: "section-4",
    title: "4. Information Sharing",
    content: (
      <p className="text-slate-600 text-sm leading-relaxed">
        We do not share your personal information with third parties except where required by law or with your consent.
      </p>
    ),
  },
  {
    id: "section-5",
    title: "5. Security",
    content: (
      <p className="text-slate-600 text-sm leading-relaxed">
        We implement appropriate security measures to protect your personal information from unauthorized access, use, or disclosure.
      </p>
    ),
  },
  {
    id: "section-6",
    title: "6. Your Rights",
    content: (
      <p className="text-slate-600 text-sm leading-relaxed">
        You have the right to access, rectify, and erase your personal information. You can also object to the processing of your personal information in certain circumstances. Please contact us if you wish to exercise these rights.
      </p>
    ),
  },
  {
    id: "section-7",
    title: "7. Cookies",
    content: (
      <p className="text-slate-600 text-sm leading-relaxed">
        Our website uses cookies to enhance your experience. Our Cookie Policy provides more details.
      </p>
    ),
  },
  {
    id: "section-8",
    title: "8. Contact Us",
    content: (
      <div className="space-y-3">
        <p className="text-slate-600 text-sm leading-relaxed">
          For any questions or concerns regarding this Privacy Policy, please contact us.
        </p>
        <div className="pt-2">
          <Link
            href="/#contact"
            className="inline-block bg-blue-600 text-white text-xs font-bold px-4 py-2 rounded-lg hover:bg-blue-700 transition"
          >
            Get in Touch
          </Link>
        </div>
      </div>
    ),
  },
];

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-800 font-sans pb-20">
       <div className="max-w-4xl mx-auto px-6 pt-8">
        <Link
          href="/"
          className="text-sm font-medium text-blue-600 hover:underline mb-6 inline-block"
        >
          ← Back to Home
        </Link>

        <header className="bg-white rounded-2xl border border-slate-200 p-8 md:p-10 shadow-sm mb-8">
          <div className="flex justify-between items-start gap-4">
            <div>
              <span className="inline-block bg-slate-100 text-slate-700 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full mb-3">
                Legal & Policy
              </span>
              <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight mb-3">
                Privacy Policy
              </h1>
              <p className="text-slate-600 text-base leading-relaxed max-w-2xl">
                Starlimp Cleaning Services Privacy Policy
              </p>
            </div>
            <span className="text-xs font-semibold text-slate-400 bg-slate-50 border border-slate-200 px-3 py-1 rounded-md shrink-0 whitespace-nowrap">
              Last updated: June 2026
            </span>
          </div>
        </header>

        <div className="space-y-6">
          {privacySections.map((section) => (
            <section
              key={section.id}
              id={section.id}
              className="bg-white rounded-2xl border border-slate-200 p-6 md:p-8 shadow-sm"
            >
              <h2 className="text-xl font-bold text-slate-900 mb-3 pb-2 border-b border-slate-100">
                {section.title}
              </h2>
              {section.content}
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}