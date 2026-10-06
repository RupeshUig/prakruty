"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { useLanguage } from "@/components/LanguageContext";
import {
  Smartphone,
  Layers,
  ArrowRight,
  ShieldCheck,
  WifiOff,
  Droplets,
  Clock,
  Database,
  Cpu,
  CheckCircle2,
  Sparkles
} from "lucide-react";

export default function ServicesHubPage() {
  const { language } = useLanguage();

  return (
    <div className="flex flex-col gap-20 sm:gap-28 py-12 pb-28 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full text-left">
      {/* 1. Services Hub Header */}
      <div className="max-w-3xl">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--bg-surface-subdued)] border border-[var(--border-subdued)] text-xs font-bold text-[var(--brand-leaf)] mb-4">
          <Database className="w-3.5 h-3.5" />
          <span>{language === "hi" ? "कृषि डेटा संग्रहण उपकरण" : "Two Agricultural Data Tools"}</span>
        </div>
        <h1 className="text-4xl sm:text-5xl font-display font-bold text-[var(--text-primary)] tracking-tight">
          {language === "hi" ? "सेवाएं एवं तकनीकी समाधान" : "Our Products & Data Tools"}
        </h1>
        <p className="mt-4 text-base sm:text-lg text-[var(--text-muted)] text-body-prose leading-relaxed">
          {language === "hi"
            ? "प्रकृती दो पूरक कृषि-डेटा उपकरण विकसित कर रही है: खेतों में त्वरित अवलोकन के लिए ऑन-डिवाइस पौधा निदान ऐप, और नियंत्रित वातावरण में सटीक टेलीमेट्री के लिए वर्टिकल फार्मिंग रैक।"
            : "Prakruty develops two practical data-collection tools: an on-device leaf diagnosis phone app for in-field ground observations, and modular hydroponic vertical racks for controlled environmental telemetry."}
        </p>
      </div>

      {/* 2. The Two Tools Side-by-Side Cards (with direct links to their dedicated pages) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
        {/* Tool 1: Plant Diagnosis Phone App */}
        <div className="rounded-3xl border border-[var(--border-subdued)] bg-[var(--bg-surface)] p-6 sm:p-8 flex flex-col justify-between shadow-sm">
          <div>
            <div className="flex items-center justify-between gap-3 mb-4">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-800 dark:text-emerald-300 text-xs font-mono font-bold">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span>CLOSED BETA FOR GROWERS</span>
              </span>
              <span className="text-xs font-mono text-[var(--text-muted)]">Tool 01 // Field</span>
            </div>

            <div className="flex items-center gap-3 mb-3">
              <div className="p-3 rounded-2xl bg-[var(--bg-surface-subdued)] text-[var(--brand-leaf)] border border-[var(--border-subdued)]">
                <Smartphone className="w-6 h-6" />
              </div>
              <h2
                style={{ fontFamily: "'Bricolage Grotesque', Figtree, sans-serif" }}
                className="text-2xl sm:text-3xl font-display font-bold text-[var(--text-primary)]"
              >
                {language === "hi" ? "पौधा रोग निदान ऐप" : "Plant Diagnosis App"}
              </h2>
            </div>

            <p className="text-sm text-[var(--text-muted)] leading-relaxed mb-6">
              {language === "hi"
                ? "स्मार्टफोन कैमरे से संचालित ऑन-डिवाइस पत्ती रोग निदान। बिना इंटरनेट के 2.4 सेकंड में 40+ रोगों की पहचान और पर्यावरण-अनुकूल जैविक उपचार।"
                : "Handheld on-device foliar diagnosis engine running directly on modest smartphone cameras. Generates verified field ground-truth data while helping growers protect crops instantly."}
            </p>

            {/* Photo Preview */}
            <div className="relative w-full aspect-[16/9] rounded-2xl overflow-hidden border border-[var(--border-subdued)] mb-6">
              <Image
                src="/field_trial.jpg"
                alt="Farmer scanning crop leaf with mobile camera"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-4">
                <span className="text-xs text-white font-mono">
                  100% Offline Edge Inference · 2.4s Scan
                </span>
              </div>
            </div>

            {/* Quick Feature Checklist */}
            <ul className="space-y-2.5 text-xs sm:text-sm text-[var(--text-primary)] mb-8">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>Identifies 40+ foliar diseases across 8 major Indian crops</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>Runs 100% offline with zero reliance on cellular connectivity</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>Consented scans enrich the Chhattisgarh Crop-Health Dataset</span>
              </li>
            </ul>
          </div>

          <Link
            href="/services/plant-diagnosis"
            className="btn-custom w-full"
          >
            <span>{language === "hi" ? "पौधा निदान ऐप विवरण देखें" : "Explore Plant Diagnosis App"}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Tool 2: Vertical Farming Hardware (Marked clearly as "Next phase, in R&D") */}
        <div className="rounded-3xl border border-[var(--border-subdued)] bg-[var(--bg-surface)] p-6 sm:p-8 flex flex-col justify-between shadow-sm">
          <div>
            <div className="flex items-center justify-between gap-3 mb-4">
              {/* STATUS LABEL REQUIRED: "Next phase, in R&D" */}
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 text-amber-800 dark:text-amber-300 text-xs font-mono font-bold border border-amber-500/25">
                <Clock className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
                <span>NEXT PHASE, IN R&D</span>
              </span>
              <span className="text-xs font-mono text-[var(--text-muted)]">Tool 02 // Lab</span>
            </div>

            <div className="flex items-center gap-3 mb-3">
              <div className="p-3 rounded-2xl bg-[var(--bg-surface-subdued)] text-[var(--brand-soil)] border border-[var(--border-subdued)]">
                <Layers className="w-6 h-6" />
              </div>
              <h2
                style={{ fontFamily: "'Bricolage Grotesque', Figtree, sans-serif" }}
                className="text-2xl sm:text-3xl font-display font-bold text-[var(--text-primary)]"
              >
                {language === "hi" ? "वर्टिकल फार्मिंग रैक" : "Vertical Farming Racks"}
              </h2>
            </div>

            <p className="text-sm text-[var(--text-muted)] leading-relaxed mb-6">
              {language === "hi"
                ? "नियंत्रित वातावरण में हाइड्रोपोनिक हार्डवेयर। 94.2% पानी की बचत, मौसम से सुरक्षा और स्वच्छ, दोहराने योग्य टेलीमेट्री डेटा उत्पन्न करने वाला R&D प्रोटोटाइप।"
                : "Controlled-environment hydroponic hardware engineered for urban spaces and research facilities. Generates clean baseline data on exact water, light, temperature and growth curves."}
            </p>

            {/* Photo Preview */}
            <div className="relative w-full aspect-[16/9] rounded-2xl overflow-hidden border border-[var(--border-subdued)] mb-6">
              <Image
                src="/vertical_farming.jpg"
                alt="Modular vertical farming rack prototype"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-4">
                <span className="text-xs text-white font-mono">
                  Hardware Prototype: 4-Tier Hydroponic LED Tower
                </span>
              </div>
            </div>

            {/* Quick Feature Checklist */}
            <ul className="space-y-2.5 text-xs sm:text-sm text-[var(--text-primary)] mb-8">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>Recirculating water loop saves 94.2% water vs open field</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>Continuous digital telemetry on EC, pH, temperature & lux</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>Interactive Resource Estimator with planning calculations</span>
              </li>
            </ul>
          </div>

          <Link
            href="/services/vertical-farming"
            className="btn-custom w-full"
          >
            <span>{language === "hi" ? "वर्टिकल फार्मिंग (R&D) देखें" : "Explore Vertical Farming (R&D)"}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      {/* 3. The Dual-Paradigm Data Architecture */}
      <section className="pt-8 border-t border-[var(--border-subdued)]">
        <div className="p-8 sm:p-12 rounded-3xl bg-[var(--bg-surface-subdued)] border border-[var(--border-subdued)] text-left">
          <div className="max-w-3xl mb-8">
            <span className="text-xs font-mono font-bold text-[var(--brand-leaf)] uppercase tracking-wider block mb-1">
              SYSTEM ARCHITECTURE
            </span>
            <h3 className="text-2xl sm:text-3xl font-display font-bold text-[var(--text-primary)]">
              Two Complementary Data Collection Paradigms
            </h3>
            <p className="mt-2 text-sm sm:text-base text-[var(--text-muted)] text-body-prose">
              Why Prakruty develops both in-field software and controlled-environment hardware.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="p-6 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subdued)]">
              <h4 className="font-bold text-base text-[var(--text-primary)] mb-2 flex items-center gap-2">
                <Smartphone className="w-4 h-4 text-[var(--brand-leaf)]" />
                <span>In-Field Opportunistic Data</span>
              </h4>
              <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
                Captures messy, real-world biological chaos across diverse Chhattisgarh districts: unexpected pest invasions, weather swings, and smallholder management variations.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subdued)]">
              <h4 className="font-bold text-base text-[var(--text-primary)] mb-2 flex items-center gap-2">
                <Layers className="w-4 h-4 text-[var(--brand-soil)]" />
                <span>Controlled Baseline Telemetry</span>
              </h4>
              <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
                Provides rigorous, repeatable scientific ground truth: the exact photosynthetic threshold and minimum nutrient volume required for healthy vegetative biomass without disease.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
