"use client";

import React, { useState, useEffect, useRef } from "react";
import gsap from "gsap";
import { Droplets, Sprout, ShieldAlert, Award, Calculator, ArrowRight } from "lucide-react";
import Link from "next/link";

export const FarmSavingsCalculator: React.FC = () => {
  const [rackCount, setRackCount] = useState<number>(4);
  const [cropType, setCropType] = useState<"leafyGreens" | "herbs" | "strawberries">("leafyGreens");

  const numbersRef = useRef<HTMLDivElement>(null);

  // Calculations:
  // Baseline open field water for equivalent yield = 900 Liters / month per rack equivalent
  // Prakruty recirculating rack water = 45 Liters / month per rack (95% water savings)
  // Water saved per rack per year = (900 - 45) * 12 = 10,260 Liters/year
  const waterSavedLitersPerYear = Math.round(rackCount * 10260);

  // Yield kg per month per rack:
  const yieldMultiplier = cropType === "leafyGreens" ? 18 : cropType === "herbs" ? 12 : 8;
  const monthlyYieldKg = Math.round(rackCount * yieldMultiplier);

  // Open field land saved (sq ft): 1 vertical rack of 4 tiers produces equivalent of 85 sq ft of open field in 8 sq ft!
  const landSavedSqFt = Math.round(rackCount * 77);

  // Chemical pesticide avoided per year (kg): ~0.85 kg per rack equivalent
  const chemicalsAvoidedKg = (rackCount * 0.85).toFixed(1);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (numbersRef.current) {
      gsap.fromTo(
        numbersRef.current.querySelectorAll(".calc-stat"),
        { scale: 0.95, opacity: 0.8 },
        { scale: 1, opacity: 1, duration: 0.35, stagger: 0.05, ease: "power2.out" }
      );
    }
  }, [rackCount, cropType]);

  return (
    <div className="w-full rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subdued)] p-6 sm:p-10 shadow-sm text-left">
      <div className="max-w-3xl mb-8">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--bg-surface-subdued)] border border-[var(--border-subdued)] text-xs font-bold text-[var(--brand-leaf)] mb-2">
          <Calculator className="w-3.5 h-3.5" />
          <span>Interactive Resource Estimator</span>
        </div>
        <h3
          style={{ fontFamily: "'Bricolage Grotesque', Figtree, sans-serif" }}
          className="text-2xl sm:text-4xl font-display font-bold text-[var(--text-primary)]"
        >
          Calculate Your Water & Yield Savings
        </h3>
        <p className="mt-2 text-sm sm:text-base text-[var(--text-muted)] text-body-prose">
          Estimate how much fresh water, land area, and chemical runoff your rooftop, terrace, or polyhouse can conserve by deploying modular hydroponic racks.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        {/* Controls Column */}
        <div className="lg:col-span-5 space-y-6">
          {/* Slider: Number of Racks */}
          <div className="p-5 rounded-2xl bg-[var(--bg-surface-subdued)] border border-[var(--border-subdued)]">
            <div className="flex justify-between items-center mb-3">
              <label htmlFor="rack-slider" className="text-sm font-bold text-[var(--text-primary)]">
                Number of Modular Racks:
              </label>
              <span className="text-xl font-mono font-bold text-[var(--brand-forest)]">
                {rackCount} {rackCount === 1 ? "Rack" : "Racks"}
              </span>
            </div>
            <input
              id="rack-slider"
              type="range"
              min="1"
              max="24"
              value={rackCount}
              onChange={(e) => setRackCount(parseInt(e.target.value, 10))}
              className="w-full h-2.5 bg-stone-200 dark:bg-stone-700 rounded-lg appearance-none cursor-pointer accent-[var(--brand-leaf)]"
            />
            <div className="flex justify-between text-[11px] text-[var(--text-muted)] font-mono mt-2">
              <span>1 Rack (Terrace)</span>
              <span>8 Racks (Polyhouse)</span>
              <span>24 Racks (Commercial)</span>
            </div>
          </div>

          {/* Crop Type Selector */}
          <div>
            <label className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)] block mb-2.5">
              Select Crop Variety:
            </label>
            <div className="grid grid-cols-3 gap-2.5">
              <button
                type="button"
                onClick={() => setCropType("leafyGreens")}
                className={`py-2 px-3 rounded-xl text-xs font-bold transition-all text-center cursor-pointer border ${
                  cropType === "leafyGreens"
                    ? "bg-[var(--brand-forest)] text-white border-[var(--brand-forest)] shadow-xs"
                    : "bg-[var(--bg-surface-subdued)] text-[var(--text-muted)] border-[var(--border-subdued)] hover:text-[var(--text-primary)]"
                }`}
              >
                Leafy Greens (Lettuce/Palak)
              </button>
              <button
                type="button"
                onClick={() => setCropType("herbs")}
                className={`py-2 px-3 rounded-xl text-xs font-bold transition-all text-center cursor-pointer border ${
                  cropType === "herbs"
                    ? "bg-[var(--brand-forest)] text-white border-[var(--brand-forest)] shadow-xs"
                    : "bg-[var(--bg-surface-subdued)] text-[var(--text-muted)] border-[var(--border-subdued)] hover:text-[var(--text-primary)]"
                }`}
              >
                Culinary Herbs (Basil/Mint)
              </button>
              <button
                type="button"
                onClick={() => setCropType("strawberries")}
                className={`py-2 px-3 rounded-xl text-xs font-bold transition-all text-center cursor-pointer border ${
                  cropType === "strawberries"
                    ? "bg-[var(--brand-forest)] text-white border-[var(--brand-forest)] shadow-xs"
                    : "bg-[var(--bg-surface-subdued)] text-[var(--text-muted)] border-[var(--border-subdued)] hover:text-[var(--text-primary)]"
                }`}
              >
                Berry / Fruiting (Strawberries)
              </button>
            </div>
          </div>

          <div className="text-xs text-[var(--text-muted)] bg-[var(--bg-surface)] p-3.5 rounded-xl border border-[var(--border-subdued)]">
            <span className="font-semibold text-[var(--text-primary)]">Hardware footprint:</span> Each rack occupies approximately 1.2m × 0.6m (8 sq ft) and accommodates up to 72 plant net-pots across 4 vertically stacked hydroponic tiers.
          </div>
        </div>

        {/* Dynamic Computed Results Cards */}
        <div ref={numbersRef} className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Stat 1: Water Saved */}
          <div className="calc-stat p-5 rounded-2xl bg-emerald-500/10 border border-emerald-500/25 flex flex-col justify-between">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-300">
                Freshwater Saved
              </span>
              <Droplets className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
            </div>
            <div>
              <p className="text-3xl sm:text-4xl font-mono font-bold text-emerald-950 dark:text-emerald-100">
                {waterSavedLitersPerYear.toLocaleString()} <span className="text-lg font-normal">L/yr</span>
              </p>
              <p className="text-xs text-emerald-800 dark:text-emerald-300 mt-1 font-medium">
                {/* VERIFY BEFORE LAUNCH: reuses water (up to 95% less water than open-field farming) */}
                95% less water than open-field flood irrigation
              </p>
            </div>
          </div>

          {/* Stat 2: Harvest Yield */}
          <div className="calc-stat p-5 rounded-2xl bg-[var(--bg-surface-subdued)] border border-[var(--border-subdued)] flex flex-col justify-between">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-[var(--brand-forest)]">
                Monthly Harvest
              </span>
              <Sprout className="w-5 h-5 text-[var(--brand-leaf)]" />
            </div>
            <div>
              <p className="text-3xl sm:text-4xl font-mono font-bold text-[var(--text-primary)]">
                {monthlyYieldKg} <span className="text-lg font-normal">kg/month</span>
              </p>
              <p className="text-xs text-[var(--text-muted)] mt-1">
                Harvested clean and pesticide-free year-round
              </p>
            </div>
          </div>

          {/* Stat 3: Land Footprint Saved */}
          <div className="calc-stat p-5 rounded-2xl bg-[var(--bg-surface-subdued)] border border-[var(--border-subdued)] flex flex-col justify-between">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-[var(--text-muted)]">
                Open Land Equivalent
              </span>
              <Award className="w-5 h-5 text-amber-500" />
            </div>
            <div>
              <p className="text-3xl sm:text-4xl font-mono font-bold text-[var(--text-primary)]">
                {landSavedSqFt} <span className="text-lg font-normal">sq. ft</span>
              </p>
              <p className="text-xs text-[var(--text-muted)] mt-1">
                10x vertical spatial density vs conventional soil
              </p>
            </div>
          </div>

          {/* Stat 4: Chemical Fungicide Averted */}
          <div className="calc-stat p-5 rounded-2xl bg-[var(--bg-surface-subdued)] border border-[var(--border-subdued)] flex flex-col justify-between">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-rose-700 dark:text-rose-400">
                Chemicals Averted
              </span>
              <ShieldAlert className="w-5 h-5 text-rose-500" />
            </div>
            <div>
              <p className="text-3xl sm:text-4xl font-mono font-bold text-[var(--text-primary)]">
                {chemicalsAvoidedKg} <span className="text-lg font-normal">kg/yr</span>
              </p>
              <p className="text-xs text-[var(--text-muted)] mt-1">
                Zero synthetic fungicide runoff into water table
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-8 pt-6 border-t border-[var(--border-subdued)] flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-xs text-[var(--text-muted)]">
          Estimates based on Prakruty closed-loop R&D telemetry and ICAR greenhouse benchmarks.
        </p>
        <Link
          href="/contact?intent=racks"
          className="btn-custom shrink-0 text-xs sm:text-sm"
        >
          <span>Request Custom Farm Sizing</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
};
