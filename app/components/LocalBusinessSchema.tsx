export default function LocalBusinessSchema() {
  const schemaData = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    //"@id": "https://starlimp.co.uk/#organization", // Replace with your actual domain
    "name": "Starlimp Cleaning Services",
    "image": "https://starlimp.co.uk/starlimp_name_1.1.png",
    "logo": "https://starlimp.co.uk/starlimp_name_1.1.png",
    "url": "https://starlimp.co.uk",
    "telephone": "+447344979040",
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
      {
        "@type": "City",
        "name": "Peterborough"
      },
      {
        "@type": "AdministrativeArea",
        "name": "Cambridgeshire"
      },
      {
        "@type": "AdministrativeArea",
        "name": "East of England"
      }
    ],
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday"
        ],
        "opens": "09:00",
        "closes": "18:00"
      }
    ],
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "Cleaning Services",
      "itemListElement": [
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "House & Apartment Cleaning"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Deep Cleaning"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "End of Tenancy Cleaning"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Office & Business Cleaning"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Move-in & Move-out Cleaning"
          }
        }
      ]
    }
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
    />
  );
}