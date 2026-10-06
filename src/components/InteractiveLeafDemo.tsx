"use client";

import React, { useState } from "react";
import Image from "next/image";
import { LEAF_HOTSPOTS, LeafHotspot } from "@/data/crops";
import { useLanguage } from "./LanguageContext";
import { CheckCircle2, AlertTriangle, ShieldCheck, Zap, Sparkles } from "lucide-react";

export const InteractiveLeafDemo: React.FC = () => {
  const { language } = useLanguage();
  const [selectedSpot, setSelectedSpot] = useState<LeafHotspot>(LEAF_HOTSPOTS[0]);
  const [activeLeafType, setActiveLeafType] = useState<"tomato" | "corn" | "apple">("tomato");

  const leafImages = {
    tomato: "/images/leaves/tomato_late_blight.png",
    corn: "/images/leaves/corn_rust.png",
    apple: "/images/leaves/apple_scab.png",
  };

  return (
    <div className="w-full bg-[var(--bg-surface)] border border-[var(--border-subdued)] rounded-2xl p-4 sm:p-6 shadow-[var(--card-shadow)]">
      {/* Header bar of the demo */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-4 border-b border-[var(--border-subdued)]">
        <div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[var(--bg-surface-subdued)] text-xs font-semibold text-[var(--brand-leaf)]">
            <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{language === "hi" ? "इंटरएक्टिव पत्ती परीक्षण" : "Interactive Leaf Demo"}</span>
          </div>
          <p className="mt-1 text-xs text-[var(--text-muted)]">
            {language === "hi"
              ? "पत्ती पर दिए गए धब्बों को छूकर तुरंत परिणाम देखें"
              : "Tap any pulsing dot on the leaf to run instant on-device diagnosis"}
          </p>
        </div>

        {/* Leaf sample switcher */}
        <div className="flex items-center gap-1 p-1 bg-[var(--bg-surface-subdued)] rounded-lg text-xs font-medium" role="radiogroup" aria-label="Select leaf specimen">
          <button
            type="button"
            role="radio"
            aria-checked={activeLeafType === "tomato"}
            onClick={() => {
              setActiveLeafType("tomato");
              setSelectedSpot(LEAF_HOTSPOTS[0]);
            }}
            className={`px-2.5 py-1 rounded transition-colors ${
              activeLeafType === "tomato"
                ? "bg-[var(--bg-surface)] text-[var(--brand-forest)] font-semibold shadow-xs"
                : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
            }`}
          >
            {language === "hi" ? "टमाटर" : "Tomato"}
          </button>
          <button
            type="button"
            role="radio"
            aria-checked={activeLeafType === "corn"}
            onClick={() => {
              setActiveLeafType("corn");
              setSelectedSpot(LEAF_HOTSPOTS[2]);
            }}
            className={`px-2.5 py-1 rounded transition-colors ${
              activeLeafType === "corn"
                ? "bg-[var(--bg-surface)] text-[var(--brand-forest)] font-semibold shadow-xs"
                : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
            }`}
          >
            {language === "hi" ? "मक्का" : "Corn"}
          </button>
          <button
            type="button"
            role="radio"
            aria-checked={activeLeafType === "apple"}
            onClick={() => {
              setActiveLeafType("apple");
              setSelectedSpot(LEAF_HOTSPOTS[1]);
            }}
            className={`px-2.5 py-1 rounded transition-colors ${
              activeLeafType === "apple"
                ? "bg-[var(--bg-surface)] text-[var(--brand-forest)] font-semibold shadow-xs"
                : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
            }`}
          >
            {language === "hi" ? "सेब" : "Apple"}
          </button>
        </div>
      </div>

      {/* Main Interactive Workspace: Leaf visual + Live Diagnosis Card */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        {/* Leaf Canvas with Hotspots */}
        <div className="lg:col-span-6 relative aspect-square sm:aspect-[4/3] rounded-xl overflow-hidden bg-[#18231C] border border-[var(--border-subdued)]">
          <Image
            src={leafImages[activeLeafType]}
            alt="Leaf specimen for AI disease diagnosis"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-contain p-2 select-none"
            priority
          />

          {/* Interactive hotspot buttons */}
          {LEAF_HOTSPOTS.map((spot) => {
            const isSelected = selectedSpot.id === spot.id;
            return (
              <button
                key={spot.id}
                type="button"
                onClick={() => setSelectedSpot(spot)}
                style={{
                  left: `${spot.xPercent}%`,
                  top: `${spot.yPercent}%`,
                }}
                aria-label={`Inspect spot: ${spot.title}`}
                className={`absolute -translate-x-1/2 -translate-y-1/2 w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center transition-transform cursor-pointer focus:outline-none focus:ring-2 focus:ring-[var(--brand-sprout)] focus:ring-offset-2 z-20 ${
                  isSelected ? "scale-110 z-30" : "hover:scale-105"
                }`}
              >
                {/* Outer ping animation */}
                <span
                  className={`absolute inset-0 rounded-full ${
                    spot.severity === "healthy"
                      ? "bg-emerald-400/40 hotspot-pulse"
                      : "bg-amber-400/50 hotspot-pulse"
                  }`}
                />
                {/* Core button circle */}
                <span
                  className={`relative w-6 h-6 sm:w-7 sm:h-7 rounded-full flex items-center justify-center border-2 shadow-md text-[11px] font-bold ${
                    isSelected
                      ? "bg-[var(--brand-forest)] text-white border-white ring-2 ring-[var(--brand-sprout)]"
                      : spot.severity === "healthy"
                      ? "bg-emerald-600 text-white border-white"
                      : "bg-amber-500 text-stone-900 border-white"
                  }`}
                >
                  {spot.severity === "healthy" ? "✓" : "!"}
                </span>
              </button>
            );
          })}

          {/* Hint Overlay for first-time visitors */}
          <div className="absolute bottom-3 left-3 right-3 py-1.5 px-3 rounded-lg bg-black/75 backdrop-blur-xs text-white text-[11px] text-center pointer-events-none">
            {language === "hi"
              ? "जांचने के लिए पत्ती के बिंदुओं पर क्लिक करें"
              : "Tap any numbered point on the leaf to see diagnosis"}
          </div>
        </div>

        {/* Live Diagnosis Card Output */}
        <div className="lg:col-span-6 flex flex-col justify-between p-5 rounded-xl bg-[var(--bg-surface-subdued)] border border-[var(--border-subdued)] h-full">
          <div>
            {/* Top status bar */}
            <div className="flex items-center justify-between gap-2 pb-3 mb-3 border-b border-[var(--border-subdued)]">
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold text-[var(--text-muted)]">
                  {language === "hi" ? "चयनित भाग:" : "Inspected Spot:"}
                </span>
                <span className="text-xs font-bold text-[var(--text-primary)]">
                  {language === "hi" ? selectedSpot.hindiTitle : selectedSpot.title}
                </span>
              </div>
              <div className="flex items-center gap-1.5 text-xs text-[var(--text-muted)]">
                <Zap className="w-3.5 h-3.5 text-[var(--brand-soil)]" aria-hidden="true" />
                <span className="font-mono">{selectedSpot.timeToResult}</span>
              </div>
            </div>

            {/* Disease title & confidence score */}
            <div className="mb-4">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-xl sm:text-2xl font-display font-bold text-[var(--text-primary)]">
                  {selectedSpot.diseaseName}
                </h3>
                {/* Confidence match figure */}
                <div className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-[var(--bg-surface)] border border-[var(--border-subdued)]">
                  <span className="text-xs text-[var(--text-muted)]">Confidence:</span>
                  <span className="text-sm font-bold text-[var(--brand-leaf)] font-mono">
                    {selectedSpot.matchRate}
                  </span>
                </div>
              </div>

              {/* Symptom Description */}
              <p className="mt-2 text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
                {selectedSpot.symptomNote}
              </p>
            </div>

            {/* Severity Tag */}
            <div className="mb-4">
              {selectedSpot.severity === "healthy" ? (
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 text-xs font-medium">
                  <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                  <span>{language === "hi" ? "पौधा पूर्णतः स्वस्थ है" : "Crop Health: Healthy & Strong"}</span>
                </div>
              ) : (
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-amber-50 dark:bg-amber-950/40 text-amber-900 dark:text-amber-200 border border-amber-200 dark:border-amber-800 text-xs font-medium">
                  <AlertTriangle className="w-4 h-4 text-amber-600 dark:text-amber-400" aria-hidden="true" />
                  <span>
                    {language === "hi"
                      ? "रोगग्रस्त लक्षण मिले — तुरंत जैविक उपाय करें"
                      : "Pathogen identified — Action recommended"}
                  </span>
                </div>
              )}
            </div>

            {/* Eco-Friendly Treatment Box */}
            <div className="p-3.5 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-subdued)]">
              <div className="flex items-center gap-1.5 text-xs font-bold text-[var(--brand-leaf)] mb-1">
                <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                <span>{language === "hi" ? "प्राकृतिक एवं जैविक उपचार:" : "Recommended Eco-Friendly Treatment:"}</span>
              </div>
              <p className="text-xs sm:text-sm font-semibold text-[var(--text-primary)]">
                {selectedSpot.treatment}
              </p>
              <p className="mt-1 text-xs text-[var(--text-muted)] leading-relaxed">
                {selectedSpot.organicRecipe}
              </p>
            </div>
          </div>

          {/* Quick waitlist nudge */}
          <div className="mt-4 pt-3 border-t border-[var(--border-subdued)] flex items-center justify-between text-xs">
            <span className="text-[var(--text-muted)]">
              {language === "hi" ? "40+ रोगों के लिए फोन पर 100% ऑफलाइन उपलब्ध" : "Offline on-device AI · 40+ leaf diseases"}
            </span>
            <a
              href="#waitlist"
              className="font-bold text-[var(--brand-leaf)] hover:underline inline-flex items-center gap-1"
            >
              {language === "hi" ? "बीटा में शामिल हों →" : "Get beta access →"}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
