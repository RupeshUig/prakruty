"use client";

import React, { useState } from "react";
import { useLanguage } from "./LanguageContext";
import { CheckCircle2, AlertCircle, Loader2, ArrowRight } from "lucide-react";

export const WaitlistForm: React.FC = () => {
  const { t, language } = useLanguage();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    role: "urbanGrower",
    farmDetails: "",
    botField: "", // Honeypot field for spam prevention
  });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.botField) {
      // Bot detected via honeypot
      setStatus("success");
      return;
    }

    if (!formData.name.trim() || !formData.email.trim() || !formData.email.includes("@")) {
      setStatus("error");
      setErrorMessage(
        language === "hi"
          ? "कृपया अपना नाम और वैध ईमेल पता दर्ज करें।"
          : "Please provide a valid name and email address."
      );
      return;
    }

    setStatus("loading");
    setErrorMessage("");

    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          role: formData.role,
          farmDetails: formData.farmDetails,
          submittedTo: "info@prakruty.com",
        }),
      });

      if (!res.ok) {
        throw new Error("Submission failed");
      }

      setStatus("success");
      setFormData({
        name: "",
        email: "",
        role: "urbanGrower",
        farmDetails: "",
        botField: "",
      });
    } catch {
      setStatus("error");
      setErrorMessage(t.waitlist.errorDesc);
    }
  };

  return (
    <div id="waitlist" className="w-full max-w-xl mx-auto rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subdued)] p-6 sm:p-8 shadow-[var(--card-shadow)]">
      <div className="mb-6">
        <h2 className="text-2xl sm:text-3xl font-display font-bold text-[var(--text-primary)]">
          {t.waitlist.title}
        </h2>
        <p className="mt-2 text-sm text-[var(--text-muted)] text-body-prose">
          {t.waitlist.subtitle}
        </p>
      </div>

      {status === "success" ? (
        <div className="p-6 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-left">
          <div className="flex items-center gap-3 mb-2">
            <CheckCircle2 className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
            <h3 className="font-bold text-lg text-emerald-900 dark:text-emerald-100">
              {t.waitlist.successTitle}
            </h3>
          </div>
          <p className="text-sm text-emerald-800 dark:text-emerald-300 leading-relaxed">
            {t.waitlist.successDesc}
          </p>
          <div className="mt-4 pt-4 border-t border-emerald-200 dark:border-emerald-800 flex items-center justify-between text-xs text-emerald-700 dark:text-emerald-400">
            <span>Confirmation sent to: <strong>info@prakruty.com</strong></span>
            <button
              type="button"
              onClick={() => setStatus("idle")}
              className="font-bold underline cursor-pointer"
            >
              {language === "hi" ? "दूसरा नाम जोड़ें" : "Submit another response"}
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4 text-left">
          {/* Honeypot field (hidden from real users, catches bots) */}
          <div className="hidden" aria-hidden="true">
            <label htmlFor="website_url">Leave empty</label>
            <input
              type="text"
              id="website_url"
              tabIndex={-1}
              autoComplete="off"
              value={formData.botField}
              onChange={(e) => setFormData({ ...formData, botField: e.target.value })}
            />
          </div>

          {/* Full Name */}
          <div>
            <label htmlFor="waitlist_name" className="block text-xs font-semibold text-[var(--text-primary)] uppercase tracking-wider mb-1.5">
              {t.waitlist.fullName} <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              id="waitlist_name"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder={language === "hi" ? "जैसे: राजेश कुमार" : "e.g. Ramesh Patel"}
              className="w-full px-3.5 py-2.5 rounded-lg border border-[var(--border-subdued)] bg-[var(--bg-page)] text-[var(--text-primary)] text-sm focus:outline-none focus:ring-2 focus:ring-[var(--brand-sprout)] transition-colors"
            />
          </div>

          {/* Email Address */}
          <div>
            <label htmlFor="waitlist_email" className="block text-xs font-semibold text-[var(--text-primary)] uppercase tracking-wider mb-1.5">
              {t.waitlist.email} <span className="text-red-500">*</span>
            </label>
            <input
              type="email"
              id="waitlist_email"
              required
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              placeholder="you@example.com"
              className="w-full px-3.5 py-2.5 rounded-lg border border-[var(--border-subdued)] bg-[var(--bg-page)] text-[var(--text-primary)] text-sm focus:outline-none focus:ring-2 focus:ring-[var(--brand-sprout)] transition-colors"
            />
          </div>

          {/* Role selector */}
          <div>
            <label htmlFor="waitlist_role" className="block text-xs font-semibold text-[var(--text-primary)] uppercase tracking-wider mb-1.5">
              {t.waitlist.roleLabel}
            </label>
            <select
              id="waitlist_role"
              value={formData.role}
              onChange={(e) => setFormData({ ...formData, role: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-lg border border-[var(--border-subdued)] bg-[var(--bg-page)] text-[var(--text-primary)] text-sm focus:outline-none focus:ring-2 focus:ring-[var(--brand-sprout)] transition-colors cursor-pointer"
            >
              <option value="urbanGrower">{t.waitlist.roleOptions.urbanGrower}</option>
              <option value="smallFarmer">{t.waitlist.roleOptions.smallFarmer}</option>
              <option value="greenhouseOperator">{t.waitlist.roleOptions.greenhouseOperator}</option>
              <option value="researcher">{t.waitlist.roleOptions.researcher}</option>
              <option value="investor">{t.waitlist.roleOptions.investor}</option>
              <option value="other">{t.waitlist.roleOptions.other}</option>
            </select>
          </div>

          {/* Optional crops or terrace note */}
          <div>
            <label htmlFor="waitlist_farm" className="block text-xs font-semibold text-[var(--text-primary)] uppercase tracking-wider mb-1.5">
              {language === "hi" ? "फसल या छत का विवरण (वैकल्पिक)" : "Crops or garden details (optional)"}
            </label>
            <input
              type="text"
              id="waitlist_farm"
              value={formData.farmDetails}
              onChange={(e) => setFormData({ ...formData, farmDetails: e.target.value })}
              placeholder={language === "hi" ? "जैसे: 2 एकड़ टमाटर, या 50 गमले" : "e.g. 2-acre tomato field, or 40 terrace pots"}
              className="w-full px-3.5 py-2.5 rounded-lg border border-[var(--border-subdued)] bg-[var(--bg-page)] text-[var(--text-primary)] text-sm focus:outline-none focus:ring-2 focus:ring-[var(--brand-sprout)] transition-colors"
            />
          </div>

          {/* Error Banner */}
          {status === "error" && (
            <div className="p-3 rounded-lg bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-800 flex items-center gap-2 text-xs text-red-800 dark:text-red-300">
              <AlertCircle className="w-4 h-4 shrink-0 text-red-600" />
              <span>{errorMessage || t.waitlist.errorDesc}</span>
            </div>
          )}

          {/* Primary Submit Button */}
          <button
            type="submit"
            disabled={status === "loading"}
            className="btn-custom w-full disabled:opacity-60"
          >
            {status === "loading" ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>{t.waitlist.submitting}</span>
              </>
            ) : (
              <>
                <span>{t.waitlist.submitButton}</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>

          <p className="text-[11px] text-[var(--text-muted)] text-center">
            {t.waitlist.privacyNote}
          </p>
        </form>
      )}
    </div>
  );
};
