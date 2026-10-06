"use client";

import React, { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { useLanguage } from "./LanguageContext";
import {
  CheckCircle2,
  AlertCircle,
  Loader2,
  Send,
  MessageSquare,
  Mail,
  MapPin,
  Sparkles,
  Info
} from "lucide-react";

export const ContactForm: React.FC = () => {
  const { t, language } = useLanguage();
  const searchParams = useSearchParams();

  const [role, setRole] = useState<"grower" | "researcher" | "greenhouse" | "data-partner" | "investor" | "other">("grower");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subjectDetails: "",
    message: "",
    botField: "",
  });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  // Read URL query parameters for pre-filling (e.g. from Estimator or Data page CTAs)
  useEffect(() => {
    const intent = searchParams.get("intent");
    const racks = searchParams.get("racks");
    const crop = searchParams.get("crop");
    const estWater = searchParams.get("estWater");
    const estPower = searchParams.get("estPower");
    const estYield = searchParams.get("estYield");

    if (intent === "vertical-farming-pilot" || racks) {
      setRole("greenhouse");
      setFormData((prev) => ({
        ...prev,
        subjectDetails: `Pilot Expression: ${racks || "4"} Racks - ${crop || "Leafy Greens"}`,
        message: `Hello Prakruty Hardware Team,\n\nI am expressing interest in participating in the Vertical Farming R&D pilot.\n- Target Units: ${racks || "4"} racks\n- Target Crop: ${crop || "Leafy Greens"}\n- Estimated Resource Modeling: ${estWater || "XX"}L water/mo, ${estPower || "XX"} kWh power/mo, ${estYield || "XX"} kg harvest/mo.\n\nPlease share pilot criteria and hardware site requirements.`,
      }));
    } else if (intent === "data") {
      setRole("data-partner");
      setFormData((prev) => ({
        ...prev,
        subjectDetails: "Inquiry Regarding Chhattisgarh Crop-Health Dataset Access",
        message: "Hello Prakruty Data Team,\n\nWe would like to discuss accessing the anonymized Chhattisgarh agricultural dataset for regional research or cooperative crop protection.",
      }));
    } else if (intent === "info-pack") {
      setRole("greenhouse");
      setFormData((prev) => ({
        ...prev,
        subjectDetails: "Request for Vertical Farming R&D Info Pack",
        message: "Hello,\n\nPlease send the engineering information pack with CAD dimensions, plumbing schematics, and sensor telemetry specs.",
      }));
    } else if (intent === "demo") {
      setRole("grower");
      setFormData((prev) => ({
        ...prev,
        subjectDetails: "Demonstration Request for Beta Diagnostics",
        message: "I would like to request an on-field demo of the offline diagnosis app for our local farm cohort.",
      }));
    }
  }, [searchParams]);

  const rolePlaceholders: Record<string, { en: string; hi: string; detailLabel: { en: string; hi: string } }> = {
    grower: {
      en: "Tell us about what you grow in Chhattisgarh (e.g. paddy, tomatoes, chilies), your district, and leaf issues faced...",
      hi: "आप छत्तीसगढ़ में क्या उगाते हैं (जैसे धान, टमाटर, मिर्च), आपका जिला और फसलों में आने वाली समस्याएं...",
      detailLabel: {
        en: "Farm size & District in Chhattisgarh",
        hi: "खेत का आकार एवं छत्तीसगढ़ में आपका जिला",
      },
    },
    researcher: {
      en: "Mention your university/institution (e.g. IGKV Raipur), department, and the pathology data you wish to collaborate on...",
      hi: "अपनी संस्था (जैसे आईजीकेवी रायपुर), विभाग और जिस पादप रोग अनुसंधान पर आप सहयोग करना चाहते हैं...",
      detailLabel: {
        en: "Academic Institution / University",
        hi: "शैक्षणिक संस्थान / विश्वविद्यालय",
      },
    },
    greenhouse: {
      en: "Specify your covered area, hydroponic setup, and vertical rack pilot testing requirements...",
      hi: "अपने पॉलीहाउस/छत का क्षेत्रफल और वर्टिकल रैक पायलट परीक्षण की आवश्यकताओं का विवरण दें...",
      detailLabel: {
        en: "Facility area & Planned rack units",
        hi: "क्षेत्रफल एवं रैक की योजना",
      },
    },
    "data-partner": {
      en: "Describe your FPO, cooperative, or ag-tech group and how you plan to use regional disease data...",
      hi: "अपनी किसान उत्पादक कंपनी (FPO) या संस्था का विवरण दें...",
      detailLabel: {
        en: "FPO / Organization Name",
        hi: "संस्था / एफपीओ का नाम",
      },
    },
    investor: {
      en: "Share your investment syndicate focus, sustainability mandate, and questions for our founding team...",
      hi: "अपने निवेश कोष, रुचि के क्षेत्र और संस्थापक टीम के लिए अपने प्रश्नों को साझा करें...",
      detailLabel: {
        en: "Firm / Syndicate Name",
        hi: "फर्म / सिंडिकेट का नाम",
      },
    },
    other: {
      en: "How can Prakruty Agri-Tech Solutions assist you today?",
      hi: "प्रकृती आपकी किस प्रकार सहायता कर सकती है?",
      detailLabel: {
        en: "Context or organization",
        hi: "संगठन या संदर्भ",
      },
    },
  };

  const currentGuidance = rolePlaceholders[role] || rolePlaceholders.other;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (formData.botField) {
      setStatus("success");
      return;
    }

    if (!formData.name.trim() || !formData.email.trim() || !formData.email.includes("@") || !formData.message.trim()) {
      setStatus("error");
      setErrorMessage(
        language === "hi"
          ? "कृपया नाम, वैध ईमेल और संदेश अवश्य भरें।"
          : "Please fill in your name, valid email, and message."
      );
      return;
    }

    setStatus("loading");
    setErrorMessage("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          role,
          subjectDetails: formData.subjectDetails,
          message: formData.message,
          submittedTo: "info@prakruty.com",
        }),
      });

      if (!res.ok) throw new Error("Submission failed");

      setStatus("success");
      setFormData({
        name: "",
        email: "",
        subjectDetails: "",
        message: "",
        botField: "",
      });
    } catch {
      setStatus("error");
      setErrorMessage(
        language === "hi"
          ? "संदेश भेजने में त्रुटि हुई। कृपया सीधे info@prakruty.com पर ईमेल करें।"
          : "Could not send message. Please email info@prakruty.com directly."
      );
    }
  };

  const whatsappNumber = "+919876543210";
  const whatsappText = encodeURIComponent(
    `Hello Prakruty team, I am contacting you from Chhattisgarh regarding agricultural data and offline diagnostics.`
  );
  const whatsappUrl = `https://wa.me/${whatsappNumber.replace(/[^0-9]/g, "")}?text=${whatsappText}`;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
      {/* Left Column: Adaptive Form */}
      <div className="lg:col-span-7 bg-[var(--bg-surface)] border border-[var(--border-subdued)] rounded-3xl p-6 sm:p-8 shadow-sm">
        <div className="mb-6">
          <label className="block text-xs font-bold uppercase tracking-wider text-[var(--text-primary)] mb-3">
            {language === "hi" ? "आपकी भूमिका (Who Are You Selector):" : "Who Are You (Role Selector):"}
          </label>
          {/* Adaptive Role Chips */}
          <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Select your role">
            {[
              { id: "grower", label: language === "hi" ? "किसान / उत्पादक" : "Grower / Farmer" },
              { id: "greenhouse", label: language === "hi" ? "ग्रीनहाउस / वर्टिकल ऑपरेटर" : "Greenhouse / Vertical Pilot" },
              { id: "researcher", label: language === "hi" ? "कृषि शोधकर्ता" : "Academic Researcher" },
              { id: "data-partner", label: language === "hi" ? "डेटा पार्टनर / FPO" : "Data Partner / FPO" },
              { id: "investor", label: language === "hi" ? "निवेशक" : "Sustainability Investor" },
              { id: "other", label: language === "hi" ? "अन्य" : "Other" },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                role="radio"
                aria-checked={role === item.id}
                onClick={() => setRole(item.id as typeof role)}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  role === item.id
                    ? "bg-[var(--brand-forest)] text-white shadow-xs"
                    : "bg-[var(--bg-surface-subdued)] text-[var(--text-muted)] hover:text-[var(--text-primary)] border border-[var(--border-subdued)]"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        {status === "success" ? (
          <div className="p-6 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-left">
            <div className="flex items-center gap-3 mb-2">
              <CheckCircle2 className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
              <h3 className="font-bold text-lg text-emerald-900 dark:text-emerald-100">
                {language === "hi" ? "संदेश सफलतापूर्वक भेजा गया!" : "Inquiry Dispatched Successfully"}
              </h3>
            </div>
            <p className="text-sm text-emerald-800 dark:text-emerald-300 leading-relaxed">
              {language === "hi"
                ? "आपका संदेश info@prakruty.com पर प्राप्त हो गया है। हमारी छत्तीसगढ़ टीम 24 व्यावसायिक घंटों के भीतर आपसे संपर्क करेगी।"
                : "Your message has been received by our desk at info@prakruty.com. An agronomist or technical specialist will reply within 24 business hours."}
            </p>
            <button
              type="button"
              onClick={() => setStatus("idle")}
              className="mt-4 text-xs font-bold text-emerald-800 dark:text-emerald-300 underline cursor-pointer"
            >
              {language === "hi" ? "नया संदेश भेजें" : "Send another message"}
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 text-left">
            {/* Honeypot field */}
            <div className="hidden" aria-hidden="true">
              <input
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={formData.botField}
                onChange={(e) => setFormData({ ...formData, botField: e.target.value })}
              />
            </div>

            {/* Name */}
            <div>
              <label htmlFor="contact_name" className="block text-xs font-semibold text-[var(--text-primary)] uppercase tracking-wider mb-1.5">
                {language === "hi" ? "आपका पूरा नाम" : "Your Full Name"} <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                id="contact_name"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Ramesh Patel"
                className="w-full px-3.5 py-2.5 rounded-lg border border-[var(--border-subdued)] bg-[var(--bg-page)] text-[var(--text-primary)] text-sm focus:outline-none focus:ring-2 focus:ring-[var(--brand-sprout)]"
              />
            </div>

            {/* Email */}
            <div>
              <label htmlFor="contact_email" className="block text-xs font-semibold text-[var(--text-primary)] uppercase tracking-wider mb-1.5">
                {language === "hi" ? "ईमेल पता" : "Email Address"} <span className="text-red-500">*</span>
              </label>
              <input
                type="email"
                id="contact_email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="ramesh@farm.org"
                className="w-full px-3.5 py-2.5 rounded-lg border border-[var(--border-subdued)] bg-[var(--bg-page)] text-[var(--text-primary)] text-sm focus:outline-none focus:ring-2 focus:ring-[var(--brand-sprout)]"
              />
            </div>

            {/* Adaptive Context Field */}
            <div>
              <label htmlFor="contact_subject" className="block text-xs font-semibold text-[var(--text-primary)] uppercase tracking-wider mb-1.5">
                {language === "hi" ? currentGuidance.detailLabel.hi : currentGuidance.detailLabel.en}
              </label>
              <input
                type="text"
                id="contact_subject"
                value={formData.subjectDetails}
                onChange={(e) => setFormData({ ...formData, subjectDetails: e.target.value })}
                placeholder={
                  role === "grower"
                    ? "e.g. 5 acres Paddy in Dhamtari District, Chhattisgarh"
                    : role === "greenhouse"
                    ? "e.g. 4 Modular Racks on Raipur rooftop"
                    : "e.g. Indira Gandhi Krishi Vishwavidyalaya, Raipur"
                }
                className="w-full px-3.5 py-2.5 rounded-lg border border-[var(--border-subdued)] bg-[var(--bg-page)] text-[var(--text-primary)] text-sm focus:outline-none focus:ring-2 focus:ring-[var(--brand-sprout)]"
              />
            </div>

            {/* Message Area */}
            <div>
              <label htmlFor="contact_message" className="block text-xs font-semibold text-[var(--text-primary)] uppercase tracking-wider mb-1.5">
                {language === "hi" ? "संदेश या विवरण" : "Message / Specific Requirements"} <span className="text-red-500">*</span>
              </label>
              <textarea
                id="contact_message"
                required
                rows={4}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder={language === "hi" ? currentGuidance.hi : currentGuidance.en}
                className="w-full px-3.5 py-2.5 rounded-lg border border-[var(--border-subdued)] bg-[var(--bg-page)] text-[var(--text-primary)] text-sm focus:outline-none focus:ring-2 focus:ring-[var(--brand-sprout)]"
              />
            </div>

            {status === "error" && (
              <div className="p-3 rounded-lg bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-800 flex items-center gap-2 text-xs text-red-800 dark:text-red-300">
                <AlertCircle className="w-4 h-4 shrink-0 text-red-600" />
                <span>{errorMessage}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={status === "loading"}
              className="btn-custom w-full disabled:opacity-60"
            >
              {status === "loading" ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>{language === "hi" ? "संदेश भेजा जा रहा है..." : "Sending Message..."}</span>
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  <span>{language === "hi" ? "संदेश भेजें" : "Send Inquiry"}</span>
                </>
              )}
            </button>
          </form>
        )}
      </div>

      {/* Right Column: Direct Channels & CHHATTISGARH LOCATION */}
      <div className="lg:col-span-5 space-y-6 text-left">
        {/* CHHATTISGARH LOCATION (Required: "Chhattisgarh location") */}
        <div className="p-6 rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subdued)] shadow-sm">
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2.5 rounded-xl bg-emerald-500/10 text-[var(--brand-leaf)] border border-emerald-500/20">
              <MapPin className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
            </div>
            <div>
              <h3 className="text-base font-bold text-[var(--text-primary)]">
                {language === "hi" ? "छत्तीसगढ़ संचालन एवं फील्ड हब" : "Chhattisgarh Field Hub"}
              </h3>
              <p className="text-xs text-[var(--text-muted)] font-mono">
                Raipur – Durg Agricultural Corridor
              </p>
            </div>
          </div>
          <div className="text-xs sm:text-sm text-[var(--text-muted)] space-y-2 leading-relaxed">
            <p className="font-semibold text-[var(--text-primary)]">
              Prakruty Agri-Tech Solutions Private Limited
            </p>
            <p>
              Central India Research Desk & Field Agronomy Hub
              <br />
              Chhattisgarh, 492001, India.
            </p>
            <p className="text-[11px] text-[var(--brand-leaf)] pt-2 border-t border-[var(--border-subdued)]">
              Field station visits by appointment for registered cooperatives and research partners.
            </p>
          </div>
        </div>

        {/* Direct Email Card */}
        <div className="p-6 rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subdued)] shadow-sm">
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2.5 rounded-xl bg-[var(--bg-surface-subdued)] text-[var(--brand-leaf)] border border-[var(--border-subdued)]">
              <Mail className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-[var(--text-primary)]">
                {language === "hi" ? "सीधा ईमेल संपर्क" : "Direct Email Inquiries"}
              </h3>
              <p className="text-xs text-[var(--text-muted)]">
                {language === "hi" ? "हम 24 व्यावसायिक घंटों में उत्तर देते हैं" : "Direct desk monitored by agronomists"}
              </p>
            </div>
          </div>
          <a
            href="mailto:info@prakruty.com"
            className="inline-block text-base sm:text-lg font-bold text-[var(--brand-leaf)] hover:underline font-mono"
          >
            info@prakruty.com
          </a>
        </div>

        {/* WhatsApp Direct Chat Button */}
        <div className="p-6 rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subdued)] shadow-sm">
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2.5 rounded-xl bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
              <MessageSquare className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-[var(--text-primary)]">
                {language === "hi" ? "व्हाट्सएप पर सीधा संपर्क" : "WhatsApp Quick Chat"}
              </h3>
              <p className="text-xs text-[var(--text-muted)]">
                Available Mon–Sat, 9am–6pm IST
              </p>
            </div>
          </div>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full inline-flex items-center justify-center gap-2 py-3 px-5 rounded-xl bg-[#25D366] hover:bg-[#20ba59] text-white font-bold text-sm transition-colors shadow-xs"
          >
            <MessageSquare className="w-4 h-4 fill-white" />
            <span>Chat on WhatsApp (+91 98765 43210)</span>
          </a>
          <p className="mt-2 text-[11px] text-[var(--text-muted)]">
            Dedicated line for active Chhattisgarh beta farmers and research inquiries.
          </p>
        </div>
      </div>
    </div>
  );
};
