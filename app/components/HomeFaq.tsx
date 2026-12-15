import Link from "next/link";

// Answers are taken from the site's own Terms & Conditions and Areas We Cover page.
const faqs = [
  {
    question: "Which areas do you cover?",
    answer:
      "We are based in Peterborough and cover East England. If your town isn't listed on our Areas We Cover page, send us your postcode and we'll check for you.",
  },
  {
    question: "How quickly can you clean?",
    answer:
      "We offer same-day and next-day bookings, subject to availability. The fastest way to check is a quick WhatsApp message.",
  },
  {
    question: "How is my quote worked out?",
    answer:
      "Quotes are based on the details you give us: the service, property size, number of rooms and bathrooms, and its condition. If the property turns out to be very different, we'll always talk to you before changing anything.",
  },
  {
    question: "Are ovens and other appliances included?",
    answer:
      "Yes. End of tenancy, deep and after builders cleans include the oven, fridge and freezer, washing machine and dishwasher, inside and out, at no extra charge. Please switch off and defrost the freezer the day before.",
  },
  {
    question: "What if something is missed?",
    answer:
      "Report it within 7 days with photos and we'll come back and put it right, as long as the property is unchanged and no new occupants have moved in.",
  },
  {
    question: "Do I need to provide anything?",
    answer:
      "Our teams arrive fully equipped. We just need access to the property with working electricity, hot water and lighting. For end of tenancy cleans, the property should be empty of belongings.",
  },
];

export default function HomeFaq() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };

  return (
    <section id="faq" className="py-16 sm:py-24 px-4 sm:px-6 max-w-3xl mx-auto">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <div className="text-center mb-10 sm:mb-12 space-y-3">
        <span className="text-xs font-bold uppercase tracking-wider text-blue-600 bg-blue-50 border border-blue-200/80 px-3 py-1 rounded-full inline-block">
          FAQ
        </span>
        <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight text-balance">
          Frequently Asked Questions
        </h2>
      </div>

      <div className="space-y-3">
        {faqs.map((faq) => (
          <details
            key={faq.question}
            className="group bg-white rounded-2xl border border-slate-200/90 shadow-2xs open:shadow-md transition-shadow"
          >
            <summary className="flex items-center justify-between gap-4 cursor-pointer list-none p-5 sm:p-6 font-bold text-slate-900 [&::-webkit-details-marker]:hidden">
              {faq.question}
              <span className="shrink-0 w-7 h-7 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center text-lg font-black group-open:rotate-45 transition-transform">
                +
              </span>
            </summary>
            <p className="px-5 sm:px-6 pb-5 sm:pb-6 -mt-1 text-sm text-slate-600 leading-relaxed text-pretty">
              {faq.answer}
            </p>
          </details>
        ))}
      </div>

      <p className="text-center text-sm text-slate-500 mt-8">
        Full details in our{" "}
        <Link href="/terms-and-conditions" className="font-semibold text-blue-600 hover:underline">
          Terms & Conditions
        </Link>
        .
      </p>
    </section>
  );
}
