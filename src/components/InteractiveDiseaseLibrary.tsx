"use client";

import React, { useState, useRef, useEffect } from "react";
import Image from "next/image";
import gsap from "gsap";
import { Sparkles, CheckCircle2, ShieldCheck, Zap, AlertTriangle, ArrowRight } from "lucide-react";

interface CropDisease {
  id: string;
  crop: string;
  diseaseName: string;
  scientificName: string;
  imageSrc: string;
  confidenceMatch: string;
  detectionTime: string;
  symptoms: string;
  organicRemedy: string;
  preventionTip: string;
  severity: "High" | "Moderate" | "Low" | "Healthy";
}

const CROP_DISEASES: CropDisease[] = [
  {
    id: "tomato-blight",
    crop: "Tomato",
    diseaseName: "Late Blight",
    scientificName: "Phytophthora infestans",
    imageSrc: "/images/leaves/tomato_late_blight.png",
    confidenceMatch: "94.8%",
    detectionTime: "2.4s offline",
    symptoms: "Water-soaked irregular dark lesions on leaves, grayish-white mold under high humidity, rapid leaf collapse.",
    organicRemedy: "Apply copper soap bio-fungicide or Trichoderma harzianum foliar spray. Prune infected lower foliage immediately.",
    preventionTip: "Avoid overhead watering; ensure 2.5 ft spacing between vines for optimal air circulation.",
    severity: "High",
  },
  {
    id: "apple-scab",
    crop: "Apple",
    diseaseName: "Apple Scab",
    scientificName: "Venturia inaequalis",
    imageSrc: "/images/leaves/apple_scab.png",
    confidenceMatch: "96.2%",
    detectionTime: "2.1s offline",
    symptoms: "Olive-green to velvety dark brown lesions on the upper leaf surface, causing premature leaf drop and fruit blemishes.",
    organicRemedy: "Spray sulfur-based organic suspension or neem seed kernel extract (NSKE 5%) during early bud break.",
    preventionTip: "Rake and compost or destroy fallen orchard leaves in autumn to disrupt spore overwintering.",
    severity: "Moderate",
  },
  {
    id: "corn-rust",
    crop: "Maize / Corn",
    diseaseName: "Common Rust",
    scientificName: "Puccinia sorghi",
    imageSrc: "/images/leaves/corn_rust.png",
    confidenceMatch: "93.5%",
    detectionTime: "2.3s offline",
    symptoms: "Small, circular to elongate golden-brown to reddish-brown pustules scattered across both leaf surfaces.",
    organicRemedy: "Foliar application of Bacillus subtilis biological spray or 1% Bordeaux mixture at first symptom appearance.",
    preventionTip: "Select rust-resistant local cultivars and maintain balanced potassium in basal soil nutrients.",
    severity: "Moderate",
  },
  {
    id: "healthy-leaf",
    crop: "Healthy Baseline",
    diseaseName: "Zero Pathogen Detected",
    scientificName: "Normal Photosynthetic Tissue",
    imageSrc: "/images/leaves/healthy_leaf.png",
    confidenceMatch: "99.1%",
    detectionTime: "1.9s offline",
    symptoms: "Uniform chlorophyll distribution, crisp turgid leaf veins, no necrotic lesions or fungal sporulation.",
    organicRemedy: "No treatment required. Maintain standard organic compost tea or hydroponic nutrient balance.",
    preventionTip: "Routine preventative scouting once every 7 days during high humidity weather.",
    severity: "Healthy",
  },
];

export const InteractiveDiseaseLibrary: React.FC = () => {
  const [selectedCrop, setSelectedCrop] = useState<CropDisease>(CROP_DISEASES[0]);
  const detailCardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (detailCardRef.current) {
      gsap.fromTo(
        detailCardRef.current,
        { opacity: 0, y: 14, scale: 0.98 },
        { opacity: 1, y: 0, scale: 1, duration: 0.45, ease: "power2.out" }
      );
    }
  }, [selectedCrop]);

  return (
    <div className="w-full rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subdued)] p-6 sm:p-10 shadow-sm text-left">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--bg-surface-subdued)] border border-[var(--border-subdued)] text-xs font-bold text-[var(--brand-leaf)] mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Interactive Crop Disease Explorer</span>
          </div>
          <h3
            style={{ fontFamily: "'Bricolage Grotesque', Figtree, sans-serif" }}
            className="text-2xl sm:text-3xl font-display font-bold text-[var(--text-primary)]"
          >
            Detect 40+ Leaf Diseases Right on Your Phone
          </h3>
          <p className="mt-1.5 text-sm text-[var(--text-muted)] max-w-2xl">
            Select a crop specimen below to see how our offline diagnostic model isolates foliar pathogens and generates eco-friendly, certified organic treatments in seconds.
          </p>
        </div>

        <div className="flex items-center gap-2 self-start md:self-auto">
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 text-xs font-mono font-semibold">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            100% Offline Engine
          </span>
        </div>
      </div>

      {/* Crop Selector Tabs */}
      <div className="flex flex-wrap gap-2.5 pb-6 border-b border-[var(--border-subdued)] mb-8">
        {CROP_DISEASES.map((item) => {
          const isActive = selectedCrop.id === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setSelectedCrop(item)}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 flex items-center gap-2 cursor-pointer ${
                isActive
                  ? "bg-[var(--brand-forest)] text-white shadow-sm ring-2 ring-[var(--brand-forest)]/30"
                  : "bg-[var(--bg-surface-subdued)] text-[var(--text-muted)] hover:text-[var(--text-primary)] border border-[var(--border-subdued)]"
              }`}
            >
              <span>{item.crop}:</span>
              <span className={isActive ? "text-emerald-200" : "font-normal"}>{item.diseaseName}</span>
            </button>
          );
        })}
      </div>

      {/* Main Specimen Breakdown Card */}
      <div ref={detailCardRef} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left: Specimen Photo Showcase */}
        <div className="lg:col-span-5 flex flex-col items-center">
          <div className="relative w-full aspect-square rounded-2xl overflow-hidden border border-[var(--border-subdued)] bg-stone-900 shadow-md group">
            <Image
              src={selectedCrop.imageSrc}
              alt={`${selectedCrop.crop} - ${selectedCrop.diseaseName}`}
              fill
              sizes="(max-width: 768px) 100vw, 450px"
              className="object-contain p-4 transition-transform duration-500 group-hover:scale-105"
            />
            {/* Live diagnostic overlay tags */}
            <div className="absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-black/75 backdrop-blur-sm border border-white/20 text-white text-[11px] font-mono flex items-center gap-1.5">
              <Zap className="w-3 h-3 text-amber-400" />
              <span>{selectedCrop.detectionTime}</span>
            </div>
            <div className="absolute top-3 right-3 px-2.5 py-1 rounded-lg bg-emerald-600/90 text-white text-[11px] font-mono font-bold">
              {selectedCrop.confidenceMatch} Match
            </div>
            <div className="absolute bottom-3 left-3 right-3 px-3 py-1.5 rounded-lg bg-black/80 backdrop-blur-sm text-white text-[11px] flex justify-between items-center">
              <span className="font-mono text-white/70">Severity Level:</span>
              <span
                className={`font-bold ${
                  selectedCrop.severity === "High"
                    ? "text-rose-400"
                    : selectedCrop.severity === "Moderate"
                    ? "text-amber-400"
                    : "text-emerald-400"
                }`}
              >
                {selectedCrop.severity}
              </span>
            </div>
          </div>
          <p className="mt-2 text-xs text-[var(--text-muted)] text-center font-mono">
            Calibrated on high-resolution foliar pathology dataset
          </p>
        </div>

        {/* Right: Detailed Pathogen & Remedy Analysis */}
        <div className="lg:col-span-7 flex flex-col justify-between space-y-5">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs uppercase tracking-wider font-bold text-[var(--brand-leaf)]">
                {selectedCrop.crop} Health Profile
              </span>
            </div>
            <h4
              style={{ fontFamily: "'Bricolage Grotesque', Figtree, sans-serif" }}
              className="text-2xl sm:text-3xl font-display font-bold text-[var(--text-primary)]"
            >
              {selectedCrop.diseaseName}
            </h4>
            <p className="text-xs text-[var(--text-muted)] italic font-serif">
              Scientific Classification: {selectedCrop.scientificName}
            </p>
          </div>

          {/* Symptoms Box */}
          <div className="p-4 rounded-xl bg-[var(--bg-surface-subdued)] border border-[var(--border-subdued)]">
            <h5 className="text-xs font-bold uppercase tracking-wider text-[var(--text-primary)] mb-1 flex items-center gap-1.5">
              <AlertTriangle className="w-3.5 h-3.5 text-amber-500" />
              <span>Visible Foliar Symptoms</span>
            </h5>
            <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
              {selectedCrop.symptoms}
            </p>
          </div>

          {/* Organic Treatment Recipe Box */}
          <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/25">
            <h5 className="text-xs font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-300 mb-1 flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
              <span>Prakruty Organic Bio-Remedy</span>
            </h5>
            <p className="text-xs sm:text-sm text-emerald-950 dark:text-emerald-100 font-medium leading-relaxed">
              {selectedCrop.organicRemedy}
            </p>
          </div>

          {/* Cultural Prevention Practice */}
          <div className="text-xs text-[var(--text-muted)] flex items-start gap-2 pt-2 border-t border-[var(--border-subdued)]">
            <CheckCircle2 className="w-4 h-4 text-[var(--brand-leaf)] shrink-0 mt-0.5" />
            <span>
              <strong>Prevention Practice:</strong> {selectedCrop.preventionTip}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
