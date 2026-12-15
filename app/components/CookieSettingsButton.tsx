"use client";

import { CONSENT_RESET_EVENT } from "@/app/lib/analytics";

// Footer link that reopens the cookie banner so visitors can change their choice.
export default function CookieSettingsButton({ className }: { className?: string }) {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event(CONSENT_RESET_EVENT))}
      className={className}
    >
      Cookie Settings
    </button>
  );
}
