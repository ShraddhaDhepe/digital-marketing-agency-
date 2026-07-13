import { useState } from "react";

const faqs = [
  {
    q: "What is a Free Growth Audit?",
    a: "It's a 30-minute strategy call with one of our senior consultants. We analyze your current marketing, identify gaps, and give you a clear roadmap to scale — completely free, no strings attached.",
  },
  {
    q: "How is GrowthEdge different from other agencies?",
    a: "Most agencies sell packages. We build systems. Every strategy is custom-built around your business model, target audience, and growth goals. We're performance-driven — your results are our KPIs.",
  },
  {
    q: "How quickly will I see results?",
    a: "Most of our clients see measurable improvements in lead quality and cost-per-acquisition within the first 30 days. Significant revenue impact typically happens in 60–90 days.",
  },
  {
    q: "What platforms do you work on?",
    a: "We specialize in Meta Ads (Facebook & Instagram), Google Ads, YouTube, and organic content strategies including SEO and LinkedIn for B2B clients.",
  },
  {
    q: "Do I need a large budget to work with you?",
    a: "We typically work best with businesses spending ₹50,000+ per month on marketing. This ensures we have enough data and budget to optimize meaningfully. The free audit will tell you exactly what's right for your budget.",
  },
  {
    q: "What happens after I fill the form?",
    a: "Our team will reach out within 10 minutes (during business hours) to schedule your Growth Audit. You'll be redirected to WhatsApp immediately to confirm the details.",
  },
];

function FAQItem({ q, a }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border border-gray-700 rounded-xl overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-5 py-4 bg-gray-900 hover:bg-gray-800 transition-colors text-left"
        aria-expanded={open}
      >
        <span className="text-white font-semibold text-sm sm:text-base pr-4">
          {q}
        </span>
        <span
          className={`text-yellow-400 text-xl font-bold flex-shrink-0 transition-transform duration-200 ${
            open ? "rotate-45" : ""
          }`}
        >
          +
        </span>
      </button>
      {open && (
        <div className="bg-gray-800/50 px-5 py-4 border-t border-gray-700">
          <p className="text-gray-300 text-sm leading-relaxed">{a}</p>
        </div>
      )}
    </div>
  );
}

export default function FAQ() {
  return (
    <section className="bg-gray-950 py-16 px-4 border-t border-gray-800">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="text-center mb-10">
          <span className="bg-yellow-400/10 text-yellow-400 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-widest border border-yellow-400/30">
            FAQ
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-4 mb-2">
            Frequently Asked Questions
          </h2>
          <p className="text-gray-400 text-sm">
            Everything you need to know before booking your free audit.
          </p>
        </div>

        <div className="space-y-3">
          {faqs.map((faq) => (
            <FAQItem key={faq.q} q={faq.q} a={faq.a} />
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-10">
          <p className="text-gray-400 text-sm mb-4">
            Still have questions? We'd love to help.
          </p>
          <a
            href="#lead-form"
            className="inline-block bg-yellow-400 hover:bg-yellow-300 text-black font-black px-6 py-3 rounded-xl transition-colors text-sm"
          >
            Book Your Free Growth Audit
          </a>
        </div>
      </div>
    </section>
  );
}
