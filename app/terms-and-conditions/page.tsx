"use client";

import Link from "next/link";

const termsSections = [
  {
    id: "section-1",
    title: "1. Introduction",
    content: (
      <div className="space-y-3 text-slate-600 text-sm leading-relaxed">
        <p>
          These Terms & Conditions apply to all services provided by CMH Cleaning Services Ltd (operating as Shine Blue Cleaning Services Ltd). By booking a service with us, you confirm acceptance of these Terms.
        </p>
        <p>
          Nothing in these Terms affects your statutory rights under UK consumer law.
        </p>
      </div>
    ),
  },
  {
    id: "section-2",
    title: "2. What's Included as Standard",
    content: (
      <div className="space-y-4">
        <p className="text-slate-600 text-sm leading-relaxed">
          We believe in being upfront about scope. Our cleans are comprehensive, with no hidden exclusions on the essentials.
        </p>

        <div className="bg-slate-50/80 border border-slate-200/80 rounded-xl p-5 space-y-2">
          <h3 className="font-bold text-slate-900 text-sm md:text-base">
            Appliances — Cleaned Inside and Out
          </h3>
          <p className="text-slate-600 text-sm leading-relaxed">
            End of Tenancy, Deep Cleaning and After Builders cleans all include the following appliances cleaned internally and externally as standard, at no extra charge:
          </p>
          <ul className="list-disc list-inside text-slate-700 text-sm space-y-1 pt-1">
            <li>Oven — including interior, racks, trays and glass</li>
            <li>Fridge and freezer — including interior shelves, drawers and seals</li>
            <li>Washing machine — including drum, door seal and detergent drawer</li>
            <li>Dishwasher — including interior, filter and seals</li>
          </ul>
        </div>

        <div className="bg-slate-50/80 border border-slate-200/80 rounded-xl p-5 space-y-2">
          <h3 className="font-bold text-slate-900 text-sm md:text-base">
            Mould and Limescale Treatment
          </h3>
          <p className="text-slate-600 text-sm leading-relaxed">
            Surface mould and limescale — such as around bathroom sealant, grout, tiles, taps and shower screens — are treated as standard in our deep and end of tenancy cleans. We use appropriate products to clean and reduce these as far as the surface allows.
          </p>
          <p className="text-slate-500 text-xs italic pt-1">
            Note: Long-standing structural mould caused by damp or infiltration, and severe scale damage embedded over years, fall outside the scope of a cleaning service and may require specialist remediation or property maintenance. Where we identify such cases, we&apos;ll flag them to you transparently before or during the clean.
          </p>
        </div>

        <div className="bg-slate-50/80 border border-slate-200/80 rounded-xl p-5 space-y-2">
          <h3 className="font-bold text-slate-900 text-sm md:text-base">
            Freezer Preparation
          </h3>
          <p className="text-slate-600 text-sm leading-relaxed">
            So we can clean your freezer thoroughly and safely, we ask that it be switched off and defrosted in advance — ideally the day before your appointment. This simply ensures the best possible result; just let us know if you have any questions about preparing it.
          </p>
        </div>
      </div>
    ),
  },
  {
    id: "section-3",
    title: "3. General Terms",
    content: (
      <div className="space-y-4">
        <div>
          <h3 className="font-bold text-slate-900 text-sm mb-1">3.1 Service Coverage</h3>
          <p className="text-slate-600 text-sm leading-relaxed">
            We operate across London and surrounding areas, and nationwide, subject to availability.
          </p>
        </div>

        <div>
          <h3 className="font-bold text-slate-900 text-sm mb-1">3.2 Property Description & Quote Accuracy</h3>
          <p className="text-slate-600 text-sm leading-relaxed">
            All quotations are based on the information provided at the time of booking. If the actual property differs significantly from what was described — for example in size, number of rooms or bathrooms, level of soiling, volume of furniture, post-construction debris, additional kitchens or outbuildings — we may need to adjust the quotation or scheduled time to reflect the true scope of work.
          </p>
          <p className="text-slate-600 text-sm leading-relaxed mt-2">
            Where this happens, we&apos;ll always communicate any change to you before continuing, so there are no surprises. This includes properties booked under an incorrect size or with undeclared additional areas.
          </p>
        </div>

        <div>
          <h3 className="font-bold text-slate-900 text-sm mb-1">3.3 Access</h3>
          <p className="text-slate-600 text-sm leading-relaxed">
            Safe and uninterrupted access to the property must be provided. Delays exceeding 30 minutes from the agreed start time may affect the time available for the clean or incur a waiting charge, which we&apos;ll discuss with you at the time.
          </p>
        </div>

        <div>
          <h3 className="font-bold text-slate-900 text-sm mb-1">3.4 Utilities</h3>
          <p className="text-slate-600 text-sm leading-relaxed">
            Working electricity, hot water and adequate lighting need to be available during the service. For end of tenancy cleans, the property should be fully vacated of belongings before we arrive, unless agreed otherwise.
          </p>
        </div>

        <div>
          <h3 className="font-bold text-slate-900 text-sm mb-1">3.5 Parking & Congestion Charges</h3>
          <p className="text-slate-600 text-sm leading-relaxed">
            Where applicable, parking costs, congestion charges or access fees are confirmed with you in writing beforehand and are not included unless stated.
          </p>
        </div>
      </div>
    ),
  },
  {
    id: "section-4",
    title: "4. Pricing & Payments",
    content: (
      <div className="space-y-4">
        <div>
          <h3 className="font-bold text-slate-900 text-sm mb-1">4.1 Deposits & Payments</h3>
          <p className="text-slate-600 text-sm leading-relaxed">
            A deposit may be required to secure your booking. The remaining balance is due on completion, unless agreed otherwise in writing.
          </p>
        </div>

        <div>
          <h3 className="font-bold text-slate-900 text-sm mb-1">4.2 Exceptionally Heavy Conditions</h3>
          <p className="text-slate-600 text-sm leading-relaxed">
            Most cleans are fully covered by your quoted price. In rare cases where a property is in an exceptionally neglected, heavily soiled or post-construction condition beyond what was described, additional time may be needed. We&apos;ll always agree any adjustment with you before continuing the work.
          </p>
        </div>

        <div>
          <h3 className="font-bold text-slate-900 text-sm mb-1">4.3 Overdue Invoices</h3>
          <p className="text-slate-600 text-sm leading-relaxed">
            For commercial and account clients, Shine Blue Cleaning reserves the right to recover reasonable interest and administrative costs on overdue invoices where legally permitted.
          </p>
        </div>
      </div>
    ),
  },
  {
    id: "section-5",
    title: "5. Service Terms",
    content: (
      <div className="space-y-4">
        <div>
          <h3 className="font-bold text-slate-900 text-sm mb-1">5.1 Property Preparation</h3>
          <p className="text-slate-600 text-sm leading-relaxed">
            The property should be reasonably accessible before the service begins. Where building works, contractors or other interruptions are ongoing during the clean, this may affect results and completion times.
          </p>
        </div>

        <div>
          <h3 className="font-bold text-slate-900 text-sm mb-1">5.2 Scope of Cleaning</h3>
          <p className="text-slate-600 text-sm leading-relaxed">
            Our cleans cover the agreed areas thoroughly. As with any cleaning service, certain pre-existing conditions sit outside what cleaning alone can resolve — for example permanent stains set into surfaces, paint marks, scratches, structural mould from damp, or general wear and tear. Where we spot something like this, we&apos;ll let you know rather than leave you guessing.
          </p>
        </div>

        <div>
          <h3 className="font-bold text-slate-900 text-sm mb-1">5.3 After Builders Cleaning</h3>
          <p className="text-slate-600 text-sm leading-relaxed">
            After builders and post-construction cleans remove construction dust and debris to a high standard. Because fine dust can continue to settle from surrounding works for a short time afterwards, a small amount of resettling is normal and not a reflection of the clean itself.
          </p>
        </div>
      </div>
    ),
  },
  {
    id: "section-6",
    title: "6. Cancellations & Refunds",
    content: (
      <div className="space-y-4">
        <div>
          <h3 className="font-bold text-slate-900 text-sm mb-1">6.1 Cancellation Policy</h3>
          <ul className="list-disc list-inside text-slate-600 text-sm space-y-1">
            <li><strong className="text-slate-800">More than 48 hours&apos; notice:</strong> Free cancellation.</li>
            <li><strong className="text-slate-800">Less than 48 hours&apos; notice:</strong> The deposit may be retained.</li>
            <li><strong className="text-slate-800">Same-day cancellation, refusal of access or failed entry:</strong> The full booking charge may apply.</li>
          </ul>
        </div>

        <div>
          <h3 className="font-bold text-slate-900 text-sm mb-1">6.2 Refund Policy</h3>
          <p className="text-slate-600 text-sm leading-relaxed">
            Refunds are assessed on a case-by-case basis. We always ask for a reasonable opportunity to return and address any legitimate concern first — see our re-clean guarantee below — before a refund is considered.
          </p>
        </div>
      </div>
    ),
  },
  {
    id: "section-7",
    title: "7. 7-Day Re-Clean Guarantee",
    content: (
      <div className="space-y-3 bg-blue-50/70 border border-blue-200/80 rounded-xl p-5">
        <p className="text-slate-800 font-medium text-sm leading-relaxed">
          We stand behind our work. We offer a 7-day re-clean guarantee on eligible services — significantly longer than the 48-hour window offered by most cleaning companies.
        </p>
        <p className="text-slate-700 text-sm font-semibold">The guarantee applies where:</p>
        <ul className="list-disc list-inside text-slate-700 text-sm space-y-1">
          <li>The property remains unchanged after the service,</li>
          <li>No new occupants have moved in, and</li>
          <li>Any issues are reported to us within 7 days, with photo evidence.</li>
        </ul>
        <p className="text-blue-700 font-bold text-sm pt-1">
          If something&apos;s been missed, we&apos;ll come back and put it right.
        </p>
      </div>
    ),
  },
  {
    id: "section-8",
    title: "8. Damage & Liability",
    content: (
      <div className="space-y-3">
        <p className="text-slate-600 text-sm leading-relaxed">
          Any damage claim should be reported within 48 hours of the service, with supporting photos or evidence, so we can investigate quickly and fairly.
        </p>
        <p className="text-slate-600 text-sm leading-relaxed">
          Shine Blue Cleaning is not liable for pre-existing damage, normal wear and tear, faulty fixtures, poor or aged paintwork, or items that were not securely fitted. Our liability is limited to the value of the cleaning service provided.
        </p>
      </div>
    ),
  },
];

export default function TermsAndConditionsPage() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-800 font-sans py-10">
      <div className="max-w-4xl mx-auto px-6">
        <Link
          href="/"
          className="text-xs font-semibold text-blue-600 hover:text-blue-700 transition mb-6 inline-flex items-center gap-1 bg-blue-50 border border-blue-100 px-3 py-1.5 rounded-lg"
        >
          ← Return to Home
        </Link>

        <header className="bg-white rounded-2xl border border-slate-200/80 p-8 md:p-10 shadow-sm mb-8">
          <div className="flex flex-col sm:flex-row justify-between items-start gap-4">
            <div>
              <span className="inline-block bg-blue-50 text-blue-700 border border-blue-100 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full mb-3">
                Legal & Policy
              </span>
              <h1 className="text-3xl md:text-4xl font-black text-slate-900 tracking-tight mb-3">
                Terms & Conditions
              </h1>
              <p className="text-slate-600 text-base leading-relaxed max-w-2xl">
                Clear, transparent terms designed to protect both our clients and Shine Blue Cleaning Services Ltd — ensuring full clarity before you book.
              </p>
            </div>
            <span className="text-xs font-medium text-slate-500 bg-slate-100 border border-slate-200 px-3 py-1.5 rounded-lg shrink-0">
              Updated: August 2026
            </span>
          </div>
        </header>

        <div className="space-y-6">
          {termsSections.map((section) => (
            <section
              key={section.id}
              id={section.id}
              className="bg-white rounded-2xl border border-slate-200/80 p-6 md:p-8 shadow-sm transition hover:shadow-md"
            >
              <h2 className="text-xl md:text-2xl font-bold text-slate-900 mb-4 pb-3 border-b border-slate-100">
                {section.title}
              </h2>
              {section.content}
            </section>
          ))}
        </div>

        <div className="mt-8 bg-slate-900 text-white p-8 rounded-2xl border border-slate-800 text-center shadow-lg">
          <h3 className="text-lg font-bold mb-2">Final Notes</h3>
          <p className="text-slate-400 text-sm leading-relaxed max-w-2xl mx-auto mb-4">
            Shine Blue Cleaning may update these Terms & Conditions periodically. The current version will always be published on this page.
          </p>
          <p className="text-blue-400 text-sm font-semibold">
            Shine Blue Cleaning — Premium Cleaning Standards across East England.
          </p>
        </div>
      </div>
    </main>
  );
}