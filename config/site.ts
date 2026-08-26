export const siteConfig = {
  name: "Shine Blue Cleaning",
  contact: {
    phoneDisplay: process.env.NEXT_PUBLIC_PHONE_NUMBER || "07344979040",
    phoneHref: `tel:${process.env.NEXT_PUBLIC_PHONE_NUMBER || "07344979040"}`,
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