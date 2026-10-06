"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { Camera, ShieldCheck, Sprout, ShoppingBag, ArrowRight } from "lucide-react";

interface JourneyStep {
  step: string;
  day: string;
  title: string;
  desc: string;
  imageSrc: string;
  caption: string;
  metrics: string;
}

const JOURNEY_STEPS: JourneyStep[] = [
  {
    step: "01",
    day: "Day 1 to 14",
    title: "Nursery Setup & Germination",
    desc: "Crops germinate in rockwool or cocopeat plugs with balanced nutrient misting. Seedling leaf baselines are recorded in the app to establish healthy chlorophyll pigmentation profiles.",
    imageSrc: "/terrace_garden.jpg",
    caption: "Controlled vertical rack seeding on terrace testbed",
    metrics: "100% germination rate · 0 chemical fungicides",
  },
  {
    step: "02",
    day: "Day 15 to 30",
    title: "Routine In-Field Foliar Scouting",
    desc: "Growers walk rows or inspect rack tiers. As humidity or ambient temperature swings, a quick leaf photograph isolates microscopic foliar lesions before fungal spore colonies multiply.",
    imageSrc: "/field_trial.jpg",
    caption: "Morning leaf scouting in Nashik tomato field",
    metrics: "Natural daylight · 2.4s offline detection",
  },
  {
    step: "03",
    day: "Day 31 to 40",
    title: "Targeted Organic Bio-Treatment",
    desc: "If powdery mildew, late blight, or leaf curl is detected, Prakruty outputs safe bio-fungicide dilutions like copper soap, neem oil, or Trichoderma. Treatment costs up to 70% less than toxic synthetic sprays.",
    imageSrc: "/farmer_ramesh.jpg",
    caption: "Early bio-remedy intervention saving tomato vines",
    metrics: "Zero groundwater contamination · Safe for pollinators",
  },
  {
    step: "04",
    day: "Day 45+",
    title: "Residue-Free Bountiful Harvest",
    desc: "Healthy, vibrant vegetables are harvested at peak nutritional maturity. Produce qualifies for certified chemical residue-free markets, securing up to 25–40% price premiums at local mandis and urban co-ops.",
    imageSrc: "/farmer_sunita.jpg",
    caption: "Pesticide-free leafy greens and herbs ready for market",
    metrics: "10x yield density · 95% water recycled",
  },
];

export const GrowerJourneyTimeline: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setHasAnimated(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAnimated) {
            setHasAnimated(true);
            const cards = container.querySelectorAll(".timeline-card");
            if (cards.length) {
              gsap.fromTo(
                cards,
                { opacity: 0, y: 28 },
                {
                  opacity: 1,
                  y: 0,
                  duration: 0.65,
                  stagger: 0.12,
                  ease: "power2.out",
                }
              );
            }
            observer.unobserve(container);
          }
        });
      },
      { rootMargin: "0px 0px -40px 0px", threshold: 0.1 }
    );

    observer.observe(container);

    return () => observer.disconnect();
  }, [hasAnimated]);

  return (
    <div ref={containerRef} className="w-full text-left">
      <div className="mb-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--bg-surface-subdued)] border border-[var(--border-subdued)] text-xs font-bold text-[var(--brand-leaf)] mb-2">
          <Sprout className="w-3.5 h-3.5" />
          <span>Complete Seasonal Lifecycle</span>
        </div>
        <h3
          style={{ fontFamily: "'Bricolage Grotesque', Figtree, sans-serif" }}
          className="text-2xl sm:text-4xl font-display font-bold text-[var(--text-primary)]"
        >
          A Season with Prakruty: From Seed to Harvest
        </h3>
        <p className="mt-2 text-sm sm:text-base text-[var(--text-muted)] max-w-2xl text-body-prose">
          Follow the practical seasonal journey of an Indian grower using our offline phone diagnosis and closed-loop racks to protect yields and eliminate synthetic pesticide runoff.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {JOURNEY_STEPS.map((step) => (
          <div
            key={step.step}
            className="timeline-card rounded-2xl border border-[var(--border-subdued)] bg-[var(--bg-surface)] p-5 flex flex-col justify-between shadow-xs hover:border-[var(--brand-leaf)]/50 transition-all duration-300 group"
          >
            <div>
              {/* Photo Showcase */}
              <div className="relative w-full aspect-[4/3] rounded-xl overflow-hidden mb-4 border border-[var(--border-subdued)] bg-stone-900">
                <Image
                  src={step.imageSrc}
                  alt={step.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute top-2 left-2 px-2 py-0.5 rounded bg-black/80 backdrop-blur-xs text-[10px] text-white font-mono">
                  {step.day}
                </div>
                <div className="absolute bottom-2 right-2 w-6 h-6 rounded-full bg-[var(--brand-forest)] text-white text-xs font-bold flex items-center justify-center font-mono">
                  {step.step}
                </div>
              </div>

              <h4 className="text-base font-bold text-[var(--text-primary)] mb-1.5 group-hover:text-[var(--brand-leaf)] transition-colors">
                {step.title}
              </h4>
              <p className="text-xs text-[var(--text-muted)] leading-relaxed text-body-prose">
                {step.desc}
              </p>
            </div>

            <div className="mt-4 pt-3 border-t border-[var(--border-subdued)] text-[11px] font-mono text-[var(--brand-leaf)]">
              {step.metrics}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
