import { siteConfig } from "@/config/site";

const services = [
  "End of Tenancy Cleaning",
  "After Builders Cleaning",
  "Deep Cleaning",
  "Carpet Cleaning",
  "Office & Commercial Cleaning",
  "Move In / Move Out Cleaning",
];

export default function LocalBusinessSchema() {
  const schemaData = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${siteConfig.url}/#organization`,
    "name": siteConfig.name,
    "image": `${siteConfig.url}/starlimp_name_1.1.png`,
    "logo": `${siteConfig.url}/starlimp_name_1.1.png`,
    "url": siteConfig.url,
    "telephone": `+${siteConfig.contact.whatsappNumber}`,
    "priceRange": "££",
    "description": "Family-run cleaning business based in Peterborough providing fast, reliable, and professional domestic and commercial cleaning services across East England.",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Peterborough",
      "addressRegion": "Cambridgeshire",
      "addressCountry": "GB"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 52.5726,
      "longitude": -0.2427
    },
    "areaServed": [
      { "@type": "City", "name": "Peterborough" },
      { "@type": "AdministrativeArea", "name": "Cambridgeshire" },
      { "@type": "AdministrativeArea", "name": "East of England" }
    ],
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": siteConfig.hours.days,
        "opens": siteConfig.hours.opens,
        "closes": siteConfig.hours.closes
      }
    ],
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "Cleaning Services",
      "itemListElement": services.map((name) => ({
        "@type": "Offer",
        "itemOffered": { "@type": "Service", "name": name }
      }))
    }
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
    />
  );
}
