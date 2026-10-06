"use client";

import React, { useState } from "react";
import Image from "next/image";
import { useLanguage } from "./LanguageContext";
import { ImageSlot } from "./ImageSlot";
import {
  Layers,
  Sun,
  Droplets,
  RotateCw,
  Gauge,
  Cpu,
  CheckCircle2,
  FileText,
  Eye,
  Info
} from "lucide-react";

export interface RackPart {
  id: string;
  name: { en: string; hi: string };
  shortName: string;
  badge: { en: string; hi: string };
  whatItDoes: { en: string; hi: string };
  dataRecorded: { en: string; hi: string };
  specs: { label: string; value: string }[];
  svgHotspot: { cx: number; cy: number; r: number; labelPos: "left" | "right" };
}

export const RACK_PARTS: RackPart[] = [
  {
    id: "stackable-frame",
    name: {
      en: "Stackable T-Slot Frame",
      hi: "स्टैकेबल एल्युमिनियम फ्रेम"
    },
    shortName: "Frame",
    badge: {
      en: "Structural Backbone",
      hi: "ढांचागत आधार"
    },
    whatItDoes: {
      en: "Aerospace-grade anodized 6063-T6 aluminium extrusion frame with tool-free locking joints. Supports up to 5 vertical tiers and handles 180kg static crop weight while remaining 100% rust and humidity-proof.",
      hi: "एरोस्पेस-ग्रेड एनोडाइज्ड एल्यूमीनियम फ्रेम। 5 स्तरों तक का भार संभालता है और जंग व नमी से पूरी तरह सुरक्षित रहता है।"
    },
    dataRecorded: {
      en: "Structural load distribution, vertical tilt telemetry, vibration logging during high-wind rooftop deployment.",
      hi: "ढांचे का भार वितरण, छत पर हवा के दबाव का लॉग और झुकाव टेलीमेट्री।"
    },
    specs: [
      { label: "Material", value: "6063-T6 Anodized Aluminium" },
      { label: "Dimensions", value: "1.2m W × 0.6m D × 1.8m H" },
      { label: "Modularity", value: "Expandable 1 to 5 tiers" },
      { label: "Net Weight", value: "14.5 kg per tier" }
    ],
    svgHotspot: { cx: 70, cy: 110, r: 16, labelPos: "left" }
  },
  {
    id: "led-lighting",
    name: {
      en: "Narrow-Spectrum Horticultural LED Bars",
      hi: "संकीर्ण-स्पेक्ट्रम बागवानी एलईडी"
    },
    shortName: "LEDs",
    badge: {
      en: "Optics & Photosynthesis",
      hi: "प्रकाश संश्लेषण नियंत्रण"
    },
    whatItDoes: {
      en: "Dual-channel LED bars emitting balanced 450nm royal blue and 660nm deep red photon spectrums. Delivers uniform photosynthetic active radiation (PAR) across every plant cup with passive aluminium thermal heat sink dissipation.",
      hi: "450nm नीली और 660nm गहरी लाल तरंगदैर्ध्य वाली एलईडी छड़ें जो बिना अतिरिक्त गर्मी के पौधों को तीव्र वृद्धि देती हैं।"
    },
    dataRecorded: {
      en: "Operating photoperiod hours, junction temperature (°C), lumen output degradation telemetry, and instantaneous wattage draw.",
      hi: "रोशनी के घंटे, तापमान (°C), बिजली खपत (वाट) और ल्यूमेन गिरावट टेलीमेट्री।"
    },
    specs: [
      { label: "PAR Output", value: "240 µmol/m²/s at canopy" },
      { label: "Photon Efficacy", value: "2.7 µmol/J" },
      { label: "Spectrum", value: "450nm + 660nm horticultural" },
      { label: "Lifespan", value: "50,000+ operational hours" }
    ],
    svgHotspot: { cx: 200, cy: 155, r: 16, labelPos: "right" }
  },
  {
    id: "hydroponic-trays",
    name: {
      en: "Hydroponic Channels & Trays",
      hi: "हाइड्रोपोनिक ट्रे एवं चैनल्स"
    },
    shortName: "Trays",
    badge: {
      en: "Food-Grade Root Zone",
      hi: "खाद्य-ग्रेड जड़ क्षेत्र"
    },
    whatItDoes: {
      en: "UV-stabilized, NSF-certified food-grade PVC channels with pre-spaced 2-inch net-pot holders. Sloped at a calibrated 1:40 gradient to maintain laminar nutrient film flow without root stagnation.",
      hi: "यूवी-स्थिर खाद्य-ग्रेड पीवीसी चैनल्स जो पानी के सुगम बहाव और जड़ों को पर्याप्त ऑक्सीजन प्रदान करने के लिए ढलान पर सेट हैं।"
    },
    dataRecorded: {
      en: "Root zone temperature (°C), nutrient film velocity (m/s), and drainage evacuation timing.",
      hi: "जड़ क्षेत्र का तापमान, पोषक घोल की गति और जल निकासी का समय।"
    },
    specs: [
      { label: "Capacity", value: "72 net pots (18 per tier)" },
      { label: "Channel Slope", value: "1:40 gradient" },
      { label: "Channel Grade", value: "Virgin NSF-51 Food Grade PVC" },
      { label: "Root Clearance", value: "110mm root depth" }
    ],
    svgHotspot: { cx: 270, cy: 220, r: 16, labelPos: "right" }
  },
  {
    id: "recirculating-loop",
    name: {
      en: "Recirculating Water Loop with Reservoir & Pump",
      hi: "पुनर्चक्रण जल चक्र, जलाशय एवं पंप"
    },
    shortName: "Water Loop",
    badge: {
      en: "Zero-Runoff Hydrology",
      hi: "शून्य बहाव जल संरक्षण"
    },
    whatItDoes: {
      en: "A closed 45-litre base reservoir and submerged brushless DC micro-pump. Cycles nutrient-rich water upward through high-pressure food-grade tubing and gravity-feeds it back into the reservoir with oxygenation aeration.",
      hi: "45 लीटर का निचला जलाशय और सबमर्सिबल पंप। यह पानी को ऊपर ले जाकर जड़ों में बहाता है और बिना एक बूंद बहाए वापस रीसायकल करता है।"
    },
    dataRecorded: {
      en: "Reservoir water level (litres remaining), top-up refill timestamp, daily transpiration rate, and pump cycle runtime.",
      hi: "जलाशय में बचा पानी (लीटर), दैनिक वाष्पोत्सर्जन दर, टॉप-अप की तारीख और पंप चलने का समय।"
    },
    specs: [
      { label: "Reservoir Volume", value: "45 Litres" },
      { label: "Pump Type", value: "24V Brushless DC (Low Noise)" },
      { label: "Recirculation", value: "94.2% water recovery cycle" },
      { label: "Filtration", value: "100-micron inline mesh screen" }
    ],
    svgHotspot: { cx: 120, cy: 375, r: 16, labelPos: "left" }
  },
  {
    id: "environment-sensors",
    name: {
      en: "Environment Sensors & Digital Telemetry",
      hi: "पर्यावरण सेंसर एवं डिजिटल टेलीमेट्री"
    },
    shortName: "Sensors",
    badge: {
      en: "Continuous Real-Time Ground Truth",
      hi: "वास्तविक समय डेटा रिकॉर्डिंग"
    },
    whatItDoes: {
      en: "Multi-parameter immersion and ambient probe cluster. Constantly samples water electrical conductivity (EC), pH, dissolved oxygen, ambient air temperature, and relative humidity around the plant canopy.",
      hi: "पानी की विद्युत चालकता (EC), pH, ऑक्सीजन, हवा का तापमान और नमी (आर्द्रता) को मापने वाले डिजिटल सेंसर का समूह।"
    },
    dataRecorded: {
      en: "Water EC (µS/cm), water pH (0.01 precision), water temperature (°C), ambient air temperature (°C), ambient relative humidity (% RH).",
      hi: "घोल का ईसी (EC), पीएच (pH), पानी का तापमान, वायुमंडलीय तापमान एवं आर्द्रता।"
    },
    specs: [
      { label: "EC Range", value: "0 – 5000 µS/cm (±1.5%)" },
      { label: "pH Range", value: "0.0 – 14.0 (±0.05)" },
      { label: "Sample Rate", value: "Every 60 seconds" },
      { label: "Calibration", value: "Automated 2-point reference" }
    ],
    svgHotspot: { cx: 280, cy: 335, r: 16, labelPos: "right" }
  },
  {
    id: "controller",
    name: {
      en: "Micro-Controller Unit (MCU)",
      hi: "ऑन-रैक माइक्रो-कंट्रोलर"
    },
    shortName: "Controller",
    badge: {
      en: "Autonomous Local Logic",
      hi: "स्वायत्त स्थानीय नियंत्रण"
    },
    whatItDoes: {
      en: "Industrial ARM Cortex MCU managing irrigation cycle timers, pulse dosing, LED photoperiod dimming, and low-water safety shutdowns. Runs independently without needing constant Wi-Fi or cloud connection.",
      hi: "औद्योगिक एआरएम माइक्रोकंट्रोलर जो सिंचाई, रोशनी के समय और सुरक्षा को बिना इंटरनेट अपने आप नियंत्रित करता है।"
    },
    dataRecorded: {
      en: "Dosing valve trigger counts, system uptime, power outages, local flash storage sensor logs (up to 30 days offline).",
      hi: "सिस्टम चलने का समय, बिजली कटौती की सूचना, और 30 दिनों का ऑफलाइन डेटा बैकअप।"
    },
    specs: [
      { label: "Processor", value: "32-bit ARM Cortex @ 160MHz" },
      { label: "Offline Storage", value: "32MB Flash (30-day logs)" },
      { label: "Local Interface", value: "Status OLED + BLE / USB" },
      { label: "Fail-Safe", value: "Auto-shutoff on dry run" }
    ],
    svgHotspot: { cx: 290, cy: 110, r: 16, labelPos: "right" }
  }
];

export const RackAnatomyDiagram: React.FC = () => {
  const { language } = useLanguage();
  const [activePartId, setActivePartId] = useState<string>("led-lighting");
  const [viewMode, setViewMode] = useState<"diagram" | "textList">("diagram");

  const activePart = RACK_PARTS.find((p) => p.id === activePartId) || RACK_PARTS[0];

  const getIcon = (id: string) => {
    switch (id) {
      case "stackable-frame": return Layers;
      case "led-lighting": return Sun;
      case "hydroponic-trays": return Droplets;
      case "recirculating-loop": return RotateCw;
      case "environment-sensors": return Gauge;
      case "controller": return Cpu;
      default: return Info;
    }
  };

  return (
    <div className="w-full text-left">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--bg-surface-subdued)] border border-[var(--border-subdued)] text-xs font-bold text-[var(--brand-soil)] mb-2">
            <Cpu className="w-3.5 h-3.5" />
            <span>{language === "hi" ? "इंटरएक्टिव तकनीकी आरेख" : "Interactive Labelled Diagram"}</span>
          </div>
          <h2
            style={{ fontFamily: "'Bricolage Grotesque', Figtree, sans-serif" }}
            className="text-2xl sm:text-4xl font-display font-bold text-[var(--text-primary)]"
          >
            {language === "hi" ? "प्रकृती वर्टिकल रैक की संरचना" : "Anatomy of a Prakruty Vertical Rack"}
          </h2>
          <p className="mt-2 text-sm sm:text-base text-[var(--text-muted)] max-w-2xl text-body-prose">
            {language === "hi"
              ? "प्रत्येक भाग को छूकर या क्लिक करके जानें कि यह क्या काम करता है और कौन सा वैज्ञानिक डेटा रिकॉर्ड करता है।"
              : "Tap or hover each component to inspect its physical engineering role and the precise environmental telemetry it records."}
          </p>
        </div>

        {/* View Mode Toggle: Diagram vs Accessible Text List */}
        <div className="flex items-center gap-1.5 p-1 rounded-xl bg-[var(--bg-surface-subdued)] border border-[var(--border-subdued)] shrink-0 self-start md:self-auto">
          <button
            type="button"
            onClick={() => setViewMode("diagram")}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
              viewMode === "diagram"
                ? "bg-[var(--brand-forest)] text-white shadow-xs"
                : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
            }`}
          >
            <Eye className="w-3.5 h-3.5" />
            <span>{language === "hi" ? "इंटरएक्टिव आरेख" : "Interactive Diagram"}</span>
          </button>
          <button
            type="button"
            onClick={() => setViewMode("textList")}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
              viewMode === "textList"
                ? "bg-[var(--brand-forest)] text-white shadow-xs"
                : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
            }`}
            aria-label="Switch to accessible text list alternative"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>{language === "hi" ? "टेक्स्ट विवरण सूची" : "Text List (Accessible)"}</span>
          </button>
        </div>
      </div>

      {viewMode === "diagram" ? (
        /* ================= DIAGRAM VIEW ================= */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Interactive Clean SVG Diagram */}
          <div className="lg:col-span-7 bg-[var(--bg-surface)] border border-[var(--border-subdued)] rounded-3xl p-4 sm:p-6 shadow-sm">
            <div className="flex items-center justify-between gap-2 mb-4 pb-3 border-b border-[var(--border-subdued)] text-xs text-[var(--text-muted)]">
              <span className="font-mono font-medium">SVG ARCHITECTURE SCHEMATIC</span>
              <span className="text-[11px] font-mono text-[var(--brand-leaf)]">
                Keyboard accessible · Tab or Click pins
              </span>
            </div>

            {/* SVG Canvas */}
            <div className="relative w-full aspect-[4/3] sm:aspect-[16/11] bg-stone-900/5 dark:bg-stone-900/40 rounded-2xl border border-[var(--border-subdued)] overflow-hidden flex items-center justify-center p-2">
              <svg
                viewBox="0 0 400 440"
                className="w-full h-full max-h-[460px] select-none"
                role="img"
                aria-label="Interactive schematic diagram of a Prakruty 4-tier vertical farming rack"
              >
                <defs>
                  <linearGradient id="frameGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#4A5568" />
                    <stop offset="50%" stopColor="#718096" />
                    <stop offset="100%" stopColor="#4A5568" />
                  </linearGradient>
                  <linearGradient id="ledGlow" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#F687B3" stopOpacity="0.8" />
                    <stop offset="100%" stopColor="#805AD5" stopOpacity="0.1" />
                  </linearGradient>
                  <linearGradient id="waterGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#319795" />
                    <stop offset="100%" stopColor="#2B6CB0" />
                  </linearGradient>
                  <filter id="glowEffect" x="-20%" y="-20%" width="140%" height="140%">
                    <feGaussianBlur stdDeviation="3" result="blur" />
                    <feComposite in="SourceGraphic" in2="blur" operator="over" />
                  </filter>
                </defs>

                {/* --- RACK BASE & RESERVOIR (Part 4) --- */}
                <rect
                  x="80"
                  y="350"
                  width="240"
                  height="60"
                  rx="8"
                  className={`transition-all duration-200 cursor-pointer ${
                    activePartId === "recirculating-loop"
                      ? "fill-teal-700 stroke-teal-300 stroke-2"
                      : "fill-stone-800 stroke-stone-600 stroke-1"
                  }`}
                  onClick={() => setActivePartId("recirculating-loop")}
                />
                <rect x="90" y="360" width="220" height="40" rx="4" fill="url(#waterGrad)" opacity="0.85" />
                <text x="200" y="385" fill="#E6FFFA" fontSize="11" fontFamily="sans-serif" textAnchor="middle" fontWeight="bold">
                  45L RECIRCULATING WATER RESERVOIR & PUMP
                </text>

                {/* --- STRUCTURAL FRAME (Part 1) --- */}
                {/* Left vertical post */}
                <rect
                  x="70"
                  y="50"
                  width="14"
                  height="360"
                  rx="3"
                  className={`transition-all duration-200 cursor-pointer ${
                    activePartId === "stackable-frame"
                      ? "fill-emerald-600 stroke-emerald-300 stroke-2"
                      : "fill-stone-500 dark:fill-stone-600 stroke-stone-400 stroke-1"
                  }`}
                  onClick={() => setActivePartId("stackable-frame")}
                />
                {/* Right vertical post */}
                <rect
                  x="316"
                  y="50"
                  width="14"
                  height="360"
                  rx="3"
                  className={`transition-all duration-200 cursor-pointer ${
                    activePartId === "stackable-frame"
                      ? "fill-emerald-600 stroke-emerald-300 stroke-2"
                      : "fill-stone-500 dark:fill-stone-600 stroke-stone-400 stroke-1"
                  }`}
                  onClick={() => setActivePartId("stackable-frame")}
                />

                {/* 4 GROWING TIERS (Tiers 1, 2, 3, 4 from top to bottom) */}
                {[
                  { yTier: 90, ledY: 70 },
                  { yTier: 160, ledY: 140 },
                  { yTier: 230, ledY: 210 },
                  { yTier: 300, ledY: 280 }
                ].map((tier, idx) => (
                  <g key={idx}>
                    {/* LED LIGHT BARS (Part 2) */}
                    <rect
                      x="86"
                      y={tier.ledY}
                      width="228"
                      height="8"
                      rx="3"
                      className={`transition-all duration-200 cursor-pointer ${
                        activePartId === "led-lighting"
                          ? "fill-pink-500 stroke-pink-300 stroke-2"
                          : "fill-pink-800/80 stroke-pink-700/60 stroke-1"
                      }`}
                      onClick={() => setActivePartId("led-lighting")}
                    />
                    {/* LED Light Cone Glow */}
                    <polygon
                      points={`88,${tier.ledY + 8} 312,${tier.ledY + 8} 320,${tier.yTier} 80,${tier.yTier}`}
                      fill="url(#ledGlow)"
                      opacity="0.4"
                    />

                    {/* HYDROPONIC GROW TRAY (Part 3) */}
                    <rect
                      x="84"
                      y={tier.yTier}
                      width="232"
                      height="20"
                      rx="4"
                      className={`transition-all duration-200 cursor-pointer ${
                        activePartId === "hydroponic-trays"
                          ? "fill-emerald-600 stroke-emerald-300 stroke-2"
                          : "fill-stone-300 dark:fill-stone-700 stroke-stone-400 stroke-1"
                      }`}
                      onClick={() => setActivePartId("hydroponic-trays")}
                    />

                    {/* Plant Net Cups & Foliage Sprigs */}
                    {[110, 150, 190, 230, 270].map((cupX, cIdx) => (
                      <g key={cIdx}>
                        {/* Net cup base */}
                        <circle cx={cupX} cy={tier.yTier + 8} r="6" fill="#1C1917" />
                        {/* Green plant leaf sprigs */}
                        <circle cx={cupX - 3} cy={tier.yTier - 2} r="5" fill="#4ADE80" opacity="0.9" />
                        <circle cx={cupX + 3} cy={tier.yTier - 3} r="6" fill="#22C55E" opacity="0.95" />
                        <circle cx={cupX} cy={tier.yTier - 6} r="4" fill="#86EFAC" />
                      </g>
                    ))}
                  </g>
                ))}

                {/* --- WATER RECIRCULATION PLUMBING PIPE (Part 4) --- */}
                <path
                  d="M 96 350 L 96 68 L 102 68 L 102 350 Z"
                  className={`transition-all duration-200 cursor-pointer ${
                    activePartId === "recirculating-loop" ? "fill-cyan-400" : "fill-cyan-600/70"
                  }`}
                  onClick={() => setActivePartId("recirculating-loop")}
                />
                {/* Drainage return manifold pipe on right */}
                <path
                  d="M 302 110 L 302 350"
                  stroke="#38BDF8"
                  strokeWidth="4"
                  strokeDasharray="4 3"
                  fill="none"
                />

                {/* --- CONTROLLER UNIT (Part 6) --- */}
                <rect
                  x="285"
                  y="90"
                  width="44"
                  height="48"
                  rx="6"
                  className={`transition-all duration-200 cursor-pointer ${
                    activePartId === "controller"
                      ? "fill-amber-600 stroke-amber-300 stroke-2"
                      : "fill-stone-800 stroke-amber-500/60 stroke-1"
                  }`}
                  onClick={() => setActivePartId("controller")}
                />
                <circle cx="295" cy="102" r="3" fill="#22C55E" />
                <rect x="292" y="112" width="30" height="18" rx="2" fill="#000" />
                <text x="307" y="124" fill="#4ADE80" fontSize="7" fontFamily="monospace" textAnchor="middle">
                  MCU
                </text>

                {/* --- SENSOR PROBE CLUSTER (Part 5) --- */}
                <g
                  className="cursor-pointer"
                  onClick={() => setActivePartId("environment-sensors")}
                >
                  <line x1="280" y1="310" x2="280" y2="350" stroke="#F59E0B" strokeWidth="2.5" />
                  <rect
                    x="272"
                    y="318"
                    width="16"
                    height="28"
                    rx="3"
                    className={`transition-all duration-200 ${
                      activePartId === "environment-sensors"
                        ? "fill-amber-500 stroke-amber-200 stroke-2"
                        : "fill-amber-700 stroke-amber-400 stroke-1"
                    }`}
                  />
                  <text x="280" y="336" fill="#FFF" fontSize="8" fontFamily="monospace" textAnchor="middle" fontWeight="bold">
                    pH
                  </text>
                </g>

                {/* --- INTERACTIVE PINS / HOTSPOTS (Accessible Click/Focus Targets) --- */}
                {RACK_PARTS.map((part) => {
                  const isActive = activePartId === part.id;
                  const { cx, cy, r } = part.svgHotspot;
                  return (
                    <g
                      key={part.id}
                      className="cursor-pointer focus:outline-none"
                      tabIndex={0}
                      role="button"
                      aria-label={`Select ${part.name.en} component`}
                      aria-pressed={isActive}
                      onClick={() => setActivePartId(part.id)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          setActivePartId(part.id);
                        }
                      }}
                    >
                      {/* Pulse circle for active pin */}
                      {isActive && (
                        <circle
                          cx={cx}
                          cy={cy}
                          r={r + 8}
                          fill="none"
                          stroke="var(--brand-sprout)"
                          strokeWidth="2"
                          opacity="0.8"
                          className="animate-ping"
                        />
                      )}
                      {/* Main pin circle */}
                      <circle
                        cx={cx}
                        cy={cy}
                        r={r}
                        className={`transition-all duration-200 ${
                          isActive
                            ? "fill-[var(--brand-forest)] stroke-[var(--brand-sprout)] stroke-2 shadow-lg"
                            : "fill-[var(--bg-surface)] stroke-[var(--border-subdued)] stroke-2 hover:fill-[var(--bg-surface-subdued)]"
                        }`}
                      />
                      {/* Pin text indicator number */}
                      <text
                        cx={cx}
                        cy={cy}
                        x={cx}
                        y={cy + 4}
                        fill={isActive ? "#FFFFFF" : "var(--text-primary)"}
                        fontSize="11"
                        fontFamily="sans-serif"
                        fontWeight="bold"
                        textAnchor="middle"
                      >
                        {RACK_PARTS.indexOf(part) + 1}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Quick Component Selector Chips below SVG */}
            <div className="mt-4 flex flex-wrap gap-2 pt-3 border-t border-[var(--border-subdued)]">
              {RACK_PARTS.map((part, index) => {
                const isActive = activePartId === part.id;
                return (
                  <button
                    key={part.id}
                    type="button"
                    onClick={() => setActivePartId(part.id)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                      isActive
                        ? "bg-[var(--brand-forest)] text-white shadow-xs"
                        : "bg-[var(--bg-surface-subdued)] text-[var(--text-muted)] hover:text-[var(--text-primary)] border border-[var(--border-subdued)]"
                    }`}
                  >
                    <span className="font-mono text-[10px] opacity-75">{index + 1}.</span>
                    <span>{language === "hi" ? part.name.hi : part.name.en}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Column: Active Part Details & Telemetry Data Card */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-6 sm:p-8 rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subdued)] shadow-sm">
              <div className="flex items-center justify-between gap-3 mb-4">
                <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-[var(--bg-surface-subdued)] text-[var(--brand-leaf)] border border-[var(--border-subdued)]">
                  {language === "hi" ? activePart.badge.hi : activePart.badge.en}
                </span>
                <span className="text-xs font-mono text-[var(--text-muted)]">
                  Part 0{RACK_PARTS.indexOf(activePart) + 1} / 06
                </span>
              </div>

              <div className="flex items-center gap-3 mb-3">
                {(() => {
                  const Icon = getIcon(activePart.id);
                  return (
                    <div className="p-2.5 rounded-xl bg-[var(--bg-surface-subdued)] text-[var(--brand-leaf)] border border-[var(--border-subdued)]">
                      <Icon className="w-6 h-6" />
                    </div>
                  );
                })()}
                <h3
                  style={{ fontFamily: "'Bricolage Grotesque', Figtree, sans-serif" }}
                  className="text-xl sm:text-2xl font-display font-bold text-[var(--text-primary)]"
                >
                  {language === "hi" ? activePart.name.hi : activePart.name.en}
                </h3>
              </div>

              {/* What It Does */}
              <div className="mb-5">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)] mb-1.5">
                  {language === "hi" ? "यह क्या करता है (हार्डवेयर भूमिका)" : "What It Does (Hardware Function)"}
                </h4>
                <p className="text-sm text-[var(--text-primary)] leading-relaxed">
                  {language === "hi" ? activePart.whatItDoes.hi : activePart.whatItDoes.en}
                </p>
              </div>

              {/* What Data It Records (Crucial Prompt Requirement!) */}
              <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/25 mb-6">
                <div className="flex items-center gap-2 mb-1.5 text-xs font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-300">
                  <Gauge className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                  <span>{language === "hi" ? "यह क्या डेटा रिकॉर्ड करता है" : "What Data It Records"}</span>
                </div>
                <p className="text-xs sm:text-sm text-emerald-950 dark:text-emerald-100 leading-relaxed font-medium">
                  {language === "hi" ? activePart.dataRecorded.hi : activePart.dataRecorded.en}
                </p>
              </div>

              {/* Hardware Specifications Table */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)] mb-3">
                  {language === "hi" ? "इंजीनियरिंग विनिर्देश" : "Engineering Specifications"}
                </h4>
                <div className="grid grid-cols-2 gap-3 text-xs">
                  {activePart.specs.map((spec, sIdx) => (
                    <div key={sIdx} className="p-2.5 rounded-xl bg-[var(--bg-surface-subdued)] border border-[var(--border-subdued)]">
                      <span className="block text-[11px] text-[var(--text-muted)] font-medium">{spec.label}</span>
                      <span className="block font-mono font-bold text-[var(--text-primary)] mt-0.5">{spec.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Labelled Image Slot (As required: "Leave a labelled image slot so a real photo or render can replace it later") */}
            <div className="bg-[var(--bg-surface)] border border-[var(--border-subdued)] rounded-3xl p-5">
              <div className="flex items-center justify-between mb-3 text-xs text-[var(--text-muted)]">
                <span className="font-semibold text-[var(--text-primary)]">
                  {language === "hi" ? "प्रोटोटाइप संदर्भ फोटो स्लॉट" : "Physical Prototype Render / Photo Slot"}
                </span>
                <span className="text-[11px] font-mono text-[var(--brand-leaf)]">Slot ID: rack_photo_01</span>
              </div>
              <ImageSlot
                src="/vertical_farming.jpg"
                alt="Prakruty Modular Vertical Farming Rack 4-tier Prototype"
                label="Physical Rack Prototype · 4-Tier Hydroponic Tower with Narrow-Spectrum LEDs"
                aspectRatio="16/9"
                recommendedResolution="1600x900px High-Res Photo or CAD Render"
              />
            </div>
          </div>
        </div>
      ) : (
        /* ================= ACCESSIBLE TEXT LIST VIEW ================= */
        <div className="bg-[var(--bg-surface)] border border-[var(--border-subdued)] rounded-3xl p-6 sm:p-10 shadow-sm">
          <div className="mb-6 pb-4 border-b border-[var(--border-subdued)]">
            <h3 className="text-xl font-bold text-[var(--text-primary)]">
              {language === "hi" ? "वर्टिकल रैक के सभी 6 भाग (पूर्ण पाठ्य विवरण)" : "All 6 Rack Sub-Systems (Complete Text Specification)"}
            </h3>
            <p className="text-xs sm:text-sm text-[var(--text-muted)] mt-1">
              Screen reader friendly and optimized for low-bandwidth connections.
            </p>
          </div>

          <div className="space-y-8 divide-y divide-[var(--border-subdued)]">
            {RACK_PARTS.map((part, index) => {
              const Icon = getIcon(part.id);
              return (
                <div key={part.id} className={index > 0 ? "pt-8" : ""}>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-[var(--brand-forest)] text-white text-xs font-bold flex items-center justify-center font-mono">
                        0{index + 1}
                      </div>
                      <h4 className="text-lg sm:text-xl font-bold text-[var(--text-primary)]">
                        {language === "hi" ? part.name.hi : part.name.en}
                      </h4>
                    </div>
                    <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-[var(--bg-surface-subdued)] text-[var(--brand-leaf)] border border-[var(--border-subdued)] self-start sm:self-auto">
                      {language === "hi" ? part.badge.hi : part.badge.en}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start mt-4">
                    <div className="md:col-span-7 space-y-4">
                      <div>
                        <h5 className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)] mb-1">
                          {language === "hi" ? "क्या करता है:" : "What It Does:"}
                        </h5>
                        <p className="text-sm text-[var(--text-primary)] leading-relaxed">
                          {language === "hi" ? part.whatItDoes.hi : part.whatItDoes.en}
                        </p>
                      </div>

                      <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/25">
                        <h5 className="text-xs font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-300 mb-1">
                          {language === "hi" ? "रिकॉर्ड किया गया डेटा:" : "What Data It Records:"}
                        </h5>
                        <p className="text-xs sm:text-sm text-emerald-950 dark:text-emerald-100 font-medium">
                          {language === "hi" ? part.dataRecorded.hi : part.dataRecorded.en}
                        </p>
                      </div>
                    </div>

                    <div className="md:col-span-5 bg-[var(--bg-surface-subdued)] p-4 rounded-xl border border-[var(--border-subdued)]">
                      <h5 className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)] mb-2">
                        {language === "hi" ? "विनिर्देश सूची:" : "Specifications:"}
                      </h5>
                      <dl className="space-y-1.5 text-xs">
                        {part.specs.map((s, sIdx) => (
                          <div key={sIdx} className="flex justify-between py-1 border-b border-[var(--border-subdued)]/60 last:border-0">
                            <dt className="text-[var(--text-muted)]">{s.label}:</dt>
                            <dd className="font-mono font-semibold text-[var(--text-primary)]">{s.value}</dd>
                          </div>
                        ))}
                      </dl>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
