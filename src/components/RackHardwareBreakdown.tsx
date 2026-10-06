"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Sun, Droplets, Gauge, Cpu, Check, Layers, ArrowUpRight } from "lucide-react";

interface RackFeature {
  id: string;
  title: string;
  badge: string;
  imageSrc: string;
  shortDesc: string;
  icon: any;
  specs: { label: string; value: string }[];
  highlight: string;
}

const RACK_FEATURES: RackFeature[] = [
  {
    id: "led-lighting",
    title: "Narrow-Spectrum Horticultural LEDs",
    badge: "Optics & PAR Calibrated",
    imageSrc: "/rack_led.jpg",
    shortDesc: "Tailored blue (450nm) and deep red (660nm) spectrums maximize photosynthesis while keeping thermal heat emission near zero.",
    icon: Sun,
    specs: [
      { label: "PAR Output", value: "240 µmol/m²/s" },
      { label: "Power Efficiency", value: "2.7 µmol/Joule" },
      { label: "Cooling", value: "Passive aluminium heatsinks" },
      { label: "Operational Life", value: "50,000+ hours" },
    ],
    highlight: "Saves up to 60% lighting electricity compared to conventional generic sodium greenhouse lamps.",
  },
  {
    id: "closed-loop-hydro",
    title: "Closed-Loop Hydroponic Recirculation",
    badge: "95% Water Recycled",
    imageSrc: "/rack_hydro.jpg",
    shortDesc: "Continuous micro-drip flow with oxygen injection delivers dissolved mineral nutrients directly to roots with zero runoff waste.",
    icon: Droplets,
    specs: [
      { label: "Water Efficiency", value: "Up to 95% savings" },
      { label: "Aeration", value: "Integrated micro-bubble O₂" },
      { label: "Food Contact Grade", value: "Virgin NSF PVC channels" },
      { label: "Cycle Mode", value: "Automated timed pulse" },
    ],
    highlight: "Recirculates every drop; a 4-tier rack needs only 40 liters of top-up water per month.",
  },
  {
    id: "iot-sensors",
    title: "IoT Water & Microclimate Suite",
    badge: "Continuous Monitoring",
    imageSrc: "/rack_sensors.jpg",
    shortDesc: "Multi-parameter digital probes continuously measure electrical conductivity (EC), pH, water temperature, and ambient humidity.",
    icon: Gauge,
    specs: [
      { label: "pH Range", value: "0.0 – 14.0 (±0.05)" },
      { label: "EC Range", value: "0 – 5000 µS/cm" },
      { label: "Telemetry", value: "Low-power Bluetooth / USB" },
      { label: "Alerts", value: "LED indicator & mobile notify" },
    ],
    highlight: "Prevents nutrient burn or pH drift before plants show any physical stress signs.",
  },
  {
    id: "modular-frame",
    title: "Modular T-Slot Aluminium Framing",
    badge: "Stackable 1 to 5 Tiers",
    imageSrc: "/rack_frame.jpg",
    shortDesc: "Tool-free quick-pin brackets allow growers to assemble, expand, or reconfigure racks on rooftops, warehouses, or shipping containers.",
    icon: Layers,
    specs: [
      { label: "Material", value: "Anodized 6063-T6 Aluminium" },
      { label: "Weight per Tier", value: "14.5 kg (empty)" },
      { label: "Footprint", value: "1.2m (L) × 0.6m (W)" },
      { label: "Corrosion Proof", value: "100% moisture resistant" },
    ],
    highlight: "Scales from a single rooftop hobbyist rack to 100+ commercial warehouse farming towers.",
  },
];

export const RackHardwareBreakdown: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>("led-lighting");
  const selectedFeature = RACK_FEATURES.find((f) => f.id === activeTab) || RACK_FEATURES[0];

  return (
    <div className="w-full text-left">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--bg-surface-subdued)] border border-[var(--border-subdued)] text-xs font-bold text-[var(--brand-soil)] mb-2">
            <Cpu className="w-3.5 h-3.5" />
            <span>Hardware Engineering Breakdown</span>
          </div>
          <h3
            style={{ fontFamily: "'Bricolage Grotesque', Figtree, sans-serif" }}
            className="text-2xl sm:text-4xl font-display font-bold text-[var(--text-primary)]"
          >
            Anatomy of a Prakruty Vertical Rack
          </h3>
          <p className="mt-2 text-sm sm:text-base text-[var(--text-muted)] max-w-2xl text-body-prose">
            Engineered specifically for Indian climates and varying urban spaces. Explore the sub-systems that allow 10x yield in 95% less water.
          </p>
        </div>
      </div>

      {/* 4 Cards Grid with Real Photography */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {RACK_FEATURES.map((feature) => {
          const isSelected = activeTab === feature.id;
          const Icon = feature.icon;
          return (
            <div
              key={feature.id}
              onClick={() => setActiveTab(feature.id)}
              className={`group cursor-pointer rounded-2xl border transition-all duration-300 p-4 flex flex-col justify-between overflow-hidden relative ${
                isSelected
                  ? "bg-[var(--bg-surface)] border-[var(--brand-leaf)] ring-2 ring-[var(--brand-leaf)]/20 shadow-md"
                  : "bg-[var(--bg-surface)] border-[var(--border-subdued)] hover:border-[var(--brand-leaf)]/50 hover:shadow-xs"
              }`}
            >
              <div>
                {/* Photo Thumbnail */}
                <div className="relative w-full aspect-[4/3] rounded-xl overflow-hidden mb-3 border border-[var(--border-subdued)] bg-stone-900">
                  <Image
                    src={feature.imageSrc}
                    alt={feature.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute top-2 left-2 px-2 py-0.5 rounded bg-black/75 backdrop-blur-xs text-[10px] text-white font-mono">
                    {feature.badge}
                  </div>
                </div>

                <div className="flex items-center gap-2 mb-1.5">
                  <div className="p-1.5 rounded-lg bg-[var(--bg-surface-subdued)] text-[var(--brand-forest)]">
                    <Icon className="w-4 h-4" />
                  </div>
                  <h4 className="text-sm font-bold text-[var(--text-primary)] group-hover:text-[var(--brand-leaf)] transition-colors">
                    {feature.title}
                  </h4>
                </div>

                <p className="text-xs text-[var(--text-muted)] line-clamp-2 leading-relaxed">
                  {feature.shortDesc}
                </p>
              </div>

              <div className="mt-3 pt-2.5 border-t border-[var(--border-subdued)] flex items-center justify-between text-xs">
                <span className={`font-semibold ${isSelected ? "text-[var(--brand-leaf)]" : "text-[var(--text-muted)]"}`}>
                  {isSelected ? "Active Inspection" : "Click to Inspect"}
                </span>
                <ArrowUpRight className={`w-3.5 h-3.5 ${isSelected ? "text-[var(--brand-leaf)]" : "text-[var(--text-muted)]"}`} />
              </div>
            </div>
          );
        })}
      </div>

      {/* Selected Feature Detailed Deep-Dive Banner */}
      <div className="rounded-3xl border border-[var(--border-subdued)] bg-[var(--bg-surface-subdued)] p-6 sm:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 relative w-full aspect-[16/10] rounded-2xl overflow-hidden border border-[var(--border-subdued)] shadow-md">
            <Image
              src={selectedFeature.imageSrc}
              alt={selectedFeature.title}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
            <div className="absolute bottom-3 left-3 px-3 py-1 rounded-lg bg-black/80 backdrop-blur-sm text-white text-xs font-mono">
              Hardware Component: {selectedFeature.badge}
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col justify-between space-y-4">
            <div>
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-[var(--brand-leaf)]">
                Specification Matrix
              </span>
              <h4
                style={{ fontFamily: "'Bricolage Grotesque', Figtree, sans-serif" }}
                className="text-2xl font-bold text-[var(--text-primary)] mt-1 mb-2"
              >
                {selectedFeature.title}
              </h4>
              <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                {selectedFeature.shortDesc}
              </p>
            </div>

            {/* Spec Sheet Table */}
            <div className="grid grid-cols-2 gap-3 pt-2 border-t border-[var(--border-subdued)]">
              {selectedFeature.specs.map((s, idx) => (
                <div key={idx} className="p-2.5 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subdued)]">
                  <p className="text-[11px] text-[var(--text-muted)] font-mono">{s.label}</p>
                  <p className="text-xs sm:text-sm font-bold text-[var(--text-primary)] mt-0.5">{s.value}</p>
                </div>
              ))}
            </div>

            {/* Highlight Banner */}
            <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/25 flex items-center gap-2.5">
              <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
              <p className="text-xs text-emerald-950 dark:text-emerald-200 font-medium">
                {selectedFeature.highlight}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
