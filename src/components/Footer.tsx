"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useLanguage } from "./LanguageContext";
import { Mail, Check, ArrowRight, MapPin } from "lucide-react";

export const Footer: React.FC = () => {
  const { t, language } = useLanguage();
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail || !newsletterEmail.includes("@")) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubscribed(true);
      setNewsletterEmail("");
    }, 600);
  };

  return (
    <footer className="bg-[var(--bg-surface)] border-t border-[var(--border-subdued)] pt-16 pb-12 transition-colors text-left">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-[var(--border-subdued)]">
          {/* Column 1: Brand Info & Location */}
          <div className="lg:col-span-4">
            <Link href="/" className="flex items-center gap-3 mb-4">
              <div className="relative w-10 h-10 rounded-xl overflow-hidden border border-[var(--border-subdued)] bg-white shrink-0 shadow-2xs">
                <Image
                  src="/logo.png"
                  alt="Prakruty Logo"
                  fill
                  sizes="40px"
                  className="object-contain p-1"
                />
              </div>
              <div>
                <span className="font-display font-bold text-lg text-[var(--text-primary)]">
                  Prakruty
                </span>
                <span className="block text-[11px] font-medium text-[var(--brand-leaf)]">
                  Agri-Tech Solutions
                </span>
              </div>
            </Link>
            <p className="text-sm text-[var(--text-muted)] text-body-prose mb-5 leading-relaxed">
              {language === "hi"
                ? "छत्तीसगढ़ के खेतों से सटीक डेटा एकत्र और विश्लेषण करने वाली कृषि-तकनीक कंपनी। ऑन-डिवाइस रोग निदान और मॉड्यूलर वर्टिकल रैक।"
                : "A data-driven agricultural intelligence company grounded in Chhattisgarh. We build offline on-device leaf diagnostics and modular vertical farming telemetry."}
            </p>
            <div className="space-y-2 text-xs text-[var(--text-muted)]">
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-[var(--brand-leaf)] shrink-0" />
                <span>Raipur – Durg Agricultural Corridor, Chhattisgarh, India</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-[var(--brand-leaf)] shrink-0" />
                <a href="mailto:info@prakruty.com" className="hover:underline font-mono text-[var(--text-primary)] font-medium">
                  info@prakruty.com
                </a>
              </div>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-2">
            <h4 className="text-xs font-bold text-[var(--text-primary)] uppercase tracking-wider mb-4">
              {t.footer.quickLinks}
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/" className="text-[var(--text-muted)] hover:text-[var(--brand-leaf)] transition-colors">
                  {language === "hi" ? "होम" : "Home"}
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-[var(--text-muted)] hover:text-[var(--brand-leaf)] transition-colors">
                  {language === "hi" ? "सेवाएं (हब)" : "Services Hub"}
                </Link>
              </li>
              <li>
                <Link href="/data" className="text-[var(--text-muted)] hover:text-[var(--brand-leaf)] transition-colors">
                  {language === "hi" ? "डेटा ढांचा" : "Data & Field Intelligence"}
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-[var(--text-muted)] hover:text-[var(--brand-leaf)] transition-colors">
                  {language === "hi" ? "हमारे बारे में" : "About Us"}
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-[var(--text-muted)] hover:text-[var(--brand-leaf)] transition-colors">
                  {language === "hi" ? "संपर्क" : "Contact"}
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Agricultural Solutions */}
          <div className="lg:col-span-2">
            <h4 className="text-xs font-bold text-[var(--text-primary)] uppercase tracking-wider mb-4">
              {t.footer.products}
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/services/plant-diagnosis" className="text-[var(--text-muted)] hover:text-[var(--brand-leaf)] transition-colors">
                  {language === "hi" ? "पौधा निदान ऐप (बीटा)" : "Plant Diagnosis App"}
                </Link>
              </li>
              <li>
                <Link href="/services/vertical-farming" className="text-[var(--text-muted)] hover:text-[var(--brand-leaf)] transition-colors">
                  {language === "hi" ? "वर्टिकल फार्मिंग (R&D)" : "Vertical Farming (R&D)"}
                </Link>
              </li>
              <li>
                <Link href="/services/vertical-farming#anatomy" className="text-[var(--text-muted)] hover:text-[var(--brand-leaf)] transition-colors">
                  {language === "hi" ? "रैक संरचना आरेख" : "Rack Anatomy Diagram"}
                </Link>
              </li>
              <li>
                <Link href="/services/vertical-farming#estimator" className="text-[var(--text-muted)] hover:text-[var(--brand-leaf)] transition-colors">
                  {language === "hi" ? "संसाधन अनुमानक" : "Resource Estimator"}
                </Link>
              </li>
              <li>
                <Link href="/services/plant-diagnosis#crops" className="text-[var(--text-muted)] hover:text-[var(--brand-leaf)] transition-colors">
                  {language === "hi" ? "40+ फसल रोग लाइब्रेरी" : "Disease Pathology Library"}
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Newsletter */}
          <div className="lg:col-span-4">
            <h4 className="text-xs font-bold text-[var(--text-primary)] uppercase tracking-wider mb-2">
              {t.footer.newsletterTitle}
            </h4>
            <p className="text-xs text-[var(--text-muted)] mb-4 leading-relaxed">
              {t.footer.newsletterDesc}
            </p>

            {subscribed ? (
              <div className="p-3 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 rounded-lg flex items-center gap-2 text-xs font-medium text-emerald-800 dark:text-emerald-300">
                <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                <span>
                  {language === "hi" ? "धन्यवाद! आप सब्सक्राइब हो चुके हैं।" : "Thank you! You are subscribed to grower updates."}
                </span>
              </div>
            ) : (
              <form onSubmit={handleNewsletterSubmit} className="space-y-2">
                <div className="flex gap-2">
                  <input
                    type="email"
                    required
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    placeholder={t.footer.newsletterPlaceholder}
                    aria-label="Email for newsletter updates"
                    className="flex-1 px-3 py-2 text-xs rounded-lg border border-[var(--border-subdued)] bg-[var(--bg-page)] text-[var(--text-primary)] placeholder-[var(--text-muted)]/60 focus:outline-none focus:ring-2 focus:ring-[var(--brand-sprout)]"
                  />
                  <button
                    type="submit"
                    disabled={loading}
                    className="px-3.5 py-2 text-xs font-semibold rounded-lg bg-[var(--brand-forest)] text-white hover:bg-[var(--brand-leaf)] transition-colors disabled:opacity-50 inline-flex items-center gap-1 cursor-pointer shrink-0"
                  >
                    <span>{loading ? "..." : t.footer.newsletterButton}</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
                <p className="text-[11px] text-[var(--text-muted)]">
                  {language === "hi" ? "कोई स्पैम नहीं। कभी भी अनसब्सक्राइब करें।" : "Zero marketing spam. Unsubscribe anytime with one tap."}
                </p>
              </form>
            )}
          </div>
        </div>

        {/* Bottom Bar: Copyright and Working Legal Links */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[var(--text-muted)]">
          <p>
            © {new Date().getFullYear()} Prakruty Agri-Tech Solutions. Rooted in Chhattisgarh.
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <Link href="/data-policy" className="hover:text-[var(--text-primary)] transition-colors font-medium">
              Data Policy
            </Link>
            <Link href="/privacy" className="hover:text-[var(--text-primary)] transition-colors">
              {t.footer.privacy}
            </Link>
            <Link href="/terms" className="hover:text-[var(--text-primary)] transition-colors">
              {t.footer.terms}
            </Link>
            <span className="font-mono text-[10px]">v1.2-cg</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
