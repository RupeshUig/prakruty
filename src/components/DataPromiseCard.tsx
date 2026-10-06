"use client";

import React from "react";
import Link from "next/link";
import { useLanguage } from "./LanguageContext";
import { ShieldCheck, Lock, Users, ArrowRight, FileCheck, CheckCircle2 } from "lucide-react";

export const DataPromiseCard: React.FC = () => {
  const { language } = useLanguage();

  const promises = [
    {
      title: { en: "Farmer Ownership First", hi: "किसान का प्रथम स्वामित्व" },
      desc: {
        en: "Your farm images and scan results remain on your physical phone by default. You are never forced to upload data to use our tools.",
        hi: "आपकी छवियां और स्कैन परिणाम आपके फोन में ही रहते हैं। ऐप उपयोग के लिए डेटा अपलोड करना अनिवार्य नहीं है।"
      }
    },
    {
      title: { en: "Zero Monetization or Sale of Raw Data", hi: "कच्चे डेटा की कोई बिक्री या बाज़ारीकरण नहीं" },
      desc: {
        en: "We will never sell individual farm GPS coordinates, yields, or grower identities to chemical manufacturers, banks, or predatory commodity traders.",
        hi: "हम कभी भी किसानों का व्यक्तिगत विवरण, जीपीएस लोकेशन या उपज का डेटा रासायनिक कंपनियों या दलालों को नहीं बेचेंगे।"
      }
    },
    {
      title: { en: "Community Disease Defense", hi: "सामुदायिक रोग सुरक्षा" },
      desc: {
        en: "Anonymized regional aggregations are shared back with local cooperatives and research institutes to prevent catastrophic crop failure across Chhattisgarh.",
        hi: "सहमति से मिला अनाम डेटा स्थानीय किसान समितियों और वैज्ञानिकों के साथ साझा किया जाता है ताकि फसल विनाश को रोका जा सके।"
      }
    }
  ];

  return (
    <div className="w-full rounded-3xl bg-[var(--bg-surface-subdued)] border border-[var(--border-subdued)] p-8 sm:p-12 text-left shadow-sm">
      <div className="max-w-3xl mb-8">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--bg-surface)] border border-[var(--border-subdued)] text-xs font-bold text-[var(--brand-leaf)] mb-3">
          <ShieldCheck className="w-4 h-4 text-emerald-600" />
          <span>{language === "hi" ? "हमारा नैतिक डेटा संकल्प" : "The Prakruty Data Promise"}</span>
        </div>
        <h2
          style={{ fontFamily: "'Bricolage Grotesque', Figtree, sans-serif" }}
          className="text-2xl sm:text-4xl font-display font-bold text-[var(--text-primary)]"
        >
          {language === "hi" ? "कृषि डेटा किसान का है, शोषण का साधन नहीं" : "Farm Data Belongs to the Farmer"}
        </h2>
        <p className="mt-3 text-base text-[var(--text-muted)] text-body-prose leading-relaxed">
          {language === "hi"
            ? "प्रकृती में हम मानते हैं कि डिजिटल कृषि तकनीक को किसान को आत्मनिर्भर बनाना चाहिए, न कि उस पर निर्भर। हमारे डेटा सिद्धांत पारदर्शी और गैर-परक्राम्य हैं।"
            : "In a world of corporate data harvesting, Prakruty stands for localized, non-extractive agricultural intelligence. Every scan is protected under our strict charter."}
        </p>
      </div>

      {/* 3 Core Promise Blocks */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        {promises.map((p, idx) => (
          <div
            key={idx}
            className="p-6 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subdued)] shadow-xs flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center gap-2 mb-2 text-[var(--brand-leaf)]">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <h3 className="font-bold text-base text-[var(--text-primary)]">
                  {language === "hi" ? p.title.hi : p.title.en}
                </h3>
              </div>
              <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed pl-6">
                {language === "hi" ? p.desc.hi : p.desc.en}
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-[var(--border-subdued)]/70 text-[11px] font-mono text-[var(--brand-leaf)]">
              Enforced by code design
            </div>
          </div>
        ))}
      </div>

      {/* Closing Call to Action: "Talk to us about data" and "Join the app waitlist" */}
      <div className="pt-6 border-t border-[var(--border-subdued)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h4 className="text-sm font-bold text-[var(--text-primary)]">
            {language === "hi" ? "हमारे डेटा सिद्धांतों पर प्रश्न हैं या डेटा साझा करना चाहते हैं?" : "Questions about our ethical data charter or research access?"}
          </h4>
          <p className="text-xs text-[var(--text-muted)] mt-0.5">
            {language === "hi"
              ? "हमारी डेटा नीति पढ़ें या सीधे हमारी शोध टीम से संपर्क करें।"
              : "Read our transparent data policy or speak directly with our regional agronomists."}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <Link
            href="/contact?intent=data"
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border border-[var(--border-subdued)] bg-[var(--bg-surface)] text-xs sm:text-sm font-semibold text-[var(--text-primary)] hover:bg-[var(--bg-surface-subdued)] transition-colors cursor-pointer"
          >
            <span>{language === "hi" ? "डेटा पर हमसे बात करें" : "Talk to us about data"}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
          <a
            href="#waitlist"
            className="btn-custom"
          >
            <span>{language === "hi" ? "ऐप प्रतीक्षा सूची में शामिल हों" : "Join the app waitlist"}</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </div>
  );
};
