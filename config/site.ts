const phoneNumber = process.env.NEXT_PUBLIC_PHONE_NUMBER || "07344979040";

export const siteConfig = {
  name: "Starlimp Cleaning Services",
  url: "https://www.starlimp.co.uk",
  // Single source of truth for opening hours (footer, quote modal and schema).
  hours: {
    display: "Mon - Fri: 09:00am - 06:00pm",
    short: "Mon–Fri, 9am–6pm",
    days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    opens: "09:00",
    closes: "18:00",
  },
  analytics: {
    // Google Tag Manager container ID (e.g. GTM-XXXXXXX). Nothing loads while empty.
    gtmId: process.env.NEXT_PUBLIC_GTM_ID || "",
  },
  contact: {
    phoneDisplay: phoneNumber.replace(/^(\d{5})(\d{6})$/, "$1 $2"),
    phoneHref: `tel:${phoneNumber}`,
    whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "447344979040",
    get whatsappUrl() {
      const msg = encodeURIComponent(
        process.env.NEXT_PUBLIC_WHATSAPP_DEFAULT_MSG ||
          "Hello! I would like to get a quote for a cleaning service."
      );
      return `https://wa.me/${this.whatsappNumber}?text=${msg}`;
    },
  },
};
