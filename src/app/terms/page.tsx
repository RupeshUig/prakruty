import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata = {
  title: "Terms of Service | Prakruty, Agri-Tech Solutions",
  description: "Terms of service for Prakruty, Agri-Tech Solutions.",
};

export default function TermsPage() {
  return (
    <div className="py-16 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-left">
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--brand-leaf)] hover:underline mb-8"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        <span>Back to Home</span>
      </Link>

      <h1 className="text-3xl sm:text-4xl font-display font-bold text-[var(--text-primary)] mb-4">
        Terms of Service
      </h1>
      <p className="text-xs font-mono text-[var(--text-muted)] mb-8">
        Last updated: October 2026 · Prakruty, Agri-Tech Solutions
      </p>

      <div className="space-y-6 text-sm text-[var(--text-muted)] text-body-prose leading-relaxed">
        <section>
          <h2 className="text-lg font-bold text-[var(--text-primary)] mb-2">1. Educational & Diagnostic Advisory Notice</h2>
          <p>
            Prakruty provides on-device diagnostic insights and eco-friendly treatment suggestions based on computer vision models trained on botanical research. While our models target high accuracy, agricultural outcomes depend on local weather, soil fertility, seed genetics, and water chemistry. Our suggestions should complement, not replace, certified agronomic field verification.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-[var(--text-primary)] mb-2">2. Hardware R&D Prototypes</h2>
          <p>
            Vertical farming racks and hydroponic test units are provided for evaluation, pilot testing, and research collaboration under closed trial agreements.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-[var(--text-primary)] mb-2">3. Intellectual Property</h2>
          <p>
            All proprietary model architectures, rack structural designs, and brand marks belong to Prakruty Agri-Tech Solutions.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-[var(--text-primary)] mb-2">4. Contact Information</h2>
          <p>
            Questions regarding terms or commercial agreements may be directed to{" "}
            <a href="mailto:info@prakruty.com" className="text-[var(--brand-leaf)] underline font-medium">
              info@prakruty.com
            </a>.
          </p>
        </section>
      </div>
    </div>
  );
}
