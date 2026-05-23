import React, { useState } from "react";
import { FAQS } from "../data";
import { ChevronDown, ChevronUp, HelpCircle } from "lucide-react";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0); // First open by default to encourage reading

  const toggleAccordion = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section className="bg-neutral-950 py-16 lg:py-24 text-left" id="faq-section">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center space-y-4 mb-14">
          <span className="font-mono text-xs font-bold uppercase tracking-widest text-yellow-400">
            COMMON CONCERNS RESOLVED
          </span>
          <h2 className="font-heading text-3xl font-black text-white md:text-4xl uppercase tracking-tight">
            Frequently Asked Questions <span className="text-yellow-400">Answered Simply</span>
          </h2>
          <p className="text-neutral-400 text-xs sm:text-sm max-w-xl mx-auto">
            We value full integrity and transparency above all. If you have any questions not covered below, reach out as soon as we connect on WhatsApp!
          </p>
        </div>

        {/* Accordion Layout */}
        <div className="space-y-4" id="faq-accordion-group">
          {FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;

            return (
              <div 
                key={idx}
                className="border border-neutral-950 bg-neutral-950 rounded-sm overflow-hidden"
              >
                {/* Accordion Trigger Header */}
                <button
                  onClick={() => toggleAccordion(idx)}
                  className="w-full flex justify-between items-center p-5 text-left font-sans text-sm sm:text-base font-bold text-white uppercase hover:bg-neutral-900/65 transition-all select-none gap-4 cursor-pointer"
                  id={`faq-trigger-${idx}`}
                >
                  <span className="flex items-center gap-3">
                    <span className="font-mono text-xs text-yellow-500 font-bold bg-neutral-900 h-6 w-6 rounded-full flex items-center justify-center shrink-0">?</span>
                    <span className="leading-snug">{faq.question}</span>
                  </span>
                  
                  {isOpen ? (
                    <ChevronUp className="h-5 w-5 text-yellow-400 shrink-0" />
                  ) : (
                    <ChevronDown className="h-5 w-5 text-neutral-500 shrink-0" />
                  )}
                </button>

                {/* Accordion Answer Content */}
                {isOpen && (
                  <div 
                    className="p-5 pt-0 text-neutral-400 text-xs sm:text-sm font-sans leading-relaxed border-t border-neutral-950/20 bg-neutral-950 bg-gradient-to-b from-neutral-900/10 to-transparent"
                    id={`faq-answer-${idx}`}
                  >
                    <p className="pl-9">{faq.answer}</p>
                  </div>
                )}

              </div>
            );
          })}
        </div>

        {/* Final assurance text */}
        <div className="mt-12 text-center bg-yellow-400/[0.02] border border-yellow-400/10 p-5 rounded-sm">
          <p className="text-xs text-neutral-400">
            Have a highly specific custom database, API, or multi-vendor store idea? <strong className="text-white">Yes, we can support that too!</strong> Grab this promotional slot index first and explain details during our initial sitemap onboarding.
          </p>
        </div>

      </div>
    </section>
  );
}
