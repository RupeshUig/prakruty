"use client";

import React from "react";
import Image from "next/image";
import { WifiOff, SunMedium, Volume2, ShieldCheck, CheckCircle2 } from "lucide-react";

interface Pillar {
  id: string;
  title: string;
  badge: string;
  desc: string;
  imageSrc: string;
  icon: any;
  bullet1: string;
  bullet2: string;
}

const PILLARS: Pillar[] = [
  {
    id: "offline-engine",
    title: "100% Local Phone Processing",
    badge: "Zero Mobile Data Needed",
    desc: "Our plant diagnosis model is compressed into a compact 14 megabyte package that lives directly in your phone storage. You can scan leaves in remote valleys, interior farm tracks, or basement racks without a single cellular tower signal.",
    imageSrc: "/field_trial.jpg",
    icon: WifiOff,
    bullet1: "Diagnosis computes locally in 2.4 seconds",
    bullet2: "Zero phone data charges or upload delays",
  },
  {
    id: "lighting-calibration",
    title: "Daylight Color Balancing",
    badge: "Field-Ready Vision",
    desc: "Natural farm sunlight changes constantly from harsh midday glare to monsoon cloud shadows. Our camera software automatically normalizes lighting, shadows, and angle to focus exclusively on plant pathology veins.",
    imageSrc: "/hero_photo.jpg",
    icon: SunMedium,
    bullet1: "Filters out dust, glare, and harsh shadows",
    bullet2: "Calibrated on 40+ Indian crop varieties",
  },
  {
    id: "vernacular-audio",
    title: "Spoken Vernacular Voice Advice",
    badge: "Accessible for All Farmers",
    desc: "Not every farmer wants to read small technical text on a smartphone screen. With one tap, Prakruty reads the disease diagnosis and bio-spray preparation recipe aloud in Hindi, Marathi, Kannada, or English.",
    imageSrc: "/farmer_coop.jpg",
    icon: Volume2,
    bullet1: "Listen to exact spray dilution ratios in regional language",
    bullet2: "Zero complex chemical terminology or jargon",
  },
  {
    id: "climate-isolated",
    title: "Climate-Isolated Hydroponic Racks",
    badge: "Weather-Proof Farming",
    desc: "Unseasonal hailstorms, 44°C summer heatwaves, and drought now threaten traditional open fields every year. Our vertical racks protect crops inside controlled microclimates, giving reliable harvests 365 days a year.",
    imageSrc: "/rack_sensors.jpg",
    icon: ShieldCheck,
    bullet1: "Reuses 95% of water inside closed loop",
    bullet2: "Stackable for rooftop terraces, shipping containers, and sheds",
  },
];

export const TechnologyPillars: React.FC = () => {
  return (
    <div className="w-full text-left">
      <div className="mb-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--bg-surface-subdued)] border border-[var(--border-subdued)] text-xs font-bold text-[var(--brand-leaf)] mb-2">
          <span>Engineered for Real Indian Conditions</span>
        </div>
        <h3
          style={{ fontFamily: "'Bricolage Grotesque', Figtree, sans-serif" }}
          className="text-2xl sm:text-4xl font-display font-bold text-[var(--text-primary)]"
        >
          Technology Built for the Field, Not the Lab
        </h3>
        <p className="mt-2 text-sm sm:text-base text-[var(--text-muted)] max-w-2xl text-body-prose">
          We eliminated unnecessary complexity. Here is how our hardware and on-device diagnosis solve practical challenges faced by growers every day.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {PILLARS.map((pillar) => {
          const Icon = pillar.icon;
          return (
            <div
              key={pillar.id}
              className="rounded-3xl border border-[var(--border-subdued)] bg-[var(--bg-surface)] p-6 sm:p-8 flex flex-col justify-between shadow-xs hover:border-[var(--brand-leaf)]/40 transition-all duration-300"
            >
              <div>
                {/* Photo Header */}
                <div className="relative w-full aspect-[16/9] rounded-2xl overflow-hidden mb-5 border border-[var(--border-subdued)] bg-stone-900">
                  <Image
                    src={pillar.imageSrc}
                    alt={pillar.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover"
                  />
                  <div className="absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-black/80 backdrop-blur-xs text-[11px] text-white font-mono flex items-center gap-1.5">
                    <Icon className="w-3.5 h-3.5 text-emerald-400" />
                    <span>{pillar.badge}</span>
                  </div>
                </div>

                <h4
                  style={{ fontFamily: "'Bricolage Grotesque', Figtree, sans-serif" }}
                  className="text-xl sm:text-2xl font-bold text-[var(--text-primary)] mb-2.5"
                >
                  {pillar.title}
                </h4>

                <p className="text-sm text-[var(--text-muted)] leading-relaxed mb-6 text-body-prose">
                  {pillar.desc}
                </p>
              </div>

              <div className="space-y-2 pt-4 border-t border-[var(--border-subdued)] text-xs text-[var(--text-primary)]">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[var(--brand-leaf)] shrink-0" />
                  <span>{pillar.bullet1}</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[var(--brand-leaf)] shrink-0" />
                  <span>{pillar.bullet2}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
