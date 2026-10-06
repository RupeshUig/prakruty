import React from "react";
import Link from "next/link";
import { ArrowLeft, Sprout, Database, Layers, Phone, HelpCircle } from "lucide-react";

export const metadata = {
  title: "Page Not Found | Prakruty, Agri-Tech Solutions",
  description: "The page you are looking for does not exist on Prakruty.",
};

export default function NotFound() {
  return (
    <div className="py-24 max-w-xl mx-auto px-4 text-center">
      <div className="w-14 h-14 rounded-2xl bg-[var(--bg-surface-subdued)] border border-[var(--border-subdued)] text-[var(--brand-leaf)] mx-auto flex items-center justify-center mb-6">
        <Sprout className="w-7 h-7" />
      </div>

      <p className="text-xs font-mono font-bold text-[var(--brand-leaf)] uppercase tracking-wider mb-2">
        Error 404 · Uncharted Row
      </p>

      <h1 className="text-3xl sm:text-4xl font-display font-bold text-[var(--text-primary)] mb-3">
        This leaf could not be found
      </h1>

      <p className="text-sm text-[var(--text-muted)] text-body-prose mx-auto mb-8 leading-relaxed">
        The link you followed may have moved or no longer exists. Let us return you to our verified agricultural rows.
      </p>

      <div className="flex flex-wrap items-center justify-center gap-3 mb-10">
        <Link
          href="/"
          className="btn-custom"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Return to Home</span>
        </Link>
        <Link
          href="/services"
          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border border-[var(--border-subdued)] bg-[var(--bg-surface)] text-[var(--text-primary)] text-xs sm:text-sm font-semibold hover:bg-[var(--bg-surface-subdued)] transition-colors"
        >
          <span>Services Overview</span>
        </Link>
      </div>

      <div className="pt-6 border-t border-[var(--border-subdued)] text-xs text-[var(--text-muted)] flex flex-wrap items-center justify-center gap-4">
        <Link href="/data" className="hover:text-[var(--brand-leaf)] underline">Data Intelligence</Link>
        <span>•</span>
        <Link href="/services/vertical-farming" className="hover:text-[var(--brand-leaf)] underline">Vertical Farming R&D</Link>
        <span>•</span>
        <Link href="/about" className="hover:text-[var(--brand-leaf)] underline">About Us</Link>
        <span>•</span>
        <Link href="/contact" className="hover:text-[var(--brand-leaf)] underline">Contact</Link>
      </div>
    </div>
  );
}
