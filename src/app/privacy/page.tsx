import React from "react";
import Link from "next/link";
import { ArrowLeft, ShieldCheck } from "lucide-react";

export const metadata = {
  title: "Privacy Policy | Prakruty, Agri-Tech Solutions",
  description: "Privacy policy for Prakruty plant diagnosis app, data models, and website.",
};

export default function PrivacyPage() {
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
        Privacy Policy
      </h1>
      <p className="text-xs font-mono text-[var(--text-muted)] mb-8">
        Last updated: October 2026 · Prakruty, Agri-Tech Solutions (Chhattisgarh, India)
      </p>

      <div className="space-y-6 text-sm text-[var(--text-muted)] text-body-prose leading-relaxed">
        <section>
          <h2 className="text-lg font-bold text-[var(--text-primary)] mb-2">1. On-Device Image Processing</h2>
          <p>
            The Prakruty AI diagnosis application processes plant leaf photographs directly on your device. We do not upload your raw leaf photographs to external servers unless you explicitly opt in to contribute anonymous leaf pathology specimens for regional agronomic research in Chhattisgarh.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-[var(--text-primary)] mb-2">2. Information We Collect</h2>
          <p>
            When you join our waitlist, request a hardware demo, or contact our team, we collect your name, email address, grower category, and any crop details you choose to share. This information is used strictly to communicate beta download links and technical specifications.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-[var(--text-primary)] mb-2">3. Zero Data Sale</h2>
          <p>
            We do not sell, rent, or monetize your farm data, email, or personal identity with third-party advertising networks, data brokers, or commercial pesticide dealers. For details on our farmer data rights charter, read our dedicated <Link href="/data-policy" className="text-[var(--brand-leaf)] underline font-medium">Data Policy</Link>.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-[var(--text-primary)] mb-2">4. Contact Inquiries</h2>
          <p>
            For privacy inquiries or to delete your waitlist submission, contact us directly at{" "}
            <a href="mailto:info@prakruty.com" className="text-[var(--brand-leaf)] underline font-medium font-mono">
              info@prakruty.com
            </a>.
          </p>
        </section>
      </div>
    </div>
  );
}
