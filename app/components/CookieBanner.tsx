"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { CONSENT_RESET_EVENT, CONSENT_STORAGE_KEY, gtag } from "@/app/lib/analytics";

type Choice = "granted" | "denied";

function applyConsent(choice: Choice) {
  gtag("consent", "update", {
    ad_storage: choice,
    ad_user_data: choice,
    ad_personalization: choice,
    analytics_storage: choice,
  });
}

export default function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let stored: string | null = null;
    try {
      stored = localStorage.getItem(CONSENT_STORAGE_KEY);
    } catch {
      // Storage blocked: show the banner, choice applies to this page view only.
    }
    // Reading localStorage is only possible after mount.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (!stored) setVisible(true);

    const reopen = () => setVisible(true);
    window.addEventListener(CONSENT_RESET_EVENT, reopen);
    return () => window.removeEventListener(CONSENT_RESET_EVENT, reopen);
  }, []);

  const choose = (choice: Choice) => {
    try {
      localStorage.setItem(CONSENT_STORAGE_KEY, choice);
    } catch {
      // Ignore: consent still applies for this page view.
    }
    applyConsent(choice);
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-label="Cookie preferences"
      className="fixed inset-x-3 bottom-[calc(76px+env(safe-area-inset-bottom))] md:bottom-4 md:left-4 md:right-auto md:max-w-md z-50 bg-white border border-slate-200 rounded-2xl shadow-2xl p-5 space-y-4"
    >
      <p className="text-sm text-slate-600 leading-relaxed">
        We use cookies to measure our advertising and improve the site. You can accept or reject
        non-essential cookies. See our{" "}
        <Link href="/privacy-policy" className="font-semibold text-blue-600 hover:underline">
          Privacy Policy
        </Link>
        .
      </p>
      <div className="grid grid-cols-2 gap-2">
        <button
          type="button"
          onClick={() => choose("denied")}
          className="min-h-[44px] rounded-xl border border-slate-300 text-slate-800 text-sm font-semibold hover:bg-slate-100 transition cursor-pointer"
        >
          Reject
        </button>
        <button
          type="button"
          onClick={() => choose("granted")}
          className="min-h-[44px] rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold transition cursor-pointer"
        >
          Accept
        </button>
      </div>
    </div>
  );
}
