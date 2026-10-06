"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/components/LanguageContext";
import { ChhattisgarhMap } from "@/components/ChhattisgarhMap";
import { DatedNumbersStrip } from "@/components/DatedNumbersStrip";
import {
  Database,
  ShieldCheck,
  BarChart3,
  FileCheck2,
  Lock,
  ArrowRight,
  Send,
  Loader2,
  CheckCircle2,
  AlertCircle,
  TrendingUp,
  Layers,
  Info
} from "lucide-react";

export default function DataPage() {
  const { language } = useLanguage();

  // Selected crop for the sample chart
  const [sampleCrop, setSampleCrop] = useState<"tomato" | "paddy" | "chili">("tomato");

  // Data Request Form state
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    organization: "",
    orgType: "research",
    purpose: "",
    datasetSelection: "foliar-pathology",
    agreedToTerms: false
  });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const sampleChartData = {
    tomato: [
      { month: "Jun", incidence: 14, disease: "Early Blight", humidity: "65%" },
      { month: "Jul", incidence: 48, disease: "Late Blight", humidity: "88%" },
      { month: "Aug", incidence: 72, disease: "Late Blight", humidity: "92%" },
      { month: "Sep", incidence: 54, disease: "Bacterial Spot", humidity: "82%" },
      { month: "Oct", incidence: 28, disease: "Early Blight", humidity: "70%" },
      { month: "Nov", incidence: 12, disease: "Leaf Mold", humidity: "58%" }
    ],
    paddy: [
      { month: "Jun", incidence: 8, disease: "Seedling Blight", humidity: "65%" },
      { month: "Jul", incidence: 32, disease: "Sheath Blight", humidity: "88%" },
      { month: "Aug", incidence: 84, disease: "Rice Blast", humidity: "92%" },
      { month: "Sep", incidence: 66, disease: "Brown Spot", humidity: "82%" },
      { month: "Oct", incidence: 22, disease: "Bacterial Leaf Streak", humidity: "70%" },
      { month: "Nov", incidence: 6, disease: "Stem Rot", humidity: "58%" }
    ],
    chili: [
      { month: "Jun", incidence: 12, disease: "Anthracnose", humidity: "65%" },
      { month: "Jul", incidence: 38, disease: "Leaf Curl Virus", humidity: "88%" },
      { month: "Aug", incidence: 62, disease: "Anthracnose", humidity: "92%" },
      { month: "Sep", incidence: 58, disease: "Powdery Mildew", humidity: "82%" },
      { month: "Oct", incidence: 44, disease: "Bacterial Wilt", humidity: "70%" },
      { month: "Nov", incidence: 18, disease: "Cercospora Spot", humidity: "58%" }
    ]
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.organization.trim() || !formData.purpose.trim()) {
      setStatus("error");
      setErrorMessage(
        language === "hi"
          ? "कृपया सभी आवश्यक फ़ील्ड भरें।"
          : "Please complete all required fields."
      );
      return;
    }
    if (!formData.agreedToTerms) {
      setStatus("error");
      setErrorMessage(
        language === "hi"
          ? "कृपया डेटा उपयोग नीति और शर्तों को स्वीकार करें।"
          : "Please agree to the data ethics policy."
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
          role: "researcher",
          subjectDetails: `Data Access Request: ${formData.organization} (${formData.datasetSelection})`,
          message: `Organization Type: ${formData.orgType}\nDataset Requested: ${formData.datasetSelection}\nPurpose: ${formData.purpose}\nAgreed to Data Ethics: Yes`,
          submittedTo: "info@prakruty.com"
        })
      });

      if (!res.ok) throw new Error("Request failed");
      setStatus("success");
      setFormData({
        name: "",
        email: "",
        organization: "",
        orgType: "research",
        purpose: "",
        datasetSelection: "foliar-pathology",
        agreedToTerms: false
      });
    } catch {
      setStatus("error");
      setErrorMessage(
        language === "hi"
          ? "अनुरोध भेजने में त्रुटि हुई। कृपया सीधे info@prakruty.com पर लिखें।"
          : "Could not submit request. Please email info@prakruty.com directly."
      );
    }
  };

  const currentDataset = sampleChartData[sampleCrop];

  return (
    <div className="flex flex-col gap-24 sm:gap-32 py-12 pb-28 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full text-left">
      {/* 1. Header & Data-Driven Positioning */}
      <div className="max-w-3xl">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--bg-surface-subdued)] border border-[var(--border-subdued)] text-xs font-bold text-[var(--brand-leaf)] mb-4">
          <Database className="w-3.5 h-3.5" />
          <span>{language === "hi" ? "क्षेत्रीय कृषि डेटाबेस" : "Regional Agronomic Intelligence"}</span>
        </div>
        <h1 className="text-4xl sm:text-5xl font-display font-bold text-[var(--text-primary)]">
          {language === "hi" ? "हमारा कृषि डेटा ढांचा" : "Agricultural Data & Field Intelligence"}
        </h1>
        <p className="mt-4 text-base sm:text-lg text-[var(--text-muted)] text-body-prose leading-relaxed">
          {language === "hi"
            ? "प्रकृती छत्तीसगढ़ के खेतों से वास्तविक मौसमी डेटा एकत्र और प्रमाणित करती है। जानें कि हम क्या एकत्र करते हैं, इसे कैसे मान्य करते हैं, और शोधकर्ता इसे कैसे एक्सेस कर सकते हैं।"
            : "Prakruty collects and analyses ground-truth agricultural observations from farms across Chhattisgarh. Explore what we collect, how it is scientifically validated, and how research partners can request verified dataset access."}
        </p>
      </div>

      {/* Dated Numbers Strip Component */}
      <DatedNumbersStrip />

      {/* 2. WHAT WE COLLECT & WHAT WE NEVER COLLECT */}
      <section className="pt-8 border-t border-[var(--border-subdued)]">
        <div className="mb-10">
          <span className="text-xs font-mono font-bold text-[var(--brand-leaf)] uppercase tracking-wider block mb-1">
            SECTION 01 // TAXONOMY
          </span>
          <h2 className="text-2xl sm:text-4xl font-display font-bold text-[var(--text-primary)]">
            {language === "hi" ? "हम क्या एकत्र करते हैं" : "What We Collect"}
          </h2>
          <p className="mt-2 text-sm sm:text-base text-[var(--text-muted)] text-body-prose">
            {language === "hi"
              ? "डेटा संग्रह केवल स्पष्ट सहमति से होता है और व्यक्तिगत पहचान से पूरी तरह मुक्त रहता है।"
              : "Strictly limited to foliar pathology, microclimate telemetry, and regional disease vectors. Zero predatory surveillance."}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
          {/* Card 1: What We Collect */}
          <div className="p-8 rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subdued)] shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-[var(--brand-leaf)] font-bold mb-4">
                <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                <h3 className="text-lg font-bold text-[var(--text-primary)]">
                  {language === "hi" ? "प्रमाणित डेटा पैरामीटर्स (सहमति पर आधारित)" : "Included in Regional Dataset"}
                </h3>
              </div>
              <ul className="space-y-3.5 text-xs sm:text-sm text-[var(--text-primary)]">
                <li className="flex items-start gap-2.5">
                  <span className="text-[var(--brand-leaf)] font-bold">✓</span>
                  <div>
                    <strong>Foliar Pathology Imagery:</strong> Macro photographs of leaf lesions, blights, rusts, and nutrient chlorosis annotated by agronomists.
                  </div>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-[var(--brand-leaf)] font-bold">✓</span>
                  <div>
                    <strong>District-Level Geo-Clusters:</strong> Generalized district-level tagging (e.g. Raipur, Durg, Bastar) to monitor regional epidemic spread.
                  </div>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-[var(--brand-leaf)] font-bold">✓</span>
                  <div>
                    <strong>Microclimate Telemetry:</strong> Water electrical conductivity (EC), pH, dissolved oxygen, ambient air temperature, and relative humidity from our R&D vertical setups.
                  </div>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-[var(--brand-leaf)] font-bold">✓</span>
                  <div>
                    <strong>Phenological Crop Timestamps:</strong> Crop life-cycle stage (vegetative, flowering, fruiting) correlated with seasonal weather shifts.
                  </div>
                </li>
              </ul>
            </div>
            <div className="mt-6 pt-4 border-t border-[var(--border-subdued)] text-xs text-[var(--brand-leaf)] font-mono">
              Enriched with farmer consent only
            </div>
          </div>

          {/* Card 2: What We Explicitly NEVER Collect */}
          <div className="p-8 rounded-3xl bg-[var(--bg-surface-subdued)] border border-[var(--border-subdued)] shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-rose-700 dark:text-rose-400 font-bold mb-4">
                <Lock className="w-5 h-5 text-rose-600 dark:text-rose-400" />
                <h3 className="text-lg font-bold text-[var(--text-primary)]">
                  {language === "hi" ? "हम क्या कभी एकत्र नहीं करते (शून्य समझौता)" : "What We Explicitly NEVER Collect"}
                </h3>
              </div>
              <ul className="space-y-3.5 text-xs sm:text-sm text-[var(--text-muted)]">
                <li className="flex items-start gap-2.5">
                  <span className="text-rose-600 font-bold font-mono">✕</span>
                  <div>
                    <strong className="text-[var(--text-primary)]">Exact GPS Land Coordinates:</strong> We never record pin-point plot boundaries or cadastral map numbers.
                  </div>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-rose-600 font-bold font-mono">✕</span>
                  <div>
                    <strong className="text-[var(--text-primary)]">Financial & Yield Commercials:</strong> No farm revenue, loan status, land ownership records, or transaction histories.
                  </div>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-rose-600 font-bold font-mono">✕</span>
                  <div>
                    <strong className="text-[var(--text-primary)]">Facial or Biometric Data:</strong> Camera models are hard-coded to ignore human faces and strictly crop leaf tissue.
                  </div>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-rose-600 font-bold font-mono">✕</span>
                  <div>
                    <strong className="text-[var(--text-primary)]">Third-Party Commercial Tracking:</strong> Zero advertising SDKs, tracking pixels, or data-broker syndication.
                  </div>
                </li>
              </ul>
            </div>
            <div className="mt-6 pt-4 border-t border-[var(--border-subdued)] text-xs text-emerald-700 dark:text-emerald-400 font-mono">
              Strictly enforced in offline edge sandbox
            </div>
          </div>
        </div>
      </section>

      {/* 3. HOW THE DATA IS VALIDATED (Scientific 3-Tier Protocol) */}
      <section className="pt-8 border-t border-[var(--border-subdued)]">
        <div className="mb-10">
          <span className="text-xs font-mono font-bold text-[var(--brand-leaf)] uppercase tracking-wider block mb-1">
            SECTION 02 // RIGOUR
          </span>
          <h2 className="text-2xl sm:text-4xl font-display font-bold text-[var(--text-primary)]">
            {language === "hi" ? "डेटा को कैसे प्रमाणित किया जाता है" : "How Data is Scientifically Validated"}
          </h2>
          <p className="mt-2 text-sm sm:text-base text-[var(--text-muted)] text-body-prose">
            {language === "hi"
              ? "तीन स्तरीय सत्यापन प्रक्रिया यह सुनिश्चित करती है कि केवल सटीक और जैविक रूप से सत्यापित जानकारी ही डेटाबेस में शामिल हो।"
              : "Raw inputs go through our strict three-tier verification pipeline before entering the Chhattisgarh Crop-Health Dataset."}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Tier 1 */}
          <div className="p-6 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subdued)] flex flex-col justify-between shadow-xs">
            <div>
              <span className="text-xs font-mono font-bold text-[var(--brand-leaf)] bg-[var(--bg-surface-subdued)] px-2.5 py-1 rounded-md border border-[var(--border-subdued)]">
                TIER 01
              </span>
              <h3 className="text-lg font-bold text-[var(--text-primary)] mt-3 mb-2">
                Edge Vision Confidence Gating
              </h3>
              <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
                Images pass through edge quality checks: blur rejection, natural daylight calibration, and minimum 90% confidence threshold before being flagged for regional inclusion.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-[var(--border-subdued)] text-[11px] font-mono text-[var(--brand-leaf)]">
              Algorithmic filtering at capture
            </div>
          </div>

          {/* Tier 2 */}
          <div className="p-6 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subdued)] flex flex-col justify-between shadow-xs">
            <div>
              <span className="text-xs font-mono font-bold text-[var(--brand-leaf)] bg-[var(--bg-surface-subdued)] px-2.5 py-1 rounded-md border border-[var(--border-subdued)]">
                TIER 02
              </span>
              <h3 className="text-lg font-bold text-[var(--text-primary)] mt-3 mb-2">
                Agronomist Review & Sampling
              </h3>
              <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
                Certified plant pathologists inspect sampled batches. Complex or rare pathogen mutations are manually confirmed using ICAR foliar diagnostic benchmarks.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-[var(--border-subdued)] text-[11px] font-mono text-[var(--brand-leaf)]">
              Botanical pathology audit
            </div>
          </div>

          {/* Tier 3 */}
          <div className="p-6 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subdued)] flex flex-col justify-between shadow-xs">
            <div>
              <span className="text-xs font-mono font-bold text-[var(--brand-leaf)] bg-[var(--bg-surface-subdued)] px-2.5 py-1 rounded-md border border-[var(--border-subdued)]">
                TIER 03
              </span>
              <h3 className="text-lg font-bold text-[var(--text-primary)] mt-3 mb-2">
                Cooperative Ground Truth Checks
              </h3>
              <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
                Field extension staff corroborate reported outbreaks with on-site tissue and soil checks across farm clusters in Durg, Dhamtari, and Rajnandgaon.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-[var(--border-subdued)] text-[11px] font-mono text-[var(--brand-leaf)]">
              Physical field corroboration
            </div>
          </div>
        </div>
      </section>

      {/* 4. SAMPLE CHART (PROMINENTLY LABELLED "SAMPLE DATA" AS REQUIRED) */}
      <section className="pt-8 border-t border-[var(--border-subdued)]">
        <div className="mb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/25 text-xs font-bold text-amber-800 dark:text-amber-300 mb-2">
              <BarChart3 className="w-3.5 h-3.5" />
              {/* PROMINENT LABEL: "SAMPLE DATA" */}
              <span className="font-mono tracking-wider">SAMPLE DATA — ILLUSTRATIVE PURPOSES ONLY</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-display font-bold text-[var(--text-primary)]">
              {language === "hi" ? "मौसमी रोग आवृत्ति विश्लेषण" : "Seasonal Disease Incidence Across Chhattisgarh"}
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[var(--text-muted)] text-body-prose">
              Monthly incidence spikes correlated with monsoon relative humidity shifts.
            </p>
          </div>

          {/* Crop Selector Tabs for Sample Chart */}
          <div className="flex items-center gap-1.5 p-1 rounded-xl bg-[var(--bg-surface-subdued)] border border-[var(--border-subdued)] self-start sm:self-auto">
            {(["tomato", "paddy", "chili"] as const).map((crop) => (
              <button
                key={crop}
                type="button"
                onClick={() => setSampleCrop(crop)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold capitalize transition-all cursor-pointer ${
                  sampleCrop === crop
                    ? "bg-[var(--brand-forest)] text-white shadow-xs"
                    : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                }`}
              >
                {crop}
              </button>
            ))}
          </div>
        </div>

        {/* Visual Chart Card */}
        <div className="p-6 sm:p-8 rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subdued)] shadow-sm">
          {/* Prominent Banner inside Chart */}
          <div className="mb-6 p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/20 text-center">
            <span className="text-xs font-mono font-bold text-amber-800 dark:text-amber-300 tracking-wider">
              [SAMPLE DATA] · Synthesized representation of foliar scans recorded in Chhattisgarh Plains
            </span>
          </div>

          {/* SVG Bar / Trend Chart */}
          <div className="w-full overflow-x-auto">
            <div className="min-w-[500px]">
              <div className="grid grid-cols-6 gap-3 sm:gap-6 items-end h-64 pb-8 pt-4 px-4 border-b border-[var(--border-subdued)]">
                {currentDataset.map((item, idx) => {
                  const heightPercent = item.incidence;
                  return (
                    <div key={idx} className="flex flex-col items-center gap-2 h-full justify-end group">
                      {/* Tooltip / detail on hover */}
                      <span className="text-[11px] font-mono font-bold text-[var(--brand-leaf)] opacity-90">
                        {item.incidence}%
                      </span>
                      <div className="w-full max-w-[48px] bg-[var(--bg-surface-subdued)] rounded-t-xl overflow-hidden h-full flex items-end">
                        <div
                          style={{ height: `${heightPercent}%` }}
                          className="w-full bg-[var(--brand-forest)] group-hover:bg-[var(--brand-leaf)] transition-all duration-300 rounded-t-lg relative"
                        >
                          <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity" />
                        </div>
                      </div>
                      <span className="text-xs font-bold text-[var(--text-primary)]">{item.month}</span>
                      <span className="text-[10px] font-mono text-[var(--text-muted)] truncate max-w-[80px] text-center">
                        {item.disease}
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* Chart Legend & Context */}
              <div className="pt-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[var(--text-muted)]">
                <div className="flex items-center gap-4">
                  <span className="flex items-center gap-1.5">
                    <span className="w-3 h-3 rounded bg-[var(--brand-forest)]" />
                    <span>Reported Disease Frequency (%)</span>
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-amber-500" />
                    <span>Monsoon Humidity Spike (Jul-Sep)</span>
                  </span>
                </div>
                <span className="font-mono text-[11px]">
                  Sample reference: 1,400 monthly scans aggregated across Durg & Raipur
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. DATA ACCESS OPTIONS & GOVERNANCE */}
      <section className="pt-8 border-t border-[var(--border-subdued)]">
        <div className="mb-10">
          <span className="text-xs font-mono font-bold text-[var(--brand-leaf)] uppercase tracking-wider block mb-1">
            SECTION 03 // PARTNERSHIPS
          </span>
          <h2 className="text-2xl sm:text-4xl font-display font-bold text-[var(--text-primary)]">
            {language === "hi" ? "डेटा एक्सेस विकल्प" : "Data Access Options"}
          </h2>
          <p className="mt-2 text-sm sm:text-base text-[var(--text-muted)] text-body-prose">
            How qualified agricultural bodies and research groups can access vetted data under responsible terms.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Option 1: Academic & University Research */}
          <div className="p-6 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subdued)] flex flex-col justify-between shadow-xs">
            <div>
              <span className="text-xs font-mono font-bold text-[var(--brand-forest)] bg-[var(--bg-surface-subdued)] px-2.5 py-1 rounded-md border border-[var(--border-subdued)]">
                RESEARCH LICENSE
              </span>
              <h3 className="text-lg font-bold text-[var(--text-primary)] mt-3 mb-2">
                Universities & ICAR Bodies
              </h3>
              <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed mb-4">
                Complimentary access to certified foliar disease datasets and offline model benchmarks for peer-reviewed botanical pathology publications.
              </p>
              <ul className="text-xs space-y-1.5 text-[var(--text-primary)]">
                <li>• Anonymized image weights & pathology tags</li>
                <li>• Multi-year seasonal occurrence logs</li>
                <li>• Non-commercial academic license</li>
              </ul>
            </div>
            <div className="mt-6 pt-3 border-t border-[var(--border-subdued)] text-xs font-semibold text-[var(--brand-leaf)]">
              Free for non-commercial researchers
            </div>
          </div>

          {/* Option 2: Farmer Producer Organizations */}
          <div className="p-6 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subdued)] flex flex-col justify-between shadow-xs">
            <div>
              <span className="text-xs font-mono font-bold text-[var(--brand-leaf)] bg-[var(--bg-surface-subdued)] px-2.5 py-1 rounded-md border border-[var(--border-subdued)]">
                FPO / CO-OP DASHBOARD
              </span>
              <h3 className="text-lg font-bold text-[var(--text-primary)] mt-3 mb-2">
                Grower Cooperatives & FPOs
              </h3>
              <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed mb-4">
                Localized district dashboard alerting village cooperative leaders to early fungal spore spread in their specific tehsils before widespread loss occurs.
              </p>
              <ul className="text-xs space-y-1.5 text-[var(--text-primary)]">
                <li>• Tehsil & block-level pest heat maps</li>
                <li>• Recommended bio-treatment guidelines in Hindi</li>
                <li>• Dedicated agronomist desk support</li>
              </ul>
            </div>
            <div className="mt-6 pt-3 border-t border-[var(--border-subdued)] text-xs font-semibold text-[var(--brand-leaf)]">
              Free for Chhattisgarh registered FPOs
            </div>
          </div>

          {/* Option 3: Hardware Integrators & Ag-Tech */}
          <div className="p-6 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subdued)] flex flex-col justify-between shadow-xs">
            <div>
              <span className="text-xs font-mono font-bold text-[var(--brand-soil)] bg-[var(--bg-surface-subdued)] px-2.5 py-1 rounded-md border border-[var(--border-subdued)]">
                API PILOT
              </span>
              <h3 className="text-lg font-bold text-[var(--text-primary)] mt-3 mb-2">
                Ag-Tech Partners & Integrators
              </h3>
              <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed mb-4">
                Structured REST and local edge SDK integrations for greenhouse manufacturers, drone spraying pilots, and climate-control software providers.
              </p>
              <ul className="text-xs space-y-1.5 text-[var(--text-primary)]">
                <li>• Low-latency offline edge inference binaries</li>
                <li>• Closed-loop nutrient telemetry schemas</li>
                <li>• Co-development pilot agreement</li>
              </ul>
            </div>
            <div className="mt-6 pt-3 border-t border-[var(--border-subdued)] text-xs font-semibold text-[var(--brand-leaf)]">
              Pilot partnership terms apply
            </div>
          </div>
        </div>
      </section>

      {/* 6. DATA REQUEST FORM (Fully Interactive) */}
      <section id="request-form" className="pt-8 border-t border-[var(--border-subdued)]">
        <div className="max-w-3xl mb-8">
          <span className="text-xs font-mono font-bold text-[var(--brand-leaf)] uppercase tracking-wider block mb-1">
            SECTION 04 // FORMAL INQUIRY
          </span>
          <h2 className="text-2xl sm:text-4xl font-display font-bold text-[var(--text-primary)]">
            {language === "hi" ? "डेटा एक्सेस अनुरोध फॉर्म" : "Request Dataset Access or Pilot Collaboration"}
          </h2>
          <p className="mt-2 text-sm sm:text-base text-[var(--text-muted)] text-body-prose">
            Submit your research goals or operational requirements. Requests are reviewed by our agronomy and data governance desk within 2 business days.
          </p>
        </div>

        <div className="max-w-2xl bg-[var(--bg-surface)] border border-[var(--border-subdued)] rounded-3xl p-6 sm:p-8 shadow-sm">
          {status === "success" ? (
            <div className="p-6 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-left">
              <div className="flex items-center gap-3 mb-2">
                <CheckCircle2 className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
                <h3 className="font-bold text-lg text-emerald-900 dark:text-emerald-100">
                  {language === "hi" ? "डेटा अनुरोध प्राप्त हुआ!" : "Data Access Request Dispatched"}
                </h3>
              </div>
              <p className="text-sm text-emerald-800 dark:text-emerald-300 leading-relaxed">
                Thank you. Your inquiry has been routed to our data governance desk at <code className="font-mono font-bold">info@prakruty.com</code>. We will verify your organization and share dataset terms within 48 business hours.
              </p>
              <button
                type="button"
                onClick={() => setStatus("idle")}
                className="mt-4 text-xs font-bold text-emerald-800 dark:text-emerald-300 underline cursor-pointer"
              >
                Submit another request
              </button>
            </div>
          ) : (
            <form onSubmit={handleFormSubmit} className="space-y-4 text-left">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="data_name" className="block text-xs font-semibold text-[var(--text-primary)] uppercase tracking-wider mb-1.5">
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    id="data_name"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Prof. Rajiv Verma"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[var(--border-subdued)] bg-[var(--bg-page)] text-[var(--text-primary)] text-sm focus:outline-none focus:ring-2 focus:ring-[var(--brand-sprout)]"
                  />
                </div>
                <div>
                  <label htmlFor="data_email" className="block text-xs font-semibold text-[var(--text-primary)] uppercase tracking-wider mb-1.5">
                    Official Email <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    id="data_email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="r.verma@icar.res.in"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[var(--border-subdued)] bg-[var(--bg-page)] text-[var(--text-primary)] text-sm focus:outline-none focus:ring-2 focus:ring-[var(--brand-sprout)]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="data_org" className="block text-xs font-semibold text-[var(--text-primary)] uppercase tracking-wider mb-1.5">
                    Organization / Institution <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    id="data_org"
                    required
                    value={formData.organization}
                    onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
                    placeholder="Indira Gandhi Krishi Vishwavidyalaya, Raipur"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[var(--border-subdued)] bg-[var(--bg-page)] text-[var(--text-primary)] text-sm focus:outline-none focus:ring-2 focus:ring-[var(--brand-sprout)]"
                  />
                </div>
                <div>
                  <label htmlFor="data_org_type" className="block text-xs font-semibold text-[var(--text-primary)] uppercase tracking-wider mb-1.5">
                    Sector Type
                  </label>
                  <select
                    id="data_org_type"
                    value={formData.orgType}
                    onChange={(e) => setFormData({ ...formData, orgType: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[var(--border-subdued)] bg-[var(--bg-page)] text-[var(--text-primary)] text-sm focus:outline-none focus:ring-2 focus:ring-[var(--brand-sprout)]"
                  >
                    <option value="research">University / Agricultural Research</option>
                    <option value="fpo">Farmer Producer Organization / Cooperative</option>
                    <option value="agtech">Ag-Tech / Hardware Manufacturer</option>
                    <option value="ngo">NGO / Rural Extension Agency</option>
                    <option value="other">Other Institutional Entity</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="data_selection" className="block text-xs font-semibold text-[var(--text-primary)] uppercase tracking-wider mb-1.5">
                  Dataset of Primary Interest
                </label>
                <select
                  id="data_selection"
                  value={formData.datasetSelection}
                  onChange={(e) => setFormData({ ...formData, datasetSelection: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[var(--border-subdued)] bg-[var(--bg-page)] text-[var(--text-primary)] text-sm focus:outline-none focus:ring-2 focus:ring-[var(--brand-sprout)]"
                >
                  <option value="foliar-pathology">Annotated Foliar Pathology Dataset (40+ Diseases)</option>
                  <option value="chhattisgarh-regional">Chhattisgarh District Epidemiological Logs</option>
                  <option value="hydroponic-telemetry">Vertical Rack Microclimate & Water Telemetry</option>
                  <option value="edge-model-evaluation">Offline 14MB Quantized Vision Model Weights</option>
                </select>
              </div>

              <div>
                <label htmlFor="data_purpose" className="block text-xs font-semibold text-[var(--text-primary)] uppercase tracking-wider mb-1.5">
                  Intended Research Purpose <span className="text-red-500">*</span>
                </label>
                <textarea
                  id="data_purpose"
                  required
                  rows={3}
                  value={formData.purpose}
                  onChange={(e) => setFormData({ ...formData, purpose: e.target.value })}
                  placeholder="Summarize your academic inquiry, field study, or technical pilot and how findings will be shared..."
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[var(--border-subdued)] bg-[var(--bg-page)] text-[var(--text-primary)] text-sm focus:outline-none focus:ring-2 focus:ring-[var(--brand-sprout)]"
                />
              </div>

              <div className="flex items-start gap-2.5 pt-1">
                <input
                  type="checkbox"
                  id="data_terms"
                  checked={formData.agreedToTerms}
                  onChange={(e) => setFormData({ ...formData, agreedToTerms: e.target.checked })}
                  className="mt-1 w-4 h-4 rounded border-[var(--border-subdued)] text-[var(--brand-leaf)] focus:ring-[var(--brand-sprout)]"
                />
                <label htmlFor="data_terms" className="text-xs text-[var(--text-muted)] leading-relaxed">
                  I agree that this data will be utilized solely under Prakruty&apos;s responsible non-extractive terms and will never be shared with predatory commercial data brokers.
                </label>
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
                    <span>Processing Request...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Submit Data Request</span>
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
