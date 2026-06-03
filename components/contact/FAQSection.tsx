"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

const faqs = [
  {
    q: "What types of security services does RKS provide?",
    a: "Royal Kings Securities provides a comprehensive range of services including security guards, PSOs, bouncers, gunmen, event security, escort teams, housekeeping, valet drivers, porters, facility management, electricians, plumbers, labour and more.",
  },
  {
    q: "How quickly can RKS deploy security personnel?",
    a: "We offer quick deployment within 24–48 hours for most requirements. For urgent or emergency deployments, we can often arrange personnel within 4–8 hours depending on availability and location.",
  },
  {
    q: "Are your security guards verified and trained?",
    a: "Yes. All our personnel undergo thorough background verification including police checks, identity validation and previous employment verification. They also complete rigorous training programs covering physical fitness, emergency protocols, communication and legal awareness.",
  },
  {
    q: "Does RKS operate outside Rajasthan?",
    a: "Yes, we have a pan-India presence with operations in Rajasthan, Uttarakhand, Delhi NCR, Gujarat and other states. We can deploy personnel across India for your requirements.",
  },
  {
    q: "Do you provide security for large-scale events?",
    a: "Absolutely. We have managed security for major events including IPL matches, premier league cricket tournaments, TEDx events, corporate conferences and cultural events with crowds of 10,000+. We offer complete event security packages.",
  },
  {
    q: "How do I get a quote for security services?",
    a: "You can get a free quote by filling out our contact form on this page, calling us at +91 99838 31205, or messaging us on WhatsApp. We&apos;ll assess your requirements and provide a customized proposal within 24 hours.",
  },
  {
    q: "Does RKS provide armed security guards and gunmen?",
    a: "Yes, we provide licensed armed gunmen and PSOs for high-security requirements. All armed personnel hold valid licenses and undergo specialized training in weapon handling, threat assessment and close protection.",
  },
  {
    q: "Can RKS provide long-term security contracts for businesses?",
    a: "Yes, we offer flexible contracts — from single-day event coverage to long-term annual contracts for corporate offices, retail chains, factories and residential complexes. We can tailor a package to suit your budget and needs.",
  },
];

export default function FAQSection() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="py-20 bg-navy-950">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="section-subtitle">Common Questions</p>
          <h2 className="section-title">
            Frequently Asked <span className="text-gradient-gold">Questions</span>
          </h2>
          <div className="gold-divider" />
        </div>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className={`border rounded-sm transition-all duration-300 ${
                open === i ? "border-gold-500/50 bg-navy-900" : "border-white/10 bg-navy-900/50 hover:border-white/20"
              }`}
            >
              <button
                id={`faq-item-${i}`}
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between gap-4 p-5 text-left"
              >
                <span className={`text-sm font-semibold leading-snug ${open === i ? "text-gold-400" : "text-white"}`}>
                  {faq.q}
                </span>
                <span className="flex-shrink-0">
                  {open === i ? (
                    <ChevronUp className="w-4 h-4 text-gold-400" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-white/40" />
                  )}
                </span>
              </button>
              {open === i && (
                <div className="px-5 pb-5">
                  <div className="w-full h-px bg-gold-500/20 mb-4" />
                  <p className="text-white/60 text-sm leading-relaxed">{faq.a}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
