"use client";

import React, { useState } from "react";
import { FAQS } from "@/data/crops";
import { useLanguage } from "./LanguageContext";
import { ChevronDown } from "lucide-react";

export const FAQAccordion: React.FC = () => {
  const { language } = useLanguage();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <div className="w-full space-y-3">
      {FAQS.map((faq, index) => {
        const isOpen = openIndex === index;
        return (
          <div
            key={index}
            className="rounded-xl border border-[var(--border-subdued)] bg-[var(--bg-surface)] overflow-hidden transition-colors"
          >
            <button
              type="button"
              onClick={() => toggle(index)}
              aria-expanded={isOpen}
              aria-controls={`faq-answer-${index}`}
              className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 cursor-pointer focus:outline-none focus:bg-[var(--bg-surface-subdued)]"
            >
              <span className="font-semibold text-sm sm:text-base text-[var(--text-primary)]">
                {language === "hi" ? faq.hindiQuestion : faq.question}
              </span>
              <ChevronDown
                className={`w-4 h-4 shrink-0 text-[var(--text-muted)] transition-transform duration-200 ${
                  isOpen ? "rotate-180 text-[var(--brand-leaf)]" : ""
                }`}
                aria-hidden="true"
              />
            </button>
            {isOpen && (
              <div
                id={`faq-answer-${index}`}
                role="region"
                className="px-5 pb-5 pt-1 text-sm text-[var(--text-muted)] text-body-prose border-t border-[var(--border-subdued)]/60"
              >
                <p className="leading-relaxed">
                  {language === "hi" ? faq.hindiAnswer : faq.answer}
                </p>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};
