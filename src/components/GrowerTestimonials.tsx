"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Quote, MapPin, CheckCircle, ChevronLeft, ChevronRight, Star } from "lucide-react";

interface Testimonial {
  id: string;
  name: string;
  role: string;
  location: string;
  crop: string;
  imageSrc: string;
  headline: string;
  quote: string;
  metrics: { label: string; value: string }[];
}

const TESTIMONIALS: Testimonial[] = [
  {
    id: "ramesh-patil",
    name: "Ramesh Patil",
    role: "Tomato & Chilli Grower (4.5 Acres)",
    location: "Dindori, Nashik, Maharashtra",
    crop: "Determinate Tomatoes & Jwala Chillies",
    imageSrc: "/farmer_ramesh.jpg",
    headline: "“Detected Late Blight 4 days before it could wipe my crop.”",
    quote: "In Nashik, monsoons bring sudden heavy dampness. In previous years, late blight would silently destroy two acres before we realized what fungicide to purchase. With Prakruty on my basic Android phone, I took a picture of an early water-soaked leaf patch right in the field with zero network signal. In two seconds, it told me it was blight and suggested an organic copper spray. We saved 85% of our harvest.",
    metrics: [
      { label: "Diagnosis Speed", value: "2.4 seconds" },
      { label: "Crop Saved", value: "85% harvest" },
      { label: "Connectivity", value: "0 Signal (Offline)" },
    ],
  },
  {
    id: "sunita-deshmukh",
    name: "Sunita Deshmukh",
    role: "Polyhouse & Nursery Director",
    location: "Khed Shivapur, Pune, Maharashtra",
    crop: "Exotic Basil, Mint & Baby Spinach",
    imageSrc: "/farmer_sunita.jpg",
    headline: "“Zero chemical residues on our high-value organic culinary greens.”",
    quote: "Our cooperative supplies premium restaurants in Pune and Mumbai. We cannot afford synthetic chemical residues. Prakruty’s bio-remedies give us clear organic recipes using neem and biological cultures. The disease library has trained our women field scouts to identify powdery mildew and leaf curl on sight without waiting days for lab consultations.",
    metrics: [
      { label: "Chemical Reduction", value: "100% Organic" },
      { label: "Scout Accuracy", value: "96.4%" },
      { label: "Market Premium", value: "+28% Price" },
    ],
  },
  {
    id: "arvind-hegde",
    name: "Arvind Hegde",
    role: "Urban Terrace Hydroponic Grower",
    location: "Koramangala, Bengaluru, Karnataka",
    crop: "Butterhead Lettuce & Gourmet Greens",
    imageSrc: "/farmer_arvind.jpg",
    headline: "“Harvesting 70 heads of crisp lettuce every month with 95% less water.”",
    quote: "I set up two Prakruty vertical rack prototypes on my rooftop terrace. In Bengaluru’s unpredictable summer heat, open soil pots dry out in hours. The closed-loop hydroponic racks recirculate water automatically. The IoT sensor screen tells me exactly when EC or pH needs adjusting. I top up the water reservoir twice a month — it consumes less water than my household washing machine.",
    metrics: [
      { label: "Water Saved", value: "95% Recirculated" },
      { label: "Monthly Harvest", value: "72 heads" },
      { label: "Space Efficiency", value: "10x vs Soil" },
    ],
  },
];

export const GrowerTestimonials: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const current = TESTIMONIALS[currentIndex];

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? TESTIMONIALS.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === TESTIMONIALS.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="w-full text-left">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--bg-surface-subdued)] border border-[var(--border-subdued)] text-xs font-bold text-[var(--brand-leaf)] mb-2">
            <span>Verified Farmer Voices</span>
          </div>
          <h3
            style={{ fontFamily: "'Bricolage Grotesque', Figtree, sans-serif" }}
            className="text-2xl sm:text-4xl font-display font-bold text-[var(--text-primary)]"
          >
            Trusted in Indian Fields & Urban Terraces
          </h3>
          <p className="mt-2 text-sm sm:text-base text-[var(--text-muted)] max-w-2xl text-body-prose">
            Hear directly from the smallholder farmers, polyhouse horticulturists, and urban growers testing Prakruty in real-world soil and closed-loop setups.
          </p>
        </div>

        {/* Carousel Arrows */}
        <div className="flex items-center gap-2">
          <button
            onClick={handlePrev}
            aria-label="Previous testimonial"
            className="w-10 h-10 rounded-full border border-[var(--border-subdued)] bg-[var(--bg-surface)] hover:bg-[var(--bg-surface-subdued)] flex items-center justify-center text-[var(--text-primary)] transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={handleNext}
            aria-label="Next testimonial"
            className="w-10 h-10 rounded-full border border-[var(--border-subdued)] bg-[var(--bg-surface)] hover:bg-[var(--bg-surface-subdued)] flex items-center justify-center text-[var(--text-primary)] transition-colors cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Main Spotlight Testimonial Card */}
      <div className="rounded-3xl border border-[var(--border-subdued)] bg-[var(--bg-surface)] overflow-hidden shadow-sm">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          {/* Farmer Real Photograph */}
          <div className="lg:col-span-5 relative min-h-[340px] lg:min-h-[440px] bg-stone-900">
            <Image
              src={current.imageSrc}
              alt={`${current.name} - ${current.role}`}
              fill
              sizes="(max-width: 1024px) 100vw, 42vw"
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent lg:hidden" />
            <div className="absolute bottom-4 left-4 right-4 text-white lg:hidden">
              <p className="font-bold text-lg">{current.name}</p>
              <p className="text-xs text-white/80">{current.location}</p>
            </div>
          </div>

          {/* Testimonial Quote & Verified Metrics */}
          <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-between space-y-6">
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <div className="hidden lg:flex items-center gap-1.5 text-xs text-[var(--text-muted)] font-mono">
                  <MapPin className="w-3.5 h-3.5 text-[var(--brand-leaf)]" />
                  <span>{current.location}</span>
                </div>
                <div className="flex items-center gap-1 text-amber-500">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-500" />
                  ))}
                </div>
              </div>

              <h4
                style={{ fontFamily: "'Bricolage Grotesque', Figtree, sans-serif" }}
                className="text-xl sm:text-2xl font-bold text-[var(--text-primary)] mb-3 leading-snug"
              >
                {current.headline}
              </h4>

              <p className="text-sm sm:text-base text-[var(--text-muted)] leading-relaxed italic text-body-prose">
                {current.quote}
              </p>
            </div>

            {/* Farmer Identity & Metrics Footer */}
            <div className="pt-6 border-t border-[var(--border-subdued)]">
              <div className="hidden lg:block mb-4">
                <p className="font-bold text-base text-[var(--text-primary)]">{current.name}</p>
                <p className="text-xs text-[var(--brand-leaf)] font-medium">{current.role}</p>
                <p className="text-xs text-[var(--text-muted)] mt-0.5 font-mono">Cultivating: {current.crop}</p>
              </div>

              <div className="grid grid-cols-3 gap-2 sm:gap-3">
                {current.metrics.map((m, idx) => (
                  <div key={idx} className="p-3 rounded-xl bg-[var(--bg-surface-subdued)] border border-[var(--border-subdued)] text-center">
                    <p className="text-base sm:text-lg font-mono font-bold text-[var(--brand-forest)]">{m.value}</p>
                    <p className="text-[10px] sm:text-[11px] text-[var(--text-muted)] mt-0.5">{m.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 3 Farmer Thumbnails Navigation */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6">
        {TESTIMONIALS.map((t, idx) => {
          const isActive = idx === currentIndex;
          return (
            <button
              key={t.id}
              onClick={() => setCurrentIndex(idx)}
              className={`p-3.5 rounded-2xl border text-left flex items-center gap-3 transition-all duration-200 cursor-pointer ${
                isActive
                  ? "bg-[var(--bg-surface-subdued)] border-[var(--brand-leaf)] ring-2 ring-[var(--brand-leaf)]/20 shadow-xs"
                  : "bg-[var(--bg-surface)] border-[var(--border-subdued)] opacity-70 hover:opacity-100"
              }`}
            >
              <div className="relative w-12 h-12 rounded-xl overflow-hidden shrink-0 border border-[var(--border-subdued)]">
                <Image src={t.imageSrc} alt={t.name} fill sizes="48px" className="object-cover" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-bold text-[var(--text-primary)] truncate">{t.name}</p>
                <p className="text-[11px] text-[var(--text-muted)] truncate">{t.location.split(",")[0]}</p>
                <span className="text-[10px] font-mono text-[var(--brand-leaf)] font-semibold">
                  {t.crop.split("&")[0]}
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
