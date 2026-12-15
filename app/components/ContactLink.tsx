"use client";

import { useEffect, useState } from "react";
import { siteConfig } from "@/config/site";
import { getWhatsappUrl, trackContact, type ContactMethod } from "@/app/lib/analytics";

interface ContactLinkProps {
  method: ContactMethod;
  /** Where the button is, sent to GTM as cta_location (e.g. "navbar", "mobile_bar"). */
  location: string;
  className?: string;
  onClick?: () => void;
  children: React.ReactNode;
}

// Every phone / WhatsApp link on the site goes through here so each click is tracked.
export default function ContactLink({ method, location, className, onClick, children }: ContactLinkProps) {
  const [whatsappUrl, setWhatsappUrl] = useState(siteConfig.contact.whatsappUrl);

  useEffect(() => {
    // The campaign reference lives in sessionStorage, readable only after mount.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (method === "whatsapp") setWhatsappUrl(getWhatsappUrl());
  }, [method]);

  const isWhatsapp = method === "whatsapp";

  return (
    <a
      href={isWhatsapp ? whatsappUrl : siteConfig.contact.phoneHref}
      target={isWhatsapp ? "_blank" : undefined}
      rel={isWhatsapp ? "noopener noreferrer" : undefined}
      onClick={() => {
        trackContact(method, location);
        onClick?.();
      }}
      className={className}
    >
      {children}
    </a>
  );
}
