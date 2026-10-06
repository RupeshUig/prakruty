"use client";

import React, { useState, useId } from "react";
import Link from "next/link";
import { useLanguage } from "./LanguageContext";
import { ESTIMATOR_CONFIG, CropCoefficient } from "@/data/estimator";
import {
  Calculator,
  Droplets,
  Zap,
  Maximize2,
  Sprout,
  AlertTriangle,
  ArrowRight,
  Info,
  Calendar,
  Layers
} from "lucide-react";

export const InteractiveResourceEstimator: React.FC = () => {
  const { language } = useLanguage();
  const rackSliderId = useId();

  // Inputs: Number of racks and Crop type
  const [rackCount, setRackCount] = useState<number>(ESTIMATOR_CONFIG.defaultRackCount);
  const [selectedCropId, setSelectedCropId] = useState<string>(ESTIMATOR_CONFIG.crops[0].id);

  const selectedCrop =
    ESTIMATOR_CONFIG.crops.find((c) => c.id === selectedCropId) || ESTIMATOR_CONFIG.crops[0];

  // Calculated Resource Values using placeholder coefficients from config
  const totalWaterMonthly = rackCount * selectedCrop.sampleWaterPerRackPerMonthLiters;
  const totalPowerMonthly = rackCount * selectedCrop.samplePowerPerRackKWhPerMonth;
  const totalFloorSpaceSqM = (rackCount * selectedCrop.sampleFloorSpacePerRackSqM).toFixed(1);
  const totalYieldMonthlyKg = rackCount * selectedCrop.sampleYieldPerRackKgPerMonth;

  // Annual freshwater conservation estimate compared to 900L/month flood baseline
  const estimatedAnnualWaterSavings = (rackCount * (900 - selectedCrop.sampleWaterPerRackPerMonthLiters) * 12).toLocaleString();

  // URL pre-fill parameter for Contact Form
  const pilotContactUrl = `/contact?intent=vertical-farming-pilot&racks=${rackCount}&crop=${encodeURIComponent(
    selectedCrop.name
  )}&estWater=${totalWaterMonthly}&estPower=${totalPowerMonthly}&estYield=${totalYieldMonthlyKg}`;

  const { enabledOutputs } = ESTIMATOR_CONFIG;

  return (
    <div className="w-full rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subdued)] p-6 sm:p-10 shadow-sm text-left">
      {/* Section Header */}
      <div className="max-w-3xl mb-8">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--bg-surface-subdued)] border border-[var(--border-subdued)] text-xs font-bold text-[var(--brand-leaf)] mb-2">
          <Calculator className="w-3.5 h-3.5" />
          <span>{language === "hi" ? "नियोजन कैलकुलेटर" : "Hardware Planning Calculator"}</span>
        </div>
        <h3
          style={{ fontFamily: "'Bricolage Grotesque', Figtree, sans-serif" }}
          className="text-2xl sm:text-4xl font-display font-bold text-[var(--text-primary)]"
        >
          {language === "hi" ? "इंटरएक्टिव संसाधन अनुमानक" : "Interactive Resource Estimator"}
        </h3>
        <p className="mt-2 text-sm sm:text-base text-[var(--text-muted)] text-body-prose">
          {language === "hi"
            ? "अपने स्थान के अनुसार रैक की संख्या और फसल चुनकर पानी, बिजली, फर्श क्षेत्र और अपेक्षित उपज का अनुमान लगाएं।"
            : "Model expected monthly inputs and harvests based on rack units and target crop varieties."}
        </p>

        {/* Visible "Sample values, not final" notice as required by client */}
        <div className="mt-4 p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/25 flex items-start gap-2.5 text-xs text-amber-900 dark:text-amber-200">
          <AlertTriangle className="w-4 h-4 shrink-0 text-amber-600 dark:text-amber-400 mt-0.5" />
          <div>
            <strong className="font-semibold block">
              {language === "hi" ? "सूचना:" : "Notice:"}{" "}
              {language === "hi" ? ESTIMATOR_CONFIG.statusNotice.hi : ESTIMATOR_CONFIG.statusNotice.en}
            </strong>
            <span className="text-[11px] opacity-90 block mt-0.5 font-mono">
              Coefficients are clearly marked placeholders [XX] pending client-verified field trial telemetry.
            </span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Controls Column (Inputs: Defaults = 4 racks, Leafy greens) */}
        <div className="lg:col-span-5 space-y-6">
          {/* Input 1: Slider for Number of Racks */}
          <div className="p-5 rounded-2xl bg-[var(--bg-surface-subdued)] border border-[var(--border-subdued)]">
            <div className="flex justify-between items-center mb-2.5">
              <label htmlFor={rackSliderId} className="text-sm font-bold text-[var(--text-primary)]">
                {language === "hi" ? "मॉड्यूलर रैक की संख्या:" : "Number of Modular Racks:"}
              </label>
              <span className="text-2xl font-mono font-bold text-[var(--brand-forest)]">
                {rackCount} {rackCount === 1 ? (language === "hi" ? "रैक" : "Rack") : (language === "hi" ? "रैक" : "Racks")}
              </span>
            </div>
            <input
              id={rackSliderId}
              type="range"
              min={ESTIMATOR_CONFIG.minRacks}
              max={ESTIMATOR_CONFIG.maxRacks}
              value={rackCount}
              onChange={(e) => setRackCount(parseInt(e.target.value, 10))}
              className="w-full h-2.5 bg-stone-200 dark:bg-stone-700 rounded-lg appearance-none cursor-pointer accent-[var(--brand-leaf)]"
            />
            <div className="flex justify-between text-[11px] text-[var(--text-muted)] font-mono mt-2">
              <span>1 {language === "hi" ? "रैक (छत)" : "Rack (Terrace)"}</span>
              <span>8 {language === "hi" ? "रैक (पॉलीहाउस)" : "Racks (Polyhouse)"}</span>
              <span>24+ {language === "hi" ? "रैक (गोदाम)" : "Racks (Facility)"}</span>
            </div>
          </div>

          {/* Input 2: Crop Type Selection */}
          <div>
            <label className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)] block mb-2.5">
              {language === "hi" ? "फसल का प्रकार चुनें:" : "Select Crop Variety:"}
            </label>
            <div className="space-y-2">
              {ESTIMATOR_CONFIG.crops.map((crop) => {
                const isSelected = selectedCropId === crop.id;
                return (
                  <button
                    key={crop.id}
                    type="button"
                    onClick={() => setSelectedCropId(crop.id)}
                    className={`w-full p-3 rounded-xl text-xs font-semibold transition-all text-left flex items-center justify-between cursor-pointer border ${
                      isSelected
                        ? "bg-[var(--brand-forest)] text-white border-[var(--brand-forest)] shadow-xs"
                        : "bg-[var(--bg-surface-subdued)] text-[var(--text-muted)] border-[var(--border-subdued)] hover:text-[var(--text-primary)]"
                    }`}
                  >
                    <span>{language === "hi" ? crop.hindiName : crop.name}</span>
                    <span className="font-mono text-[11px] opacity-80">
                      ~{crop.sampleYieldPerRackKgPerMonth} kg/rack [XX]
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Coefficient Source & Date Traceability Note */}
          <div className="p-3.5 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subdued)] text-xs text-[var(--text-muted)] space-y-1">
            <div className="flex items-center gap-1.5 font-semibold text-[var(--text-primary)]">
              <Calendar className="w-3.5 h-3.5 text-[var(--brand-leaf)]" />
              <span>
                {language === "hi" ? "गुणांक संदर्भ स्थिति:" : "Coefficients As Of:"}{" "}
                <span className="font-mono">{selectedCrop.waterAsOfDate}</span>
              </span>
            </div>
            <p className="text-[11px]">
              {language === "hi"
                ? "स्रोत नोट: [XX] " + selectedCrop.waterSourceNote
                : "Source note: " + selectedCrop.waterSourceNote}
            </p>
          </div>
        </div>

        {/* Dynamic Computed Outputs Column (Individually toggled via config) */}
        <div className="lg:col-span-7 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Output 1: Water Requirement & Savings */}
            {enabledOutputs.water && (
              <div className="p-5 rounded-2xl bg-emerald-500/10 border border-emerald-500/25 flex flex-col justify-between">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-mono font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-300">
                    {language === "hi" ? "मासिक पानी उपयोग" : "Monthly Recycled Water"}
                  </span>
                  <Droplets className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                </div>
                <div>
                  <p className="text-3xl sm:text-4xl font-mono font-bold text-emerald-950 dark:text-emerald-100">
                    {totalWaterMonthly.toLocaleString()}{" "}
                    <span className="text-sm font-normal text-emerald-800 dark:text-emerald-300">L/month</span>
                  </p>
                  <p className="text-xs text-emerald-800 dark:text-emerald-300 mt-1 font-medium">
                    {ESTIMATOR_CONFIG.waterSavingPercentageSingleFigure} water saved vs {totalWaterMonthly * 20}L open-field flood
                  </p>
                  <span className="text-[10px] font-mono text-emerald-700/80 dark:text-emerald-400/70 block mt-1">
                    Placeholder coefficient: [{selectedCrop.sampleWaterPerRackPerMonthLiters} {selectedCrop.waterUnit}]
                  </span>
                </div>
              </div>
            )}

            {/* Output 2: Expected Yield */}
            {enabledOutputs.expectedYield && (
              <div className="p-5 rounded-2xl bg-[var(--bg-surface-subdued)] border border-[var(--border-subdued)] flex flex-col justify-between">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-mono font-bold uppercase tracking-wider text-[var(--brand-forest)]">
                    {language === "hi" ? "अपेक्षित मासिक उपज" : "Expected Monthly Harvest"}
                  </span>
                  <Sprout className="w-5 h-5 text-[var(--brand-leaf)]" />
                </div>
                <div>
                  <p className="text-3xl sm:text-4xl font-mono font-bold text-[var(--text-primary)]">
                    {totalYieldMonthlyKg}{" "}
                    <span className="text-sm font-normal text-[var(--text-muted)]">kg/month</span>
                  </p>
                  <p className="text-xs text-[var(--text-muted)] mt-1">
                    Pesticide-free foliar harvest every 28-day cycle
                  </p>
                  <span className="text-[10px] font-mono text-[var(--text-muted)] block mt-1">
                    Placeholder coefficient: [{selectedCrop.sampleYieldPerRackKgPerMonth} {selectedCrop.yieldUnit}]
                  </span>
                </div>
              </div>
            )}

            {/* Output 3: Floor Space Requirement */}
            {enabledOutputs.floorSpace && (
              <div className="p-5 rounded-2xl bg-[var(--bg-surface-subdued)] border border-[var(--border-subdued)] flex flex-col justify-between">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-mono font-bold uppercase tracking-wider text-[var(--brand-soil)]">
                    {language === "hi" ? "फर्श क्षेत्र की आवश्यकता" : "Floor Space Needed"}
                  </span>
                  <Maximize2 className="w-5 h-5 text-amber-600" />
                </div>
                <div>
                  <p className="text-3xl sm:text-4xl font-mono font-bold text-[var(--text-primary)]">
                    {totalFloorSpaceSqM}{" "}
                    <span className="text-sm font-normal text-[var(--text-muted)]">m² (~{Math.round(Number(totalFloorSpaceSqM) * 10.76)} sq ft)</span>
                  </p>
                  <p className="text-xs text-[var(--text-muted)] mt-1">
                    Standard 1.2m × 0.6m rack footprint
                  </p>
                  <span className="text-[10px] font-mono text-[var(--text-muted)] block mt-1">
                    Placeholder coefficient: [{selectedCrop.sampleFloorSpacePerRackSqM} {selectedCrop.floorSpaceUnit}]
                  </span>
                </div>
              </div>
            )}

            {/* Output 4: Power Consumption */}
            {enabledOutputs.power && (
              <div className="p-5 rounded-2xl bg-[var(--bg-surface-subdued)] border border-[var(--border-subdued)] flex flex-col justify-between">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-mono font-bold uppercase tracking-wider text-[var(--text-muted)]">
                    {language === "hi" ? "बिजली खपत (अनुमानित)" : "Estimated Energy Draw"}
                  </span>
                  <Zap className="w-5 h-5 text-amber-500" />
                </div>
                <div>
                  <p className="text-3xl sm:text-4xl font-mono font-bold text-[var(--text-primary)]">
                    {totalPowerMonthly}{" "}
                    <span className="text-sm font-normal text-[var(--text-muted)]">kWh/month</span>
                  </p>
                  <p className="text-xs text-[var(--text-muted)] mt-1">
                    For LED photoperiod and micro-pump duty cycle
                  </p>
                  <span className="text-[10px] font-mono text-[var(--text-muted)] block mt-1">
                    Placeholder coefficient: [{selectedCrop.samplePowerPerRackKWhPerMonth} {selectedCrop.powerUnit}]
                  </span>
                </div>
              </div>
            )}
          </div>

          {/* Disclaimer Note: "Planning estimate only. Actual results depend on crop, climate and setup." */}
          <div className="p-4 rounded-xl bg-[var(--bg-surface-subdued)] border border-[var(--border-subdued)] flex items-start gap-2.5 text-xs text-[var(--text-muted)]">
            <Info className="w-4 h-4 text-[var(--brand-leaf)] shrink-0 mt-0.5" />
            <p className="leading-relaxed">
              <strong>{language === "hi" ? "महत्वपूर्ण नोट:" : "Planning Note:"}</strong>{" "}
              {language === "hi" ? ESTIMATOR_CONFIG.disclaimerNote.hi : ESTIMATOR_CONFIG.disclaimerNote.en}
            </p>
          </div>

          {/* Call to Action: "Express interest in the pilot" with pre-filled estimate */}
          <div className="pt-3">
            <Link
              href={pilotContactUrl}
              className="btn-custom w-full sm:w-auto"
            >
              <span>{language === "hi" ? "पायलट में रुचि व्यक्त करें (अनुमान संलग्न)" : "Express interest in the pilot"}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
