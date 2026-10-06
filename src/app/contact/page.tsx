"use client";

import React, { Suspense } from "react";
import { useLanguage } from "@/components/LanguageContext";
import { ContactForm } from "@/components/ContactForm";

export default function ContactPage() {
  const { t, language } = useLanguage();

  return (
    <div className="py-12 pb-28 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full text-left">
      {/* Page Header */}
      <div className="max-w-3xl mb-12">
        <h1 className="text-4xl sm:text-5xl font-display font-bold text-[var(--text-primary)]">
          {t.contactPage.heading}
        </h1>
        <p className="mt-4 text-base sm:text-lg text-[var(--text-muted)] text-body-prose">
          {t.contactPage.intro}
        </p>
      </div>

      {/* Adaptive Contact Form & Direct Details */}
      <Suspense fallback={<div className="p-8 text-center text-sm text-[var(--text-muted)]">Loading contact options...</div>}>
        <ContactForm />
      </Suspense>
    </div>
  );
}
