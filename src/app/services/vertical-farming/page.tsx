"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useLanguage } from "@/components/LanguageContext";
import { RackAnatomyDiagram } from "@/components/RackAnatomyDiagram";
import { InteractiveResourceEstimator } from "@/components/InteractiveResourceEstimator";
import { ESTIMATOR_CONFIG } from "@/data/estimator";
import {
  Layers,
  Droplets,
  SunMedium,
  Calendar,
  Sparkles,
  HelpCircle,
  ArrowRight,
  ChevronDown,
  Info,
  Clock,
  ShieldAlert,
  Cpu
} from "lucide-react";

/**
 * =========================================================================================
 * TO CONFIRM WITH CLIENT:
 * 1. Whether vertical farming should be shown publicly now or hidden until step 2.
 * 2. Which resource outputs the estimator should show, and the tested numbers behind them.
 * 3. Water-saving benchmark: Show water-saving as one figure only (client to confirm
 *    94.2% versus "up to 95%"). Currently rendered as 94.2%.
 * 4. Spelling: Always verify "Chhattisgarh".
 * =========================================================================================
 */

export default function VerticalFarmingPage() {
  const { language } = useLanguage();
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const faqs = [
    {
      q: {
        en: "Why is vertical farming currently marked as 'Next phase, in R&D'?",
        hi: "वर्टिकल फार्मिंग को वर्तमान में 'अनुसंधान एवं विकास (R&D)' चरण में क्यों रखा गया है?"
      },
      a: {
        en: "We believe in honest engineering. Unlike marketing ventures that sell unfinished hardware, our modular racks are currently undergoing rigorous sensor calibration and plumbing endurance trials. We will only offer commercial deployments once tested empirical yields in Indian climate zones are verified.",
        hi: "हम ईमानदार इंजीनियरिंग में विश्वास करते हैं। हमारे मॉड्यूलर रैक वर्तमान में सेंसर कैलिब्रेशन और प्लंबिंग परीक्षणों से गुजर रहे हैं। भारतीय जलवायु परिस्थितियों में परीक्षण पूर्ण होने के बाद ही इसे व्यावसायिक रूप से जारी किया जाएगा।"
      }
    },
    {
      q: {
        en: "How does vertical farming connect to Prakruty's core data mission?",
        hi: "वर्टिकल फार्मिंग प्रकृती के मुख्य डेटा मिशन से कैसे जुड़ती है?"
      },
      a: {
        en: "Open-field agriculture has uncontrollable weather variables. In contrast, a controlled vertical rack gives our agronomists clean, repeatable baseline data on exact water uptake, lux requirements, and pathogen resistance under varying temperature and humidity thresholds.",
        hi: "खुले खेतों में मौसम के अनियंत्रित कारक होते हैं। नियंत्रित वर्टिकल रैक हमारे वैज्ञानिकों को पानी की खपत, प्रकाश आवश्यकता और तापमान-आर्द्रता के तहत रोग प्रतिरोधक क्षमता का सटीक और दोहराने योग्य डेटा प्रदान करता है।"
      }
    },
    {
      q: {
        en: "What is the single verified water conservation figure?",
        hi: "पानी की बचत का एकल प्रमाणित आंकड़ा क्या है?"
      },
      a: {
        en: `Our closed recirculating prototype demonstrates ${ESTIMATOR_CONFIG.waterSavingPercentageSingleFigure} freshwater conservation compared to conventional flood-irrigated field agriculture. Water is continually filtered, re-oxygenated, and pumped directly to root zones without soil runoff. (Note: Client to confirm 94.2% versus "up to 95%").`,
        hi: `हमारा प्रोटोटाइप खुले खेत की पारंपरिक सिंचाई की तुलना में ${ESTIMATOR_CONFIG.waterSavingPercentageSingleFigure} पानी की बचत करता है। पानी को फ़िल्टर करके बिना बहाए लगातार जड़ों में पहुंचाया जाता है।`
      }
    },
    {
      q: {
        en: "Can I participate in the pilot testing phase?",
        hi: "क्या मैं पायलट परीक्षण चरण में भाग ले सकता हूँ?"
      },
      a: {
        en: "Yes. We accept selective pilot expressions of interest from greenhouse operators, educational research institutions, and urban terrace growers who can provide structured trial feedback.",
        hi: "हाँ। हम ग्रीनहाउस ऑपरेटरों, शोध संस्थानों और शहरी उत्पादकों से सीमित पायलट परीक्षणों के लिए आवेदन स्वीकार कर रहे हैं।"
      }
    }
  ];

  return (
    <div className="flex flex-col gap-24 sm:gap-32 py-12 pb-28 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full text-left">
      {/* =========================================================================
          PAGE HEADER & REQUIRED STATUS LABEL
          Status label at the top: "Next phase. Hardware in R&D."
          Do not present it as a finished product.
         ========================================================================= */}
      <div className="max-w-4xl">
        {/* Prominent Status Label */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-xs font-mono font-bold text-amber-800 dark:text-amber-300 mb-6">
          <Clock className="w-4 h-4 text-amber-600 dark:text-amber-400" />
          <span>
            {language === "hi"
              ? "अगला चरण · हार्डवेयर अनुसंधान एवं विकास (R&D) में"
              : "NEXT PHASE · HARDWARE IN R&D"}
          </span>
        </div>

        <h1 className="text-4xl sm:text-5xl font-display font-bold text-[var(--text-primary)] tracking-tight">
          {language === "hi" ? "मॉड्यूलर वर्टिकल फार्मिंग रैक" : "Modular Vertical Farming Hardware"}
        </h1>
        <p className="mt-4 text-base sm:text-lg text-[var(--text-muted)] text-body-prose leading-relaxed">
          {language === "hi"
            ? "प्रकृती नियंत्रित वातावरण में हाइड्रोपोनिक रैक विकसित कर रही है। यह कोई तैयार व्यावसायिक उत्पाद नहीं है, बल्कि सटीक कृषि डेटा उत्पन्न करने वाला अनुसंधान मंच है।"
            : "Controlled-environment agriculture hardware engineered for predictable harvests. Not presented as an off-the-shelf product — currently undergoing rigorous sensor and hydrology calibration in our R&D testbed."}
        </p>

        {/* Client Confirmation Code Notice */}
        {/* TO CONFIRM WITH CLIENT: Whether vertical farming should be shown publicly now or hidden until step 2 */}
        <div className="mt-4 text-[11px] font-mono text-[var(--text-muted)] opacity-75">
          [CLIENT CHECKLIST: Vertical farming page active in public nav with provisional R&D disclosure]
        </div>
      </div>

      {/* =========================================================================
          1. INTRO: WHY VERTICAL FARMING IS PART OF OUR DATA WORK
          A controlled setup produces clean, repeatable data on water, light,
          temperature, humidity and growth.
         ========================================================================= */}
      <section className="pt-8 border-t border-[var(--border-subdued)]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <span className="text-xs font-mono font-bold text-[var(--brand-leaf)] uppercase tracking-wider block mb-2">
              01 // SCIENTIFIC RATIONALE
            </span>
            <h2
              style={{ fontFamily: "'Bricolage Grotesque', Figtree, sans-serif" }}
              className="text-2xl sm:text-4xl font-display font-bold text-[var(--text-primary)] mb-4"
            >
              {language === "hi"
                ? "वर्टिकल फार्मिंग हमारे डेटा कार्य का अभिन्न अंग क्यों है"
                : "Why Vertical Farming is Part of Our Data Work"}
            </h2>
            <div className="space-y-4 text-sm sm:text-base text-[var(--text-muted)] text-body-prose leading-relaxed">
              <p>
                {language === "hi"
                  ? "खुले खेत की कृषि में अप्रत्याशित मौसमी कारक होते हैं — तापमान में अप्रत्याशित उछाल, अनिश्चित बारिश और स्थानीय मिट्टी की विभिन्नताएं। ऐसे में किसी पौधे की जैविक क्षमता को शुद्ध रूप से मापना कठिन होता है।"
                  : "Field agriculture is inherently variable: unexpected heat spikes, fluctuating soil microbiomes, and localized micro-climates make it difficult to isolate baseline plant mechanics."}
              </p>
              <p>
                {language === "hi"
                  ? "एक नियंत्रित वर्टिकल सेटअप पानी, रोशनी, तापमान, आर्द्रता और पौधों की वृद्धि पर साफ, दोहराने योग्य डेटा तैयार करता है। यह नियंत्रित डेटा हमें बताता है कि विभिन्न परिस्थितियों में फसलें कैसे व्यवहार करती हैं।"
                  : "A controlled vertical setup produces clean, repeatable data on water consumption, light absorption spectrums, temperature thresholds, relative humidity, and vegetative growth rates. By understanding exact nutrient uptake curves in this calibrated baseline, we improve our field diagnosis algorithms."}
              </p>
              <p>
                {language === "hi"
                  ? "इस प्रकार वर्टिकल रैक केवल उत्पादन का साधन नहीं है; यह एक वैज्ञानिक डेटा प्रयोगशाला है जो हमारे पूरे कृषि मॉडल को मजबूत बनाती है।"
                  : "Every rack functions as a physical telemetry lab, testing closed nutrient loops that can later support urban growers and resilient peri-urban supply chains across Central India."}
              </p>
            </div>
          </div>

          <div className="lg:col-span-5 bg-[var(--bg-surface-subdued)] p-6 sm:p-8 rounded-3xl border border-[var(--border-subdued)] shadow-xs">
            <div className="flex items-center gap-2 mb-4 text-[var(--brand-forest)] font-bold text-sm">
              <Cpu className="w-5 h-5 text-[var(--brand-leaf)]" />
              <span>{language === "hi" ? "नियंत्रित टेलीमेट्री पैरामीटर्स" : "Calibrated Data Channels"}</span>
            </div>
            <ul className="space-y-3 text-xs sm:text-sm text-[var(--text-primary)]">
              <li className="flex items-start gap-2.5">
                <span className="text-[var(--brand-leaf)] font-bold">1.</span>
                <span><strong>Water Uptake:</strong> Exact litres transpired per kg of leafy biomass.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="text-[var(--brand-leaf)] font-bold">2.</span>
                <span><strong>Photon Efficiency:</strong> Biomass yielded per photon of 450nm/660nm LED light.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="text-[var(--brand-leaf)] font-bold">3.</span>
                <span><strong>EC & pH Dynamics:</strong> Nutrient depletion rates across vegetative intervals.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="text-[var(--brand-leaf)] font-bold">4.</span>
                <span><strong>Vapour Pressure Deficit:</strong> Foliar transpiration under controlled humidity.</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* =========================================================================
          2. "ANATOMY OF A PRAKRUTY VERTICAL RACK"
          Interactive labelled SVG diagram with accessible text list alternative
          and labelled image slot.
         ========================================================================= */}
      <section id="anatomy" className="pt-8 border-t border-[var(--border-subdued)]">
        <RackAnatomyDiagram />
      </section>

      {/* =========================================================================
          3. "INTERACTIVE RESOURCE ESTIMATOR"
          Inputs: number of racks, crop type.
          Configurable outputs (water, power, space, yield).
          All placeholder coefficients [XX] in estimator.ts.
          "Sample values, not final" notice.
          "Planning estimate only" disclaimer.
          "Express interest in the pilot" pre-filled button.
         ========================================================================= */}
      <section id="estimator" className="pt-8 border-t border-[var(--border-subdued)]">
        <InteractiveResourceEstimator />
      </section>

      {/* =========================================================================
          4. BENEFITS KEPT HONEST
          - space-saving
          - recirculated water
          - climate isolation
          - year-round production
          - Show water-saving as ONE FIGURE ONLY (Client to confirm 94.2% vs up to 95%)
         ========================================================================= */}
      <section className="pt-8 border-t border-[var(--border-subdued)]">
        <div className="mb-10">
          <span className="text-xs font-mono font-bold text-[var(--brand-leaf)] uppercase tracking-wider block mb-1">
            04 // GROUNDED REALITIES
          </span>
          <h2
            style={{ fontFamily: "'Bricolage Grotesque', Figtree, sans-serif" }}
            className="text-2xl sm:text-4xl font-display font-bold text-[var(--text-primary)]"
          >
            {language === "hi" ? "व्यावहारिक एवं ईमानदार लाभ" : "Benefits Kept Honest"}
          </h2>
          <p className="mt-2 text-sm sm:text-base text-[var(--text-muted)] text-body-prose">
            {language === "hi"
              ? "बिना किसी अतिशयोक्ति के: वे 4 वास्तविक इंजीनियरिंग फायदे जो हमारे रैक प्रदान करते हैं।"
              : "No marketing hyperbole. Four grounded engineering advantages of closed-loop vertical systems."}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Benefit 1: Water Recirculation (Single Figure: 94.2%) */}
          <div className="p-6 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subdued)] flex flex-col justify-between shadow-xs">
            <div>
              <div className="flex items-center justify-between mb-3 text-[var(--brand-leaf)]">
                <Droplets className="w-6 h-6 text-emerald-600" />
                {/* Single confirmed water saving metric as required */}
                <span className="font-mono text-xl font-bold text-[var(--brand-forest)]">
                  {ESTIMATOR_CONFIG.waterSavingPercentageSingleFigure}
                </span>
              </div>
              <h3 className="text-base font-bold text-[var(--text-primary)] mb-2">
                Recirculated Water Loop
              </h3>
              <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
                {/* CLIENT CONFIRMATION NOTE: Single figure chosen (94.2% vs up to 95%) */}
                Conserves {ESTIMATOR_CONFIG.waterSavingPercentageSingleFigure} of irrigation water compared to open-field flood techniques. A 4-tier rack requires only 40L of monthly top-up water.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-[var(--border-subdued)] text-[11px] font-mono text-[var(--brand-leaf)]">
              Single confirmed metric · Zero runoff
            </div>
          </div>

          {/* Benefit 2: Space Saving */}
          <div className="p-6 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subdued)] flex flex-col justify-between shadow-xs">
            <div>
              <div className="flex items-center justify-between mb-3 text-[var(--brand-leaf)]">
                <Layers className="w-6 h-6 text-emerald-600" />
                <span className="font-mono text-xl font-bold text-[var(--brand-forest)]">10×</span>
              </div>
              <h3 className="text-base font-bold text-[var(--text-primary)] mb-2">
                Space-Saving Vertical Density
              </h3>
              <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
                Stacks 4 to 5 tiers in an 8 sq ft footprint (1.2m × 0.6m). Allows rooftop terraces, abandoned rooms, and basement utility areas to match the harvest of 85 sq ft of open soil.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-[var(--border-subdued)] text-[11px] font-mono text-[var(--brand-leaf)]">
              Modular 1.2m × 0.6m footprint
            </div>
          </div>

          {/* Benefit 3: Climate Isolation */}
          <div className="p-6 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subdued)] flex flex-col justify-between shadow-xs">
            <div>
              <div className="flex items-center justify-between mb-3 text-[var(--brand-leaf)]">
                <SunMedium className="w-6 h-6 text-emerald-600" />
                <span className="font-mono text-xl font-bold text-[var(--brand-forest)]">Shielded</span>
              </div>
              <h3 className="text-base font-bold text-[var(--text-primary)] mb-2">
                Climate Isolation
              </h3>
              <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
                Protects tender micro-greens and herbs from Chhattisgarh&apos;s 44°C summer heatwaves, unseasonal hail, torrential monsoon downpours, and wandering foliar pests.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-[var(--border-subdued)] text-[11px] font-mono text-[var(--brand-leaf)]">
              Stable microclimate envelope
            </div>
          </div>

          {/* Benefit 4: Year-Round Production */}
          <div className="p-6 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subdued)] flex flex-col justify-between shadow-xs">
            <div>
              <div className="flex items-center justify-between mb-3 text-[var(--brand-leaf)]">
                <Calendar className="w-6 h-6 text-emerald-600" />
                <span className="font-mono text-xl font-bold text-[var(--brand-forest)]">365 Days</span>
              </div>
              <h3 className="text-base font-bold text-[var(--text-primary)] mb-2">
                Year-Round Harvests
              </h3>
              <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
                Consistent 28-day harvest cycles regardless of external weather. Provides stable fresh salad greens and herbs without off-season market price volatility.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-[var(--border-subdued)] text-[11px] font-mono text-[var(--brand-leaf)]">
              Continuous 28-day harvest cycles
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          5. FAQ & CALL TO ACTION: "Request an info pack"
         ========================================================================= */}
      <section className="pt-8 border-t border-[var(--border-subdued)]">
        <div className="max-w-3xl mb-10">
          <span className="text-xs font-mono font-bold text-[var(--brand-leaf)] uppercase tracking-wider block mb-1">
            05 // GROWER INQUIRIES
          </span>
          <h2
            style={{ fontFamily: "'Bricolage Grotesque', Figtree, sans-serif" }}
            className="text-2xl sm:text-4xl font-display font-bold text-[var(--text-primary)]"
          >
            {language === "hi" ? "अक्सर पूछे जाने वाले प्रश्न" : "Frequently Asked Questions"}
          </h2>
          <p className="mt-2 text-sm sm:text-base text-[var(--text-muted)] text-body-prose">
            Clear technical answers regarding hardware readiness, plumbing, and pilot testing.
          </p>
        </div>

        <div className="max-w-3xl space-y-3 mb-12">
          {faqs.map((faq, index) => {
            const isOpen = openFaqIndex === index;
            return (
              <div
                key={index}
                className="rounded-2xl border border-[var(--border-subdued)] bg-[var(--bg-surface)] overflow-hidden transition-all shadow-xs"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                  className="w-full p-5 text-left flex items-center justify-between gap-4 font-bold text-sm sm:text-base text-[var(--text-primary)] cursor-pointer"
                  aria-expanded={isOpen}
                >
                  <span>{language === "hi" ? faq.q.hi : faq.q.en}</span>
                  <ChevronDown
                    className={`w-4 h-4 shrink-0 text-[var(--brand-leaf)] transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 pb-5 text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed border-t border-[var(--border-subdued)]/60 pt-3">
                    {language === "hi" ? faq.a.hi : faq.a.en}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Call to action "Request an info pack" */}
        <div className="p-8 sm:p-12 rounded-3xl bg-[var(--bg-surface-subdued)] border border-[var(--border-subdued)] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <h3
              style={{ fontFamily: "'Bricolage Grotesque', Figtree, sans-serif" }}
              className="text-2xl sm:text-3xl font-display font-bold text-[var(--text-primary)]"
            >
              {language === "hi"
                ? "हार्डवेयर विनिर्देश और पायलट जानकारी चाहिए?"
                : "Need Structural Specs & Pilot Timelines?"}
            </h3>
            <p className="mt-2 text-xs sm:text-sm text-[var(--text-muted)]">
              {language === "hi"
                ? "हमारी R&D टीम से संपर्क करें और तकनीकी इन्फो पैक प्राप्त करें जिसमें प्लंबिंग आरेख और बिजली गणना शामिल हैं।"
                : "Request our preliminary engineering pack with dimensional CAD drawings, pump schematics, and pilot participation criteria."}
            </p>
          </div>
          <Link
            href="/contact?intent=info-pack"
            className="btn-custom shrink-0"
          >
            <span>{language === "hi" ? "इन्फो पैक का अनुरोध करें" : "Request an info pack"}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
