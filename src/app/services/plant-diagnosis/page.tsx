"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useLanguage } from "@/components/LanguageContext";
import { SUPPORTED_CROPS, CropCategory } from "@/data/crops";
import { PhoneMockup } from "@/components/PhoneMockup";
import { InteractiveLeafDemo } from "@/components/InteractiveLeafDemo";
import { FAQAccordion } from "@/components/FAQAccordion";
import {
  ShieldCheck,
  Sparkles,
  WifiOff,
  History,
  Database,
  Lock,
  ArrowRight,
  Sprout,
  Users2,
  CheckCircle2
} from "lucide-react";

export default function PlantDiagnosisPage() {
  const { language } = useLanguage();
  const [selectedCrop, setSelectedCrop] = useState<CropCategory>(SUPPORTED_CROPS[0]);

  return (
    <div className="flex flex-col gap-24 sm:gap-32 py-12 pb-28 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full text-left">
      {/* 1. Page Header */}
      <div className="max-w-3xl">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--bg-surface-subdued)] border border-[var(--border-subdued)] text-xs font-bold text-[var(--brand-leaf)] mb-4">
          <span className="w-2.5 h-2.5 rounded-full bg-[var(--brand-sprout)] animate-pulse" />
          <span>{language === "hi" ? "बंद बीटा परीक्षण · भारतीय किसानों के लिए" : "Closed Beta for Growers in India"}</span>
        </div>
        <h1 className="text-4xl sm:text-5xl font-display font-bold text-[var(--text-primary)]">
          {language === "hi" ? "प्रकृती पौधा रोग निदान ऐप" : "Prakruty Plant Diagnosis App"}
        </h1>
        <p className="mt-4 text-base sm:text-lg text-[var(--text-muted)] text-body-prose leading-relaxed">
          {language === "hi"
            ? "हर किसान के लिए जेब में कृषि वैज्ञानिक। स्मार्टफोन कैमरे से किसी भी पत्ते की तस्वीर लें और मात्र 2.4 सेकंड में बिना इंटरनेट सटीक रोग पहचान और जैविक उपचार पाएं।"
            : "An on-device agronomist for every grower. Point your camera at any troubled leaf to identify 40+ pathologies in 2.4 seconds with safe, non-toxic bio-remedies — even with zero cellular signal in the field."}
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <a
            href="#waitlist"
            className="btn-custom"
          >
            <span>{language === "hi" ? "ऐप प्रतीक्षा सूची में शामिल हों" : "Join the app waitlist"}</span>
            <ArrowRight className="w-4 h-4" />
          </a>
          <a
            href="#consent-section"
            className="inline-flex items-center gap-1.5 px-4 py-3 rounded-full border border-[var(--border-subdued)] bg-[var(--bg-surface)] text-sm font-semibold text-[var(--text-primary)] hover:bg-[var(--bg-surface-subdued)] transition-colors"
          >
            <span>{language === "hi" ? "डेटा सहमति मॉडल देखें" : "See Data Consent Model"}</span>
            <span aria-hidden="true">↓</span>
          </a>
        </div>
      </div>

      {/* 2. Core App Features & Phone Mockup */}
      <section className="pt-8 border-t border-[var(--border-subdued)]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Features Column */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <span className="text-xs font-mono font-bold text-[var(--brand-leaf)] uppercase tracking-wider block mb-1">
                APP CAPABILITIES
              </span>
              <h2 className="text-2xl sm:text-3xl font-display font-bold text-[var(--text-primary)]">
                {language === "hi" ? "खेत में तत्काल परिणाम देने वाली चार सुविधाएं" : "Four Core Capabilities Built for the Field"}
              </h2>
            </div>

            {/* Feature 1: Instant Diagnosis */}
            <div className="p-5 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subdued)]">
              <div className="flex items-center gap-2.5 mb-1.5 text-[var(--brand-forest)] font-bold">
                <ShieldCheck className="w-5 h-5 text-[var(--brand-leaf)]" />
                <h3 className="text-base font-bold text-[var(--text-primary)]">
                  {language === "hi" ? "40+ पत्ती रोगों की त्वरित पहचान" : "Instant 40+ Foliar Pathologies Detected"}
                </h3>
              </div>
              <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed pl-7">
                Trained on certified botanical pathology samples across tomato, paddy, chili, soybean, and pulses to differentiate fungal blights from bacterial spots and nutrient hunger.
              </p>
            </div>

            {/* Feature 2: Safe Bio-Remedies */}
            <div className="p-5 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subdued)]">
              <div className="flex items-center gap-2.5 mb-1.5 text-[var(--brand-forest)] font-bold">
                <Sparkles className="w-5 h-5 text-[var(--brand-leaf)]" />
                <h3 className="text-base font-bold text-[var(--text-primary)]">
                  {language === "hi" ? "शून्य रासायनिक बहाव वाले जैविक उपचार" : "Non-Toxic Organic Treatment Recipes"}
                </h3>
              </div>
              <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed pl-7">
                Clear formulation ratios for neem oil emulsions, copper soap biocides, Trichoderma bio-fungicides, and microbial compost teas. Zero groundwater contamination.
              </p>
            </div>

            {/* Feature 3: Offline Mode */}
            <div className="p-5 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subdued)]">
              <div className="flex items-center gap-2.5 mb-1.5 text-[var(--brand-forest)] font-bold">
                <WifiOff className="w-5 h-5 text-amber-600" />
                <h3 className="text-base font-bold text-[var(--text-primary)]">
                  {language === "hi" ? "100% ऑफलाइन कार्यक्षमता (2.4 सेकंड)" : "100% Offline Edge Inference (2.4 Seconds)"}
                </h3>
              </div>
              <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed pl-7">
                The entire 14MB quantized vision model runs within phone silicon memory. Works deep in valley fields, forest fringes, and remote Chhattisgarh blocks without mobile signal.
              </p>
            </div>

            {/* Feature 4: Health History */}
            <div className="p-5 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subdued)]">
              <div className="flex items-center gap-2.5 mb-1.5 text-[var(--brand-forest)] font-bold">
                <History className="w-5 h-5 text-[var(--brand-leaf)]" />
                <h3 className="text-base font-bold text-[var(--text-primary)]">
                  {language === "hi" ? "फसल स्वास्थ्य इतिहास एवं मौसमी ट्रैकिंग" : "Crop Health History & Treatment Tracker"}
                </h3>
              </div>
              <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed pl-7">
                Saves past scans with date stamps. Compare leaf lesion spread over 5 to 7 days to verify whether bio-treatment is stopping spore propagation.
              </p>
            </div>
          </div>

          {/* Right Phone Mockup */}
          <div className="lg:col-span-5 flex justify-center">
            <PhoneMockup />
          </div>
        </div>
      </section>

      {/* 3. DEDICATED SECTION: HOW SCANS ADD TO THE CHHATTISGARH CROP-HEALTH DATASET (WITH CONSENT) */}
      <section id="consent-section" className="pt-8 border-t border-[var(--border-subdued)]">
        <div className="max-w-3xl mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--bg-surface-subdued)] border border-[var(--border-subdued)] text-xs font-bold text-[var(--brand-leaf)] mb-2">
            <Database className="w-3.5 h-3.5" />
            <span>{language === "hi" ? "सहमति और क्षेत्रीय सुरक्षा" : "Consent-Based Epidemiology"}</span>
          </div>
          <h2
            style={{ fontFamily: "'Bricolage Grotesque', Figtree, sans-serif" }}
            className="text-2xl sm:text-4xl font-display font-bold text-[var(--text-primary)]"
          >
            {language === "hi"
              ? "स्कैन छत्तीसगढ़ फसल-स्वास्थ्य डेटाबेस में कैसे जुड़ते हैं (सहमति के साथ)"
              : "How Scans Add to the Chhattisgarh Crop-Health Dataset (With Consent)"}
          </h2>
          <p className="mt-2 text-sm sm:text-base text-[var(--text-muted)] text-body-prose">
            {language === "hi"
              ? "डेटा का मुद्रीकरण नहीं, बल्कि सामूहिक फसल सुरक्षा हमारा उद्देश्य है। जानें कि आपका स्कैन पूरी गोपनीयता के साथ पड़ोस के किसानों की रक्षा कैसे करता है।"
              : "Every scan remains private to the handset by default. Here is how voluntary grower participation builds an early warning shield for farming communities across Chhattisgarh."}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {/* Card 1: Default Offline Privacy */}
          <div className="p-6 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subdued)] flex flex-col justify-between shadow-xs">
            <div>
              <div className="w-10 h-10 rounded-xl bg-[var(--bg-surface-subdued)] text-[var(--brand-leaf)] flex items-center justify-center mb-4">
                <Lock className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-[var(--text-primary)] mb-2">
                1. Private on the Handset
              </h3>
              <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
                When you photograph a leaf, the inference model processes the image locally. No photo is automatically transmitted to any server or cloud database.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-[var(--border-subdued)] text-[11px] font-mono text-[var(--brand-leaf)]">
              Device-isolated by default
            </div>
          </div>

          {/* Card 2: Explicit Opt-In Toggle */}
          <div className="p-6 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subdued)] flex flex-col justify-between shadow-xs">
            <div>
              <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 flex items-center justify-center mb-4">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
              </div>
              <h3 className="text-lg font-bold text-[var(--text-primary)] mb-2">
                2. Explicit Grower Consent
              </h3>
              <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
                After reading your diagnosis, a simple toggle allows you to contribute the anonymous leaf pathology tag to the Chhattisgarh regional dataset. You can revoke this anytime.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-[var(--border-subdued)] text-[11px] font-mono text-emerald-700 dark:text-emerald-400">
              Clear 1-tap consent prompt
            </div>
          </div>

          {/* Card 3: Community Early Warning */}
          <div className="p-6 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subdued)] flex flex-col justify-between shadow-xs">
            <div>
              <div className="w-10 h-10 rounded-xl bg-[var(--bg-surface-subdued)] text-[var(--brand-soil)] flex items-center justify-center mb-4">
                <Users2 className="w-5 h-5 text-amber-600" />
              </div>
              <h3 className="text-lg font-bold text-[var(--text-primary)] mb-2">
                3. Village Early Warning
              </h3>
              <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
                Consented scans are stripped of metadata and clustered at the district level (e.g., Durg or Dhamtari). When 15+ early blight spots appear in a block, neighboring growers receive proactive warning alerts.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-[var(--border-subdued)] text-[11px] font-mono text-[var(--brand-leaf)]">
              Prevents regional harvest loss
            </div>
          </div>
        </div>

        {/* Reassurance Banner */}
        <div className="p-5 rounded-2xl bg-emerald-500/10 border border-emerald-500/25 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs">
          <div className="flex items-center gap-3">
            <ShieldCheck className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
            <span className="text-emerald-950 dark:text-emerald-100 font-medium">
              We never collect personal farmer names, telephone numbers, or cadastral plot coordinates in dataset contributions.
            </span>
          </div>
          <Link
            href="/data-policy"
            className="text-[var(--brand-leaf)] font-bold underline hover:no-underline shrink-0"
          >
            Read Full Data Policy
          </Link>
        </div>
      </section>

      {/* 4. Supported Crops and Diseases Directory */}
      <section id="crops" className="pt-8 border-t border-[var(--border-subdued)]">
        <div className="mb-8">
          <span className="text-xs font-mono font-bold text-[var(--brand-leaf)] uppercase tracking-wider block mb-1">
            TAXONOMY DIRECTORY
          </span>
          <h2 className="text-2xl sm:text-4xl font-display font-bold text-[var(--text-primary)]">
            {language === "hi" ? "समर्थित फसलें एवं पहचानी जाने वाली बीमारियां" : "Supported Crops & Disease Library"}
          </h2>
          <p className="mt-2 text-sm sm:text-base text-[var(--text-muted)] text-body-prose">
            Calibrated on Chhattisgarh agricultural patterns and ICAR reference foliar pathologies.
          </p>
        </div>

        {/* Crop Selector Tabs */}
        <div className="flex flex-wrap gap-2 pb-4 mb-6 border-b border-[var(--border-subdued)]" role="tablist">
          {SUPPORTED_CROPS.map((crop) => (
            <button
              key={crop.id}
              role="tab"
              aria-selected={selectedCrop.id === crop.id}
              onClick={() => setSelectedCrop(crop)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                selectedCrop.id === crop.id
                  ? "bg-[var(--brand-forest)] text-white shadow-xs"
                  : "bg-[var(--bg-surface-subdued)] text-[var(--text-muted)] hover:text-[var(--text-primary)] border border-[var(--border-subdued)]"
              }`}
            >
              {language === "hi" ? crop.hindiName : crop.cropName} ({crop.totalDiseasesDetected})
            </button>
          ))}
        </div>

        {/* Diseases for Selected Crop */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {selectedCrop.diseases.map((dis) => (
            <div
              key={dis.id}
              className="p-5 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subdued)] flex flex-col justify-between shadow-xs"
            >
              <div>
                <div className="flex items-start justify-between gap-2 mb-1">
                  <h4 className="font-bold text-base text-[var(--text-primary)]">
                    {dis.name}
                  </h4>
                  <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-[var(--bg-surface-subdued)] border border-[var(--border-subdued)] text-[var(--brand-leaf)] font-bold">
                    {dis.matchRate}
                  </span>
                </div>
                <p className="text-xs font-mono text-[var(--text-muted)] mb-2 italic">
                  {dis.scientificName}
                </p>
                <p className="text-xs text-[var(--text-muted)] leading-relaxed mb-4">
                  {dis.symptoms}
                </p>
              </div>
              <div className="pt-3 border-t border-[var(--border-subdued)] text-xs text-[var(--brand-leaf)] font-medium">
                <strong>Eco-Remedy:</strong> {dis.ecoTreatment}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Interactive Leaf Demo Integration */}
      <section className="pt-8 border-t border-[var(--border-subdued)]">
        <div className="mb-6">
          <h2 className="text-2xl sm:text-3xl font-display font-bold text-[var(--text-primary)]">
            Try On-Device Diagnosis On Real Leaves
          </h2>
          <p className="mt-1 text-sm text-[var(--text-muted)]">
            Tap different spots on the leaf to see how our offline model analyzes pathogens and suggests safe organic remedies.
          </p>
        </div>
        <InteractiveLeafDemo />
      </section>

      {/* 6. FAQ & "Join the app waitlist" CTA */}
      <section id="waitlist" className="pt-8 border-t border-[var(--border-subdued)]">
        <div className="max-w-3xl mb-8">
          <h2 className="text-2xl sm:text-3xl font-display font-bold text-[var(--text-primary)]">
            Frequently Asked Questions
          </h2>
          <p className="mt-1 text-sm text-[var(--text-muted)]">
            Straight answers about app compatibility, offline storage, and closed beta access.
          </p>
        </div>
        <div className="max-w-3xl mb-12">
          <FAQAccordion />
        </div>

        {/* Closing Conversion Box */}
        <div className="p-8 sm:p-12 rounded-3xl bg-[var(--bg-surface-subdued)] border border-[var(--border-subdued)] text-left flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="max-w-xl">
            <h3 className="text-2xl sm:text-3xl font-display font-bold text-[var(--text-primary)]">
              {language === "hi" ? "बंद बीटा में भाग लें और फसल बचाएं" : "Join the Closed Beta Waitlist"}
            </h3>
            <p className="mt-2 text-xs sm:text-sm text-[var(--text-muted)]">
              Free access for active growers in Chhattisgarh and Central India. Get early Android APK downloads and seasonal organic guidance.
            </p>
          </div>
          <Link
            href="/#waitlist"
            className="btn-custom shrink-0"
          >
            <span>{language === "hi" ? "ऐप प्रतीक्षा सूची में शामिल हों" : "Join the app waitlist"}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
