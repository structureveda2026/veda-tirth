"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";

export interface FAQItem {
  question: string;
  answer: string;
}

export function FAQAccordion({
  items,
  includeJsonLd = false,
}: {
  items: FAQItem[];
  includeJsonLd?: boolean;
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const jsonLd = includeJsonLd
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: items.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        })),
      }
    : null;

  return (
    <>
      {jsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      )}
      <div className="space-y-3">
        {items.map((item, idx) => {
          const isOpen = openIndex === idx;
          const panelId = `faq-panel-${idx}`;
          const btnId = `faq-btn-${idx}`;
          return (
            <div
              key={item.question}
              className="rounded-[12px] border border-[#F1DDBB] bg-white overflow-hidden"
            >
              <button
                id={btnId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className="w-full min-h-[52px] px-4 sm:px-5 py-3.5 flex items-center justify-between gap-4 text-left text-[15px] md:text-base font-semibold text-[#2A1A12] hover:bg-[#FFF9EF] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#B8893A]"
              >
                <span>{item.question}</span>
                <ChevronDown
                  className={`w-5 h-5 text-[#7E0F15] shrink-0 transition-transform duration-200 ${
                    isOpen ? "rotate-180" : ""
                  }`}
                  aria-hidden="true"
                />
              </button>
              {isOpen && (
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={btnId}
                  className="px-4 sm:px-5 pb-4 pt-1 text-[15px] text-[#6B5A4A] leading-relaxed border-t border-[#F1DDBB]/60"
                >
                  {item.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </>
  );
}
