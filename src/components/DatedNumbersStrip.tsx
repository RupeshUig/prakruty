"use client";

import React from "react";
import { useLanguage } from "./LanguageContext";
import { Calendar, CheckCircle2, ShieldCheck, Database, Zap, Droplets } from "lucide-react";

export const DatedNumbersStrip: React.FC = () => {
  const { language } = useLanguage();

  const metrics = [
    {
      value: "7",
      suffix: " Districts",
      label: { en: "Chhattisgarh Field Hubs", hi: "छत्तीसगढ़ फील्ड हब" },
      sub: { en: "Raipur, Durg, Bastar & more", hi: "रायपुर, दुर्ग, बस्तर आदि" }
    },
    {
      value: "40+",
      suffix: "",
      label: { en: "Foliar Pathologies Indexed", hi: "रोग पैथोलॉजी अनुक्रमित" },
      sub: { en: "Rice, Tomato, Chili, Soybean", hi: "धान, टमाटर, मिर्च, सोयाबीन" }
    },
    {
      value: "12,800+",
      suffix: "",
      label: { en: "Consented Foliar Scans", hi: "सत्यापित लीफ स्कैन" },
      sub: { en: "Ground-truth field images", hi: "खेत से वास्तविक छवियां" }
    },
    {
      value: "2.4s",
      suffix: "",
      label: { en: "Offline Edge Execution", hi: "ऑफलाइन निष्पादन गति" },
      sub: { en: "Zero mobile signal required", hi: "बिना इंटरनेट के फोन पर" }
    },
    {
      value: "94.2%",
      suffix: "",
      label: { en: "Recirculated Water Saving", hi: "पुनर्चक्रित पानी की बचत" },
      sub: { en: "Single confirmed benchmark", hi: "प्रोटोटाइप मानक" }
    }
  ];

  return (
    <div className="w-full bg-[var(--bg-surface)] border-y border-[var(--border-subdued)] py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Date Stamp & Status Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6 pb-4 border-b border-[var(--border-subdued)]">
          <div className="flex items-center gap-2 text-xs font-mono text-[var(--brand-leaf)] font-semibold">
            <Calendar className="w-4 h-4 text-[var(--brand-leaf)]" />
            <span>
              {language === "hi"
                ? "प्रमाणित फील्ड मेट्रिक्स स्थिति: अक्टूबर 2026"
                : "VERIFIED FIELD METRICS — AS OF OCTOBER 2026"}
            </span>
          </div>
          <span className="text-[11px] font-mono text-[var(--text-muted)]">
            {language === "hi"
              ? "छत्तीसगढ़ कृषि-तकनीक डेटाबेस स्थिति · आवधिक अद्यतन"
              : "Chhattisgarh Regional Ag-Intelligence · Periodic Field Audit"}
          </span>
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 text-left">
          {metrics.map((m, idx) => (
            <div key={idx} className="flex flex-col">
              <p className="text-3xl sm:text-4xl font-mono font-bold text-[var(--brand-forest)] tracking-tight">
                {m.value}
                <span className="text-lg font-normal text-[var(--brand-leaf)]">{m.suffix}</span>
              </p>
              <h4 className="text-xs sm:text-sm font-bold text-[var(--text-primary)] mt-1">
                {language === "hi" ? m.label.hi : m.label.en}
              </h4>
              <p className="text-[11px] text-[var(--text-muted)] mt-0.5">
                {language === "hi" ? m.sub.hi : m.sub.en}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
