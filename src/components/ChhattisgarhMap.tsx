"use client";

import React, { useState } from "react";
import { useLanguage } from "./LanguageContext";
import { MapPin, Sprout, ShieldCheck, Database, Check } from "lucide-react";

export interface DistrictData {
  id: string;
  name: string;
  hindiName: string;
  zone: string;
  status: "active" | "field-trial" | "planned";
  crops: string[];
  sampleScansLogged: number;
  coordinates: { cx: number; cy: number };
}

export const CHHATTISGARH_DISTRICTS: DistrictData[] = [
  {
    id: "raipur",
    name: "Raipur",
    hindiName: "रायपुर",
    zone: "Central Plains",
    status: "active",
    crops: ["Vegetables (Tomato, Brinjal)", "Leafy Greens", "Paddy"],
    sampleScansLogged: 3420,
    coordinates: { cx: 215, cy: 220 }
  },
  {
    id: "durg",
    name: "Durg",
    hindiName: "दुर्ग",
    zone: "Shivnath Basin",
    status: "active",
    crops: ["Chili", "Tomato", "Pulses", "Floriculture"],
    sampleScansLogged: 2890,
    coordinates: { cx: 185, cy: 235 }
  },
  {
    id: "rajnandgaon",
    name: "Rajnandgaon",
    hindiName: "राजनंदगांव",
    zone: "Western Plateau",
    status: "active",
    crops: ["Soybean", "Paddy", "Maize"],
    sampleScansLogged: 1940,
    coordinates: { cx: 155, cy: 245 }
  },
  {
    id: "bilaspur",
    name: "Bilaspur",
    hindiName: "बिलासपुर",
    zone: "Northern Plains",
    status: "active",
    crops: ["Aromatic Rice", "Tomato", "Okra"],
    sampleScansLogged: 2150,
    coordinates: { cx: 225, cy: 165 }
  },
  {
    id: "dhamtari",
    name: "Dhamtari",
    hindiName: "धमतरी",
    zone: "Mahanadi Basin",
    status: "field-trial",
    crops: ["Paddy", "Vegetables", "Guava"],
    sampleScansLogged: 1420,
    coordinates: { cx: 215, cy: 265 }
  },
  {
    id: "bastar",
    name: "Bastar",
    hindiName: "बस्तर",
    zone: "Southern Plateau",
    status: "field-trial",
    crops: ["Millets (Kodo, Kutki)", "Indigenous Pulses"],
    sampleScansLogged: 980,
    coordinates: { cx: 205, cy: 345 }
  },
  {
    id: "surguja",
    name: "Surguja",
    hindiName: "सरगुजा",
    zone: "Northern Hills",
    status: "planned",
    crops: ["Maize", "Potato", "Pulses"],
    sampleScansLogged: 320,
    coordinates: { cx: 235, cy: 95 }
  }
];

interface ChhattisgarhMapProps {
  compact?: boolean;
  className?: string;
  onDistrictSelect?: (district: DistrictData) => void;
}

export const ChhattisgarhMap: React.FC<ChhattisgarhMapProps> = ({
  compact = false,
  className = "",
  onDistrictSelect
}) => {
  const { language } = useLanguage();
  const [selectedDistrictId, setSelectedDistrictId] = useState<string>("raipur");

  const selectedDistrict =
    CHHATTISGARH_DISTRICTS.find((d) => d.id === selectedDistrictId) || CHHATTISGARH_DISTRICTS[0];

  const handleSelect = (district: DistrictData) => {
    setSelectedDistrictId(district.id);
    if (onDistrictSelect) {
      onDistrictSelect(district);
    }
  };

  return (
    <div className={`w-full ${className}`}>
      <div className={`grid grid-cols-1 ${compact ? "md:grid-cols-12 gap-6" : "lg:grid-cols-12 gap-8"} items-center`}>
        {/* Map SVG Column */}
        <div className={compact ? "md:col-span-5" : "lg:col-span-6"}>
          <div className="relative w-full aspect-[3/4] max-h-[460px] bg-[var(--bg-surface-subdued)] border border-[var(--border-subdued)] rounded-3xl p-4 flex items-center justify-center shadow-xs overflow-hidden">
            {/* Background Map Grid & State Silhouette */}
            <svg
              viewBox="0 0 360 440"
              className="w-full h-full select-none"
              role="img"
              aria-label="Geographic map of Chhattisgarh displaying agricultural data collection districts"
            >
              <defs>
                <linearGradient id="chhattisgarhFill" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="var(--brand-leaf)" stopOpacity="0.12" />
                  <stop offset="100%" stopColor="var(--brand-forest)" stopOpacity="0.22" />
                </linearGradient>
                <filter id="mapShadow" x="-10%" y="-10%" width="120%" height="120%">
                  <feDropShadow dx="0" dy="4" stdDeviation="6" floodOpacity="0.1" />
                </filter>
              </defs>

              {/* Stylized SVG Boundary of Chhattisgarh */}
              <path
                d="M 210 40 
                   C 240 50, 270 70, 280 100
                   C 290 130, 260 160, 265 190
                   C 270 220, 290 230, 275 260
                   C 260 290, 250 310, 240 340
                   C 230 370, 220 400, 195 420
                   C 175 400, 160 370, 165 330
                   C 170 300, 150 280, 140 260
                   C 130 240, 145 210, 150 190
                   C 155 170, 140 140, 160 110
                   C 180 80, 190 50, 210 40 Z"
                fill="url(#chhattisgarhFill)"
                stroke="var(--brand-leaf)"
                strokeWidth="2"
                strokeDasharray="4 2"
                filter="url(#mapShadow)"
                className="transition-all duration-300"
              />

              {/* Regional Agro-Climatic Zone Labels in SVG */}
              <text x="210" y="80" fill="var(--text-muted)" fontSize="9" fontFamily="monospace" textAnchor="middle" opacity="0.6">
                NORTHERN HILLS
              </text>
              <text x="215" y="200" fill="var(--brand-leaf)" fontSize="10" fontFamily="sans-serif" fontWeight="bold" textAnchor="middle" opacity="0.8">
                CHHATTISGARH PLAINS
              </text>
              <text x="205" y="380" fill="var(--text-muted)" fontSize="9" fontFamily="monospace" textAnchor="middle" opacity="0.6">
                BASTAR PLATEAU
              </text>

              {/* District Connection Network Lines */}
              <polyline
                points="235,95 225,165 215,220 185,235 155,245 215,265 205,345"
                fill="none"
                stroke="var(--brand-leaf)"
                strokeWidth="1.2"
                strokeDasharray="3 3"
                opacity="0.4"
              />

              {/* District Pin Nodes */}
              {CHHATTISGARH_DISTRICTS.map((district) => {
                const isSelected = selectedDistrictId === district.id;
                const { cx, cy } = district.coordinates;
                return (
                  <g
                    key={district.id}
                    className="cursor-pointer focus:outline-none"
                    tabIndex={0}
                    role="button"
                    aria-label={`Select district ${district.name}`}
                    aria-pressed={isSelected}
                    onClick={() => handleSelect(district)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        handleSelect(district);
                      }
                    }}
                  >
                    {/* Pulsing ring for selected district */}
                    {isSelected && (
                      <circle
                        cx={cx}
                        cy={cy}
                        r="14"
                        fill="none"
                        stroke="var(--brand-sprout)"
                        strokeWidth="2"
                        className="animate-ping"
                      />
                    )}
                    {/* Pin Outer Circle */}
                    <circle
                      cx={cx}
                      cy={cy}
                      r={isSelected ? "9" : "6"}
                      className={`transition-all duration-200 ${
                        isSelected
                          ? "fill-[var(--brand-forest)] stroke-white stroke-2"
                          : district.status === "active"
                          ? "fill-[var(--brand-leaf)] stroke-[var(--bg-surface)] stroke-1.5 hover:scale-125"
                          : "fill-amber-600 stroke-[var(--bg-surface)] stroke-1.5"
                      }`}
                    />
                    {/* District Name Label */}
                    <text
                      x={cx + 12}
                      y={cy + 4}
                      fill="var(--text-primary)"
                      fontSize={isSelected ? "11" : "9.5"}
                      fontFamily="sans-serif"
                      fontWeight={isSelected ? "bold" : "600"}
                      className="transition-colors pointer-events-none drop-shadow-sm"
                    >
                      {language === "hi" ? district.hindiName : district.name}
                    </text>
                  </g>
                );
              })}
            </svg>

            {/* Map Legend at bottom corner */}
            <div className="absolute bottom-3 left-3 bg-[var(--bg-surface)]/90 backdrop-blur-sm border border-[var(--border-subdued)] rounded-xl px-2.5 py-1.5 text-[10px] text-[var(--text-muted)] flex items-center gap-3">
              <span className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-[var(--brand-leaf)]" />
                <span>Active Station</span>
              </span>
              <span className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-amber-600" />
                <span>Field Trial</span>
              </span>
            </div>
          </div>
        </div>

        {/* District Detail Card Column */}
        <div className={compact ? "md:col-span-7" : "lg:col-span-6"}>
          <div className="p-6 sm:p-8 rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subdued)] shadow-sm text-left">
            <div className="flex items-center justify-between gap-2 mb-3">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-bold bg-[var(--bg-surface-subdued)] text-[var(--brand-leaf)] border border-[var(--border-subdued)]">
                <MapPin className="w-3.5 h-3.5" />
                <span>{selectedDistrict.zone}</span>
              </span>
              <span className="text-xs font-mono text-[var(--brand-leaf)] font-bold uppercase tracking-wider">
                {selectedDistrict.status === "active"
                  ? (language === "hi" ? "सक्रिय स्टेशन" : "Active Station")
                  : (language === "hi" ? "फील्ड ट्रायल" : "Trial Stage")}
              </span>
            </div>

            <h3
              style={{ fontFamily: "'Bricolage Grotesque', Figtree, sans-serif" }}
              className="text-2xl sm:text-3xl font-display font-bold text-[var(--text-primary)] mb-2"
            >
              {language === "hi" ? selectedDistrict.hindiName : selectedDistrict.name}
            </h3>

            <p className="text-xs sm:text-sm text-[var(--text-muted)] mb-5">
              {language === "hi"
                ? "छत्तीसगढ़ कृषि सर्वेक्षण एवं ऑन-डिवाइस रोग निदान पायलट क्लस्टर।"
                : "Chhattisgarh regional agricultural field testing & foliar surveillance cluster."}
            </p>

            {/* Key Crops in this District */}
            <div className="mb-5">
              <span className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)] block mb-2">
                {language === "hi" ? "प्रमुख फसलें एवं सर्वेक्षण किस्में:" : "Target Crops in District:"}
              </span>
              <div className="flex flex-wrap gap-2">
                {selectedDistrict.crops.map((crop, cIdx) => (
                  <span
                    key={cIdx}
                    className="inline-flex items-center gap-1 px-3 py-1 rounded-lg text-xs font-semibold bg-[var(--bg-surface-subdued)] text-[var(--text-primary)] border border-[var(--border-subdued)]"
                  >
                    <Sprout className="w-3 h-3 text-[var(--brand-leaf)]" />
                    <span>{crop}</span>
                  </span>
                ))}
              </div>
            </div>

            {/* Validated Scans Stat */}
            <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/25 flex items-center justify-between mb-6">
              <div>
                <span className="text-[11px] font-mono uppercase text-emerald-800 dark:text-emerald-300 font-bold block">
                  {language === "hi" ? "सत्यापित लीफ स्कैन" : "Validated Leaf Scans"}
                </span>
                <span className="text-2xl font-mono font-bold text-emerald-950 dark:text-emerald-100">
                  {selectedDistrict.sampleScansLogged.toLocaleString()}+
                </span>
              </div>
              <div className="text-right">
                <span className="text-[11px] text-emerald-800 dark:text-emerald-300 font-medium block">
                  100% Offline Edge Scans
                </span>
                <span className="text-[10px] text-emerald-700/80 dark:text-emerald-400/80 font-mono">
                  Consent-opted
                </span>
              </div>
            </div>

            {/* Quick District Selector Buttons */}
            <div className="pt-3 border-t border-[var(--border-subdued)]">
              <span className="text-[11px] font-mono text-[var(--text-muted)] uppercase block mb-2">
                {language === "hi" ? "जिला चुनें:" : "Select District:"}
              </span>
              <div className="flex flex-wrap gap-1.5">
                {CHHATTISGARH_DISTRICTS.map((d) => (
                  <button
                    key={d.id}
                    type="button"
                    onClick={() => handleSelect(d)}
                    className={`px-2.5 py-1 rounded-md text-xs font-semibold transition-all cursor-pointer ${
                      selectedDistrictId === d.id
                        ? "bg-[var(--brand-forest)] text-white shadow-xs"
                        : "bg-[var(--bg-surface-subdued)] text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                    }`}
                  >
                    {language === "hi" ? d.hindiName : d.name}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
