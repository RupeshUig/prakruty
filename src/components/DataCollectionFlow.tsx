"use client";

import React from "react";
import { useLanguage } from "./LanguageContext";
import { Camera, Cpu, ShieldCheck, MapPin, Database, ArrowRight } from "lucide-react";

export const DataCollectionFlow: React.FC = () => {
  const { language } = useLanguage();

  const steps = [
    {
      num: "01",
      icon: Camera,
      title: {
        en: "Field Scan at the Row",
        hi: "खेत में पौधे की तस्वीर"
      },
      desc: {
        en: "The grower opens the mobile camera 6 inches from a leaf with symptoms. No cellular or internet connection is required.",
        hi: "किसान फोन के कैमरे से रोगग्रस्त पत्ती की साफ तस्वीर लेता है। इसके लिए इंटरनेट या मोबाइल नेटवर्क की जरूरत नहीं होती।"
      },
      detail: "100% Offline Edge Input"
    },
    {
      num: "02",
      icon: Cpu,
      title: {
        en: "Local On-Device Inference",
        hi: "स्थानीय ऑन-डिवाइस निदान"
      },
      desc: {
        en: "Our 14MB quantized vision model processes the foliar tissue within 2.4 seconds, outputting organic biological remedies.",
        hi: "हमारा 14MB का हल्का मॉडल मात्र 2.4 सेकंड में फोन पर ही बीमारी पहचानकर जैविक उपचार बताता है।"
      },
      detail: "Zero Cloud Data Transfer"
    },
    {
      num: "03",
      icon: ShieldCheck,
      title: {
        en: "Opt-In Grower Consent",
        hi: "किसान की स्पष्ट सहमति"
      },
      desc: {
        en: "Scans remain private by default on the handset. The grower may explicitly choose to share anonymous pathology data to protect neighbor farms.",
        hi: "स्कैन डेटा निजी रहता है। किसान चाहें तो क्षेत्रीय फसल सुरक्षा में योगदान देने के लिए अनाम डेटा साझा कर सकते हैं।"
      },
      detail: "Farmer Always Owns Data"
    },
    {
      num: "04",
      icon: Database,
      title: {
        en: "Regional Early Warning",
        hi: "क्षेत्रीय पूर्व चेतावनी प्रणाली"
      },
      desc: {
        en: "Consented scans populate the Chhattisgarh Crop-Health Dataset, mapping early blight vectors and pest migrations to alert cooperatives.",
        hi: "सहमति से साझा किया गया डेटा छत्तीसगढ़ फसल-स्वास्थ्य डेटाबेस में शामिल होकर समय रहते कीट व रोग फैलने की सूचना देता है।"
      },
      detail: "Collective Crop Resilience"
    }
  ];

  return (
    <div className="w-full text-left">
      <div className="mb-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--bg-surface-subdued)] border border-[var(--border-subdued)] text-xs font-bold text-[var(--brand-leaf)] mb-2">
          <Database className="w-3.5 h-3.5" />
          <span>{language === "hi" ? "पारदर्शी डेटा प्रक्रिया" : "Transparent Data Protocol"}</span>
        </div>
        <h2
          style={{ fontFamily: "'Bricolage Grotesque', Figtree, sans-serif" }}
          className="text-2xl sm:text-4xl font-display font-bold text-[var(--text-primary)]"
        >
          {language === "hi" ? "हम डेटा कैसे एकत्र करते हैं" : "How Agricultural Data is Collected"}
        </h2>
        <p className="mt-2 text-sm sm:text-base text-[var(--text-muted)] text-body-prose">
          {language === "hi"
            ? "गोपनीयता, सहमति और ऑन-डिवाइस प्रोसेसिंग के 4 पारदर्शी चरण जो भारतीय किसानों के अधिकारों की रक्षा करते हैं।"
            : "Four transparent stages from leaf camera capture to farmer-consented regional epidemiology."}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {steps.map((step, idx) => {
          const Icon = step.icon;
          return (
            <div
              key={idx}
              className="p-6 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subdued)] flex flex-col justify-between shadow-xs"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="font-mono text-xs font-bold text-[var(--brand-leaf)] bg-[var(--bg-surface-subdued)] px-2.5 py-1 rounded-md border border-[var(--border-subdued)]">
                    STEP {step.num}
                  </span>
                  <div className="p-2 rounded-lg bg-[var(--bg-surface-subdued)] text-[var(--brand-forest)]">
                    <Icon className="w-4 h-4" />
                  </div>
                </div>

                <h3 className="text-lg font-bold text-[var(--text-primary)] mb-2">
                  {language === "hi" ? step.title.hi : step.title.en}
                </h3>
                <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
                  {language === "hi" ? step.desc.hi : step.desc.en}
                </p>
              </div>

              <div className="mt-6 pt-3 border-t border-[var(--border-subdued)] text-[11px] font-mono font-medium text-[var(--brand-leaf)]">
                {step.detail}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
