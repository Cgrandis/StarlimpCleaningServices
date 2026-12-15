import { MessageCircle, ReceiptText, Sparkles } from "lucide-react";

const steps = [
  {
    icon: MessageCircle,
    title: "Message or call us",
    description:
      "Send us the service you need, the property size and your preferred date on WhatsApp, or give us a call.",
  },
  {
    icon: ReceiptText,
    title: "Get your quote",
    description:
      "We price the job from the details you give us and confirm a slot, with same-day or next-day availability where possible.",
  },
  {
    icon: Sparkles,
    title: "We clean, you relax",
    description:
      "A vetted, fully equipped team does the job. If anything was missed, our 7-day re-clean guarantee has you covered.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-white border-y border-slate-200/80 py-16 sm:py-24 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16 space-y-3">
          <span className="text-xs font-bold uppercase tracking-wider text-blue-600 bg-blue-50 border border-blue-200/80 px-3 py-1 rounded-full inline-block">
            How It Works
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight text-balance">
            Booked in Three Simple Steps
          </h2>
        </div>

        <ol className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {steps.map((step, index) => (
            <li
              key={step.title}
              className="relative bg-slate-50 p-6 sm:p-8 rounded-3xl border border-slate-200/90"
            >
              <span className="absolute top-6 right-6 text-5xl font-black text-slate-200 leading-none select-none">
                {index + 1}
              </span>
              <div className="w-12 h-12 rounded-2xl bg-blue-600 text-white flex items-center justify-center mb-6 shadow-2xs">
                <step.icon className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2.5">{step.title}</h3>
              <p className="text-slate-600 text-sm leading-relaxed text-pretty">{step.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
