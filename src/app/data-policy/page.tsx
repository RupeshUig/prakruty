"use client";

import React from "react";
import Link from "next/link";
import { useLanguage } from "@/components/LanguageContext";
import { ShieldCheck, Lock, Database, ArrowLeft, CheckCircle2 } from "lucide-react";

export default function DataPolicyPage() {
  const { language } = useLanguage();

  return (
    <div className="py-12 pb-28 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 w-full text-left">
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-[var(--brand-leaf)] hover:underline mb-8"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        <span>Return to Home</span>
      </Link>

      <div className="mb-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--bg-surface-subdued)] border border-[var(--border-subdued)] text-xs font-bold text-[var(--brand-leaf)] mb-3">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>Ethical Data Charter</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-display font-bold text-[var(--text-primary)]">
          Prakruty Agricultural Data Policy
        </h1>
        <p className="mt-3 text-sm font-mono text-[var(--text-muted)]">
          Effective as of October 2026 · Operations in Chhattisgarh, India
        </p>
      </div>

      <div className="space-y-8 text-sm text-[var(--text-muted)] leading-relaxed border-t border-[var(--border-subdued)] pt-8">
        <section>
          <h2 className="text-xl font-bold text-[var(--text-primary)] mb-3">
            1. Principle of Farmer Data Sovereignty
          </h2>
          <p>
            At Prakruty Agri-Tech Solutions, we hold that agricultural observation data belongs fundamentally to the farmer who produced it. When a grower takes a foliar diagnosis photo using our mobile application, the machine learning inference is performed entirely in device memory. No leaf image, diagnosis result, or timestamp is transmitted off the phone unless the user grants explicit, opt-in consent.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-[var(--text-primary)] mb-3">
            2. Scope of Voluntary Regional Contributions
          </h2>
          <p className="mb-3">
            Growers who elect to contribute their diagnostic scans to the <em>Chhattisgarh Crop-Health Dataset</em> do so under transparent conditions:
          </p>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>Pathology Annotations Only:</strong> Only cropped foliar tissue, detected pathogen classes, and confidence scores are stored.
            </li>
            <li>
              <strong>General District Geotagging:</strong> Location tags are generalized to the administrative district level (e.g. Raipur, Durg, Bastar). Exact cadastral parcel numbers or high-precision farm coordinates are stripped.
            </li>
            <li>
              <strong>Zero Identity Leakage:</strong> Datasets contain no phone numbers, names, Aadhaar details, or financial accounts.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-bold text-[var(--text-primary)] mb-3">
            3. Strict Prohibition on Commercial Data Brokering
          </h2>
          <p>
            Prakruty will never sell, lease, or syndicate raw farm records to chemical pesticide manufacturers, agro-chemical marketing agencies, financial institutions, or speculative commodity trading desks. Our dataset exists exclusively to enhance disease diagnostics, early-warning epidemiological advisories, and sustainable, non-extractive botanical research.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-[var(--text-primary)] mb-3">
            4. Academic & Cooperative Research Access
          </h2>
          <p>
            Anonymized aggregations are made available under non-commercial research licenses to registered agricultural universities (such as Indira Gandhi Krishi Vishwavidyalaya), ICAR institutes, and state agricultural departments to formulate early intervention guidelines and support local farmer producer organizations (FPOs).
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-[var(--text-primary)] mb-3">
            5. Inquiries & Data Rights
          </h2>
          <p>
            Growers may request complete deletion of any contributed anonymous records associated with their installation ID by writing to our data stewardship desk at:
          </p>
          <div className="mt-3 p-4 rounded-xl bg-[var(--bg-surface-subdued)] border border-[var(--border-subdued)] font-mono text-xs text-[var(--text-primary)]">
            Data Governance Officer: data@prakruty.com
            <br />
            Prakruty Agri-Tech Solutions, Chhattisgarh, India.
          </div>
        </section>
      </div>
    </div>
  );
}
