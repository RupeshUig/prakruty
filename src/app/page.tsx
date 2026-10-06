"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import gsap from "gsap";
import { useLanguage } from "@/components/LanguageContext";
import { InteractiveLeafDemo } from "@/components/InteractiveLeafDemo";
import { InteractiveDiseaseLibrary } from "@/components/InteractiveDiseaseLibrary";
import { GrowerJourneyTimeline } from "@/components/GrowerJourneyTimeline";
import { GrowerTestimonials } from "@/components/GrowerTestimonials";
import { TechnologyPillars } from "@/components/TechnologyPillars";
import { WaitlistForm } from "@/components/WaitlistForm";
import { FAQAccordion } from "@/components/FAQAccordion";
import { GsapCounter, GsapScrollReveal, GsapFloat } from "@/components/GsapAnimations";
import { DatedNumbersStrip } from "@/components/DatedNumbersStrip";
import { ChhattisgarhMap } from "@/components/ChhattisgarhMap";
import { DataCollectionFlow } from "@/components/DataCollectionFlow";
import { DataPromiseCard } from "@/components/DataPromiseCard";
import {
  Camera,
  Zap,
  CheckCircle2,
  ArrowRight,
  WifiOff,
  Droplets,
  Layers,
  Sprout,
  Users2,
  ShieldCheck,
  Sparkles,
  MapPin,
  Database,
  Clock
} from "lucide-react";

export default function HomePage() {
  const { t, language } = useLanguage();
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const ctx = gsap.context(() => {
      // Smooth GSAP staggered entrance on hero content
      gsap.from(".gsap-hero-item", {
        y: 28,
        opacity: 0,
        duration: 0.85,
        stagger: 0.12,
        ease: "power2.out",
      });

      // Smooth GSAP reveal on hero image
      gsap.from(".gsap-hero-image", {
        scale: 0.95,
        opacity: 0,
        duration: 1,
        ease: "power2.out",
        delay: 0.2,
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={heroRef} className="flex flex-col gap-24 sm:gap-32 pb-24 overflow-hidden">
      {/* =========================================================================
          1. HERO SECTION (Data-Driven Positioning in Chhattisgarh)
          Primary Button: #EAF1DD with #0F1D14 text
          Secondary Button: #00000000 with #EAF1DD text & box-shadow: 0 0 0 2px #EAF1DD
         ========================================================================= */}
      <section className="relative pt-8 sm:pt-14 pb-4 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Hero Column */}
          <div className="lg:col-span-6 flex flex-col items-start text-left">
            {/* Status note with Chhattisgarh Data-Driven Positioning */}
            <div className="gsap-hero-item inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[var(--bg-surface-subdued)] border border-[var(--border-subdued)] text-xs font-semibold text-[var(--brand-leaf)] mb-6">
              <span className="w-2.5 h-2.5 rounded-full bg-[var(--brand-sprout)] animate-pulse" />
              <span>
                {language === "hi"
                  ? "डेटा-आधारित कृषि बुद्धिमत्ता · छत्तीसगढ़ में स्थापित"
                  : "Data-Driven Agricultural Intelligence · Rooted in Chhattisgarh"}
              </span>
            </div>

            {/* Main Headline in Bricolage Grotesque */}
            <h1
              style={{ fontFamily: "'Bricolage Grotesque', Figtree, sans-serif" }}
              className="gsap-hero-item text-4xl sm:text-5xl lg:text-6xl font-display font-bold tracking-tight text-[var(--text-primary)] leading-[1.12]"
            >
              {language === "hi"
                ? "छत्तीसगढ़ के खेतों से सटीक डेटा, सेकंडों में फसल निदान।"
                : "Real field data from Chhattisgarh. Instant diagnosis for your crop."}
            </h1>

            {/* Subtitle in Figtree */}
            <p className="gsap-hero-item mt-5 text-base sm:text-lg text-[var(--text-muted)] text-body-prose leading-relaxed">
              {language === "hi"
                ? "पत्ती की एक फोटो लें। बिना इंटरनेट के 2.4 सेकंड में सटीक रोग पहचान और जैविक उपचार पाएं। प्रकृती स्थानीय कृषि डेटा एकत्र करती है ताकि किसानों को रासायनिक दवाओं के अंधाधुंध छिड़काव से बचाया जा सके।"
                : "Prakruty collects and analyses agricultural data from farms across Chhattisgarh. Take a photo of any leaf to detect 40+ pathologies in 2.4 seconds with safe, non-toxic bio-remedies — even with zero cellular signal in the field."}
            </p>

            {/* Action Buttons */}
            <div className="gsap-hero-item mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#waitlist"
                className="btn-custom"
              >
                <span>{t.hero.ctaWaitlist}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <Link
                href="/services/plant-diagnosis"
                className="btn-secondary"
              >
                <span>{language === "hi" ? "पौधा निदान ऐप देखें" : "Explore Diagnosis App"}</span>
                <span aria-hidden="true">→</span>
              </Link>
            </div>

            {/* GSAP Counters: 4 verified core metrics */}
            <div className="gsap-hero-item mt-10 pt-6 border-t border-[var(--border-subdued)] w-full grid grid-cols-2 sm:grid-cols-4 gap-4 text-left">
              <div>
                <p className="text-2xl sm:text-3xl font-bold font-mono text-[var(--brand-forest)]">
                  <GsapCounter targetValue={2.4} suffix="s" decimals={1} />
                </p>
                <p className="text-xs text-[var(--text-muted)] mt-0.5">
                  {language === "hi" ? "फोन पर निदान का समय" : "Offline scan speed"}
                </p>
              </div>

              <div>
                <p className="text-2xl sm:text-3xl font-bold font-mono text-[var(--brand-forest)]">
                  <GsapCounter targetValue={40} suffix="+" />
                </p>
                <p className="text-xs text-[var(--text-muted)] mt-0.5">
                  {language === "hi" ? "पहचाने जाने वाले रोग" : "Leaf diseases detected"}
                </p>
              </div>

              <div>
                <p className="text-2xl sm:text-3xl font-bold font-mono text-[var(--brand-forest)]">
                  <GsapCounter targetValue={94.2} suffix="%" decimals={1} />
                </p>
                <p className="text-xs text-[var(--text-muted)] mt-0.5">
                  {language === "hi" ? "पानी की बचत (रैक)" : "Water recycled in racks"}
                </p>
              </div>

              <div>
                <p className="text-2xl sm:text-3xl font-bold font-mono text-[var(--brand-forest)]">
                  <GsapCounter targetValue={100} suffix="%" />
                </p>
                <p className="text-xs text-[var(--text-muted)] mt-0.5">
                  {language === "hi" ? "ऑफलाइन कार्यक्षमता" : "Works with 0 signal"}
                </p>
              </div>
            </div>
          </div>

          {/* Right Hero Column: Authentic photo representing Prakruty */}
          <div className="lg:col-span-6 w-full gsap-hero-image">
            <div className="relative w-full aspect-[4/3] rounded-3xl overflow-hidden border border-[var(--border-subdued)] shadow-2xl bg-stone-900">
              <Image
                src="/hero_photo.jpg"
                alt="Prakruty agronomist and grower examining crops in Chhattisgarh"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
                priority
              />

              {/* Live Diagnostic Overlay Card with GSAP Float animation */}
              <GsapFloat className="absolute bottom-4 left-4 right-4" yDistance={5} duration={3}>
                <div className="p-4 rounded-2xl bg-black/85 backdrop-blur-md border border-white/20 text-white text-left shadow-lg">
                  <div className="flex items-center justify-between gap-2 pb-2 mb-2 border-b border-white/15">
                    <div className="flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                      <span className="text-xs font-semibold uppercase tracking-wider text-emerald-300">
                        {language === "hi" ? "छत्तीसगढ़ फील्ड निदान सक्रिय" : "Chhattisgarh Field Engine"}
                      </span>
                    </div>
                    <span className="text-xs font-mono text-white/80">2.4s offline</span>
                  </div>
                  <div className="flex items-baseline justify-between gap-2">
                    <div>
                      <h3
                        style={{ fontFamily: "'Bricolage Grotesque', Figtree, sans-serif" }}
                        className="text-base sm:text-lg font-bold text-white font-display"
                      >
                        Tomato Late Blight
                      </h3>
                      <p className="text-xs text-white/70 italic">Phytophthora infestans · Raipur Trial</p>
                    </div>
                    <span className="px-2.5 py-1 rounded-lg bg-emerald-500/25 border border-emerald-400/40 text-emerald-300 text-xs font-mono font-bold">
                      94.8% Match
                    </span>
                  </div>
                  <p className="mt-2 text-xs text-white/85 leading-relaxed">
                    <strong>{language === "hi" ? "जैविक उपचार:" : "Organic Remedy:"}</strong> Copper soap spray or Trichoderma bio-fungicide. Zero chemical runoff.
                  </p>
                </div>
              </GsapFloat>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          2. DATED NUMBERS STRIP (Required Component: "dated numbers strip")
         ========================================================================= */}
      <DatedNumbersStrip />

      {/* =========================================================================
          3. CHHATTISGARH INTERACTIVE MAP (Required Component: "Chhattisgarh map")
         ========================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="mb-8 text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--bg-surface-subdued)] border border-[var(--border-subdued)] text-xs font-bold text-[var(--brand-leaf)] mb-2">
            <MapPin className="w-3.5 h-3.5" />
            <span>{language === "hi" ? "क्षेत्रीय उपस्थिति" : "Regional Footprint"}</span>
          </div>
          <h2
            style={{ fontFamily: "'Bricolage Grotesque', Figtree, sans-serif" }}
            className="text-2xl sm:text-4xl font-display font-bold text-[var(--text-primary)]"
          >
            {language === "hi" ? "छत्तीसगढ़ भर के खेतों से डेटा संग्रह" : "Active Field Operations Across Chhattisgarh"}
          </h2>
          <p className="text-sm sm:text-base text-[var(--text-muted)] text-body-prose mt-1">
            {language === "hi"
              ? "रायपुर, दुर्ग, राजनंदगांव, बिलासपुर और बस्तर के विभिन्न कृषि-जलवायु क्षेत्रों में हमारे ऑन-डिवाइस मॉडल परखे जा रहे हैं।"
              : "Explore our pilot district clusters and the local crops calibrated against our offline computer vision models."}
          </p>
        </div>
        <ChhattisgarhMap />
      </section>

      {/* =========================================================================
          4. HOW DATA IS COLLECTED (Required Component: "how data is collected")
         ========================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <DataCollectionFlow />
      </section>

      {/* =========================================================================
          5. THE INTERACTIVE LEAF INSPECTION BENCH
         ========================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="mb-6 text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--bg-surface-subdued)] border border-[var(--border-subdued)] text-xs font-bold text-[var(--brand-leaf)] mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{language === "hi" ? "इंटरएक्टिव परीक्षण टूल" : "Interactive Diagnostic Tool"}</span>
          </div>
          <h2
            style={{ fontFamily: "'Bricolage Grotesque', Figtree, sans-serif" }}
            className="text-2xl sm:text-4xl font-display font-bold text-[var(--text-primary)]"
          >
            {language === "hi" ? "पत्ती पर दिए गए धब्बों को जांचें" : "Try on-device diagnosis on real leaves"}
          </h2>
          <p className="text-sm sm:text-base text-[var(--text-muted)] text-body-prose mt-1">
            {language === "hi"
              ? "पत्ती के किसी भी हिस्से को छूकर देखें कि कैसे हमारा मॉडल सेकंडों में रोग और जैविक उपचार बताता है।"
              : "Tap different spots on the leaf to see how our offline model analyzes pathogens and suggests safe organic remedies."}
          </p>
        </div>
        <InteractiveLeafDemo />
      </section>

      {/* =========================================================================
          6. THE TWO TOOLS OVERVIEW (Links to dedicated services pages)
         ========================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="mb-10 text-left">
          <h2
            style={{ fontFamily: "'Bricolage Grotesque', Figtree, sans-serif" }}
            className="text-2xl sm:text-4xl font-display font-bold text-[var(--text-primary)]"
          >
            {language === "hi" ? "हमारे दो प्रमुख कृषि उपकरण" : "Two Groundbreaking Agricultural Tools"}
          </h2>
          <p className="mt-2 text-sm sm:text-base text-[var(--text-muted)] text-body-prose">
            Software for every grower&apos;s pocket, and controlled-environment hardware in R&D.
          </p>
        </div>

        <GsapScrollReveal className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch" stagger={0.2}>
          {/* Tool 1: AI Phone App */}
          <div className="rounded-3xl border border-[var(--border-subdued)] bg-[var(--bg-surface)] p-6 sm:p-8 flex flex-col justify-between shadow-[var(--card-shadow)] text-left">
            <div>
              <div className="flex items-center justify-between gap-3 mb-4">
                <span className="text-xs font-bold uppercase tracking-wider text-[var(--brand-leaf)]">
                  {t.twoProducts.appStage}
                </span>
                <span className="inline-flex items-center gap-1 text-xs px-2.5 py-0.5 rounded-full bg-[var(--bg-surface-subdued)] text-[var(--text-muted)]">
                  <WifiOff className="w-3 h-3 text-amber-600" />
                  <span>Works 100% Offline</span>
                </span>
              </div>

              <h3
                style={{ fontFamily: "'Bricolage Grotesque', Figtree, sans-serif" }}
                className="text-2xl sm:text-3xl font-display font-bold text-[var(--text-primary)] mb-3"
              >
                {t.twoProducts.appTitle}
              </h3>
              <p className="text-sm text-[var(--text-muted)] text-body-prose mb-6 leading-relaxed">
                {t.twoProducts.appDesc}
              </p>

              <div className="relative w-full aspect-[16/9] rounded-2xl overflow-hidden border border-[var(--border-subdued)] mb-6">
                <Image
                  src="/field_trial.jpg"
                  alt="Farmer inspecting leaf disease using mobile camera"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-4">
                  <p className="text-xs text-white font-mono">
                    Calibrated Across Chhattisgarh Farm Clusters
                  </p>
                </div>
              </div>

              <ul className="space-y-3 text-sm text-[var(--text-primary)] mb-8">
                <li className="flex items-start gap-2.5">
                  <span className="text-[var(--brand-leaf)] font-bold text-base leading-none">✓</span>
                  <span>Detects 40+ foliar diseases across major Indian crops</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-[var(--brand-leaf)] font-bold text-base leading-none">✓</span>
                  <span>Consented scans enrich regional crop-health early warning</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-[var(--brand-leaf)] font-bold text-base leading-none">✓</span>
                  <span>Recommends practical, safe bio-fungicide remedies</span>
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

          {/* Tool 2: Vertical Farming Hardware (Marked clearly as Next phase, in R&D) */}
          <div className="rounded-3xl border border-[var(--border-subdued)] bg-[var(--bg-surface)] p-6 sm:p-8 flex flex-col justify-between shadow-[var(--card-shadow)] text-left">
            <div>
              <div className="flex items-center justify-between gap-3 mb-4">
                <span className="text-xs font-bold uppercase tracking-wider text-amber-700 dark:text-amber-300 bg-amber-500/10 px-2.5 py-1 rounded-full border border-amber-500/25">
                  Next phase. Hardware in R&D.
                </span>
                <span className="inline-flex items-center gap-1 text-xs px-2.5 py-0.5 rounded-full bg-[var(--bg-surface-subdued)] text-[var(--brand-leaf)] font-semibold">
                  <Droplets className="w-3 h-3 text-emerald-600" />
                  <span>94.2% Less Water</span>
                </span>
              </div>

              <h3
                style={{ fontFamily: "'Bricolage Grotesque', Figtree, sans-serif" }}
                className="text-2xl sm:text-3xl font-display font-bold text-[var(--text-primary)] mb-3"
              >
                {t.twoProducts.racksTitle}
              </h3>
              <p className="text-sm text-[var(--text-muted)] text-body-prose mb-6 leading-relaxed">
                Controlled setup producing clean, repeatable data on water, light, temperature, humidity and plant growth.
              </p>

              <div className="relative w-full aspect-[16/9] rounded-2xl overflow-hidden border border-[var(--border-subdued)] mb-6">
                <Image
                  src="/vertical_farming.jpg"
                  alt="Modular vertical farming racks by Prakruty"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-4">
                  <p className="text-xs text-white font-mono">
                    Hardware Prototype: 4-Tier Hydroponic LED Tower
                  </p>
                </div>
              </div>

              <ul className="space-y-3 text-sm text-[var(--text-primary)] mb-8">
                <li className="flex items-start gap-2.5">
                  <span className="text-[var(--brand-leaf)] font-bold text-base leading-none">✓</span>
                  <span>94.2% water saved in recirculating closed loop</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-[var(--brand-leaf)] font-bold text-base leading-none">✓</span>
                  <span>Interactive labelled SVG diagram of all 6 sub-systems</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-[var(--brand-leaf)] font-bold text-base leading-none">✓</span>
                  <span>Planning resource estimator with customizable outputs</span>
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
        </GsapScrollReveal>
      </section>

      {/* =========================================================================
          7. DATA PROMISE (Required Component: "data promise")
         ========================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <DataPromiseCard />
      </section>

      {/* =========================================================================
          8. INTERACTIVE CROP DISEASE PATHOLOGY LIBRARY
         ========================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <InteractiveDiseaseLibrary />
      </section>

      {/* =========================================================================
          9. GROWER SEASONAL TIMELINE & TESTIMONIALS
         ========================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <GrowerJourneyTimeline />
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <GrowerTestimonials />
      </section>

      {/* =========================================================================
          10. TECHNOLOGY BUILT FOR THE FIELD
         ========================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <TechnologyPillars />
      </section>

      {/* =========================================================================
          11. FAQ & WAITLIST FORM (Closing Call to Action)
         ========================================================================= */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 w-full text-left">
        <div className="mb-8">
          <h2
            style={{ fontFamily: "'Bricolage Grotesque', Figtree, sans-serif" }}
            className="text-2xl sm:text-4xl font-display font-bold text-[var(--text-primary)]"
          >
            {t.servicesPage.faqHeading}
          </h2>
          <p className="mt-2 text-sm sm:text-base text-[var(--text-muted)]">
            {t.servicesPage.faqSub}
          </p>
        </div>
        <FAQAccordion />
      </section>

      {/* Waitlist Form Section */}
      <section id="waitlist" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <WaitlistForm />
      </section>
    </div>
  );
}
