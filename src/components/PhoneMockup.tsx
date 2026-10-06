"use client";

import React from "react";
import Image from "next/image";
import { useLanguage } from "./LanguageContext";
import { Check, Shield, WifiOff, Camera, Clock } from "lucide-react";

export const PhoneMockup: React.FC = () => {
  const { language } = useLanguage();

  return (
    <div className="relative mx-auto w-full max-w-[320px] rounded-[40px] p-3 bg-stone-900 border-4 border-stone-800 shadow-2xl">
      {/* Phone screen bezel & top speaker */}
      <div className="relative rounded-[32px] overflow-hidden bg-[var(--bg-page)] border border-stone-700/60 flex flex-col min-h-[580px]">
        {/* Dynamic Island / Camera Notch */}
        <div className="pt-2.5 pb-2 px-6 bg-[var(--bg-surface)] flex items-center justify-between border-b border-[var(--border-subdued)]">
          <span className="text-[10px] font-mono text-[var(--text-muted)] font-semibold">9:41 AM</span>
          <div className="w-14 h-3 bg-stone-800 rounded-full flex items-center justify-center">
            <div className="w-2 h-2 rounded-full bg-stone-950" />
          </div>
          <div className="flex items-center gap-1 text-[10px] text-[var(--text-muted)]">
            <WifiOff className="w-3 h-3 text-amber-600" aria-label="Offline Mode" />
            <span className="font-mono text-[9px] font-bold">OFFLINE</span>
          </div>
        </div>

        {/* In-app header */}
        <div className="px-4 py-3 bg-[var(--bg-surface)] border-b border-[var(--border-subdued)] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-full bg-[var(--brand-forest)] text-white text-[10px] flex items-center justify-center font-bold">
              P
            </div>
            <div>
              <p className="text-xs font-bold text-[var(--text-primary)]">Prakruty Plantii</p>
              <p className="text-[9px] text-[var(--text-muted)]">Local On-Device Engine</p>
            </div>
          </div>
          <span className="text-[9px] px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 font-bold">
            Beta 0.9
          </span>
        </div>

        {/* Leaf Scan Result Photo */}
        <div className="relative w-full h-44 bg-stone-950">
          <Image
            src="/images/leaves/tomato_late_blight.png"
            alt="Scanned Tomato Leaf"
            fill
            sizes="300px"
            className="object-cover"
          />
          {/* Diagnostic Bounding Reticle */}
          <div className="absolute inset-4 border-2 border-dashed border-emerald-400/90 rounded-lg pointer-events-none flex flex-col justify-between p-2">
            <div className="flex justify-between items-center text-[9px] text-emerald-300 bg-black/60 px-1.5 py-0.5 rounded backdrop-blur-xs w-max">
              <span>Spot: Late Blight (Fungus)</span>
            </div>
            <div className="flex items-center gap-1 text-[9px] text-emerald-300 bg-black/60 px-1.5 py-0.5 rounded backdrop-blur-xs w-max self-end">
              <Clock className="w-2.5 h-2.5" />
              <span>2.4s edge latency</span>
            </div>
          </div>
        </div>

        {/* Diagnosis Card Body */}
        <div className="p-4 flex-1 flex flex-col justify-between bg-[var(--bg-surface)]">
          <div>
            <div className="flex items-baseline justify-between gap-1 mb-1">
              <h4 className="text-sm font-bold text-[var(--text-primary)]">
                Tomato Late Blight
              </h4>
              <span className="text-xs font-mono font-bold text-[var(--brand-leaf)]">
                94.8% Match
              </span>
            </div>
            <p className="text-[10px] text-[var(--text-muted)] font-mono mb-3">
              Phytophthora infestans · High Severity
            </p>

            {/* Treatment box */}
            <div className="p-3 rounded-lg bg-[var(--bg-surface-subdued)] border border-[var(--border-subdued)] text-left mb-3">
              <div className="flex items-center gap-1.5 text-[11px] font-bold text-[var(--brand-leaf)] mb-1">
                <Check className="w-3.5 h-3.5" />
                <span>{language === "hi" ? "जैविक उपचार नुस्खा:" : "Eco-Friendly Remedy:"}</span>
              </div>
              <p className="text-[11px] font-medium text-[var(--text-primary)]">
                Copper octanoate soap or bio-fungicide (Trichoderma viride).
              </p>
              <p className="text-[10px] text-[var(--text-muted)] mt-1">
                Dilute 15ml per 4.5L rainwater. Spray leaves early morning. Isolate infected vines.
              </p>
            </div>
          </div>

          {/* Action buttons inside mockup */}
          <div className="space-y-1.5 pt-2 border-t border-[var(--border-subdued)]">
            <div className="w-full py-2 rounded-lg bg-[var(--brand-forest)] text-white text-xs font-bold text-center flex items-center justify-center gap-1.5">
              <Shield className="w-3.5 h-3.5" />
              <span>{language === "hi" ? "फसल इतिहास में सहेजें" : "Save to Crop History"}</span>
            </div>
            <div className="w-full py-1.5 rounded-lg border border-[var(--border-subdued)] text-[var(--text-primary)] text-[11px] font-medium text-center flex items-center justify-center gap-1">
              <Camera className="w-3 h-3" />
              <span>{language === "hi" ? "दूसरी पत्ती स्कैन करें" : "Scan Another Leaf"}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
