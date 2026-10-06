"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { useLanguage } from "@/components/LanguageContext";
import { ABOUT_CONFIG } from "@/data/aboutConfig";
import { ChhattisgarhMap } from "@/components/ChhattisgarhMap";
import { ImageSlot } from "@/components/ImageSlot";
import {
  MapPin,
  Database,
  ArrowRight,
  Sprout,
  CheckCircle2,
  Users2,
  ShieldCheck,
  Cpu,
  Layers,
  Sparkles
} from "lucide-react";

/**
 * =========================================================================================
 * TO CONFIRM WITH CLIENT:
 * 1. Where the headline "Engineered for Real Indian Conditions / Technology Built for the
 *    Field, Not the Lab" should live (currently configured on the About page hero).
 * 2. Final list of Chhattisgarh districts and active crop varieties [client to supply].
 * 3. Spelling: Always verify "Chhattisgarh".
 * =========================================================================================
 */

export default function AboutPage() {
  const { language } = useLanguage();
  const {
    provisionalHero,
    firstSection,
    chhattisgarhSection,
    originStory,
    missionVision,
    values,
    team,
    closingCta
  } = ABOUT_CONFIG;

  return (
    <div className="flex flex-col gap-24 sm:gap-32 py-12 pb-28 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full text-left">
      {/* =========================================================================
          HERO HEADLINE (PROVISIONAL, pending client decision)
          Configured in aboutConfig.ts:
          "Engineered for Real Indian Conditions"
          Supporting line: "Technology Built for the Field, Not the Lab"
         ========================================================================= */}
      <section className="max-w-4xl">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--bg-surface-subdued)] border border-[var(--border-subdued)] text-xs font-bold text-[var(--brand-leaf)] mb-4">
          <Database className="w-3.5 h-3.5" />
          <span>{language === "hi" ? "हमारे बारे में" : "About Prakruty Agri-Tech"}</span>
        </div>

        {/* PROVISIONAL HERO HEADLINE */}
        <h1
          style={{ fontFamily: "'Bricolage Grotesque', Figtree, sans-serif" }}
          className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold text-[var(--text-primary)] tracking-tight leading-[1.15]"
        >
          {language === "hi" ? provisionalHero.headline.hi : provisionalHero.headline.en}
        </h1>

        {/* Supporting Line */}
        <p className="mt-4 text-xl sm:text-2xl font-display font-medium text-[var(--brand-leaf)]">
          {language === "hi" ? provisionalHero.supportingLine.hi : provisionalHero.supportingLine.en}
        </p>

        {/* Client Confirmation Code Note */}
        <p className="mt-2 text-[11px] font-mono text-[var(--text-muted)] opacity-70">
          /* {provisionalHero.clientConfirmationNote} */
        </p>
      </section>

      {/* =========================================================================
          FIRST SECTION: "We are a data-driven company."
          In two or three plain sentences: Prakruty collects and analyses agricultural
          data from farms across Chhattisgarh, and every part of our operation runs there.
         ========================================================================= */}
      <section className="p-8 sm:p-12 rounded-3xl bg-[var(--bg-surface-subdued)] border border-[var(--border-subdued)] shadow-sm">
        <div className="max-w-3xl">
          <h2
            style={{ fontFamily: "'Bricolage Grotesque', Figtree, sans-serif" }}
            className="text-2xl sm:text-3xl font-display font-bold text-[var(--text-primary)] mb-4"
          >
            {language === "hi" ? firstSection.title.hi : firstSection.title.en}
          </h2>
          <div className="space-y-4 text-base sm:text-lg text-[var(--text-muted)] text-body-prose leading-relaxed">
            <p className="font-medium text-[var(--text-primary)]">
              {language === "hi" ? firstSection.p1.hi : firstSection.p1.en}
            </p>
            <p>
              {language === "hi" ? firstSection.p2.hi : firstSection.p2.en}
            </p>
          </div>
        </div>
      </section>

      {/* =========================================================================
          CHHATTISGARH SECTION
          - A small map
          - The districts and crops we work in [client to supply]
          - Why we chose to build here
         ========================================================================= */}
      <section className="pt-8 border-t border-[var(--border-subdued)]">
        <div className="max-w-3xl mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--bg-surface-subdued)] border border-[var(--border-subdued)] text-xs font-bold text-[var(--brand-leaf)] mb-2">
            <MapPin className="w-3.5 h-3.5" />
            <span>{language === "hi" ? chhattisgarhSection.badge.hi : chhattisgarhSection.badge.en}</span>
          </div>
          <h2
            style={{ fontFamily: "'Bricolage Grotesque', Figtree, sans-serif" }}
            className="text-3xl sm:text-4xl font-display font-bold text-[var(--text-primary)]"
          >
            {language === "hi" ? chhattisgarhSection.title.hi : chhattisgarhSection.title.en}
          </h2>
          <p className="mt-2 text-sm sm:text-base text-[var(--text-muted)] text-body-prose">
            {language === "hi" ? chhattisgarhSection.whyHereDescription.hi : chhattisgarhSection.whyHereDescription.en}
          </p>
        </div>

        {/* Embedded Interactive Chhattisgarh Map Component */}
        <div className="mb-12">
          <ChhattisgarhMap compact={true} />
        </div>

        {/* Districts and Crops Grid [Client to supply note included] */}
        <div>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
            <h3 className="text-xl font-bold text-[var(--text-primary)]">
              Active Regional Clusters & Field Stations
            </h3>
            <span className="text-xs font-mono text-[var(--brand-leaf)]">
              {chhattisgarhSection.districtsNote}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {chhattisgarhSection.districtsList.map((district, idx) => (
              <div
                key={idx}
                className="p-5 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subdued)] shadow-xs flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-bold text-base text-[var(--text-primary)]">
                      {district.name}
                    </h4>
                    <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-[var(--bg-surface-subdued)] text-[var(--brand-leaf)] font-bold">
                      {district.zone}
                    </span>
                  </div>
                  <div className="space-y-1 mb-4">
                    <span className="text-[11px] font-bold uppercase text-[var(--text-muted)] block">
                      Target Crops:
                    </span>
                    <p className="text-xs text-[var(--text-primary)]">
                      {district.crops.join(" · ")}
                    </p>
                  </div>
                </div>
                <div className="pt-3 border-t border-[var(--border-subdued)] text-[11px] font-mono text-[var(--brand-forest)] font-medium">
                  Status: {district.status}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          ORIGIN STORY
          Started on a terrace, building simple vision classifiers for kitchen gardens,
          now building tools used by growers.
         ========================================================================= */}
      <section className="pt-8 border-t border-[var(--border-subdued)]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <span className="text-xs font-mono font-bold text-[var(--brand-leaf)] uppercase tracking-wider block mb-2">
              FOUNDING STORY
            </span>
            <h2
              style={{ fontFamily: "'Bricolage Grotesque', Figtree, sans-serif" }}
              className="text-3xl sm:text-4xl font-display font-bold text-[var(--text-primary)] mb-6"
            >
              {language === "hi" ? originStory.title.hi : originStory.title.en}
            </h2>
            <div className="space-y-4 text-base text-[var(--text-muted)] text-body-prose leading-relaxed">
              <p>{language === "hi" ? originStory.p1.hi : originStory.p1.en}</p>
              <p>{language === "hi" ? originStory.p2.hi : originStory.p2.en}</p>
              <p>{language === "hi" ? originStory.p3.hi : originStory.p3.en}</p>
            </div>
          </div>

          <div className="lg:col-span-5 grid grid-cols-1 gap-4">
            <ImageSlot
              src="/terrace_garden.jpg"
              alt="Early terrace garden testbed"
              label="Original Rooftop Terrace Testbed (2024)"
              aspectRatio="4/3"
              recommendedResolution="1200x900px JPG"
            />
            <ImageSlot
              src="/farmer_coop.jpg"
              alt="Co-designing models with farmers"
              label="Early Participatory Trials with Local Growers"
              aspectRatio="4/3"
              recommendedResolution="1200x900px JPG"
            />
          </div>
        </div>
      </section>

      {/* =========================================================================
          MISSION AND VISION IN PLAIN WORDS (NO JARGON)
         ========================================================================= */}
      <section className="pt-8 border-t border-[var(--border-subdued)]">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Mission */}
          <div className="p-8 rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subdued)] shadow-sm">
            <span className="text-xs font-mono font-bold text-[var(--brand-leaf)] uppercase tracking-wider block mb-2">
              OUR PURPOSE
            </span>
            <h2
              style={{ fontFamily: "'Bricolage Grotesque', Figtree, sans-serif" }}
              className="text-2xl sm:text-3xl font-display font-bold text-[var(--text-primary)] mb-3"
            >
              {language === "hi" ? missionVision.missionTitle.hi : missionVision.missionTitle.en}
            </h2>
            <p className="text-base text-[var(--text-muted)] text-body-prose leading-relaxed">
              {language === "hi" ? missionVision.missionText.hi : missionVision.missionText.en}
            </p>
          </div>

          {/* Vision */}
          <div className="p-8 rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subdued)] shadow-sm">
            <span className="text-xs font-mono font-bold text-[var(--brand-leaf)] uppercase tracking-wider block mb-2">
              OUR HORIZON
            </span>
            <h2
              style={{ fontFamily: "'Bricolage Grotesque', Figtree, sans-serif" }}
              className="text-2xl sm:text-3xl font-display font-bold text-[var(--text-primary)] mb-3"
            >
              {language === "hi" ? missionVision.visionTitle.hi : missionVision.visionTitle.en}
            </h2>
            <p className="text-base text-[var(--text-muted)] text-body-prose leading-relaxed">
              {language === "hi" ? missionVision.visionText.hi : missionVision.visionText.en}
            </p>
          </div>
        </div>
      </section>

      {/* =========================================================================
          VALUES AS A SIMPLE LIST
          1. Ecological integrity
          2. Practical on-device intelligence that works without stable internet
          3. Co-designing with farmers
          4. Responsible data use
         ========================================================================= */}
      <section className="pt-8 border-t border-[var(--border-subdued)]">
        <div className="max-w-3xl mb-8">
          <span className="text-xs font-mono font-bold text-[var(--brand-leaf)] uppercase tracking-wider block mb-1">
            CORE PRINCIPLES
          </span>
          <h2
            style={{ fontFamily: "'Bricolage Grotesque', Figtree, sans-serif" }}
            className="text-3xl sm:text-4xl font-display font-bold text-[var(--text-primary)]"
          >
            {language === "hi" ? "हमारे चार मार्गदर्शक मूल्य" : "Our Values"}
          </h2>
          <p className="mt-2 text-sm sm:text-base text-[var(--text-muted)] text-body-prose">
            The four clear standards that determine how we write code, test hardware, and partner with rural communities.
          </p>
        </div>

        {/* Simple, clear vertical list format as requested */}
        <div className="divide-y divide-[var(--border-subdued)] border-y border-[var(--border-subdued)]">
          {values.map((val, idx) => (
            <div key={idx} className="py-8 grid grid-cols-1 md:grid-cols-12 gap-4 items-start">
              <div className="md:col-span-4">
                <span className="text-xs font-mono font-bold text-[var(--brand-leaf)]">
                  {val.num} // VALUE
                </span>
                <h3 className="text-xl font-bold text-[var(--text-primary)] mt-1">
                  {language === "hi" ? val.title.hi : val.title.en}
                </h3>
              </div>
              <div className="md:col-span-8 text-sm sm:text-base text-[var(--text-muted)] text-body-prose leading-relaxed">
                {language === "hi" ? val.desc.hi : val.desc.en}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* =========================================================================
          TEAM WITH REAL PHOTO SLOTS
         ========================================================================= */}
      <section className="pt-8 border-t border-[var(--border-subdued)]">
        <div className="max-w-3xl mb-12">
          <span className="text-xs font-mono font-bold text-[var(--brand-leaf)] uppercase tracking-wider block mb-1">
            PEOPLE IN THE FIELD
          </span>
          <h2
            style={{ fontFamily: "'Bricolage Grotesque', Figtree, sans-serif" }}
            className="text-3xl sm:text-4xl font-display font-bold text-[var(--text-primary)]"
          >
            {language === "hi" ? "हमारी टीम" : "The Core Team"}
          </h2>
          <p className="mt-2 text-sm sm:text-base text-[var(--text-muted)] text-body-prose">
            Agronomists, hardware builders, and edge AI engineers with boots in Chhattisgarh dirt.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {team.map((member, idx) => (
            <div key={idx} className="flex flex-col">
              <ImageSlot
                src={member.imageSrc}
                alt={`Portrait of ${member.name}`}
                label={member.photoSlotLabel}
                aspectRatio="1/1"
                recommendedResolution="600x600px Portrait Photo"
                className="mb-4"
              />
              <h3 className="text-lg font-bold text-[var(--text-primary)]">
                {member.name}
              </h3>
              <p className="text-xs font-semibold text-[var(--brand-leaf)] mb-2">
                {language === "hi" ? member.role.hi : member.role.en}
              </p>
              <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                {language === "hi" ? member.background.hi : member.background.en}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* =========================================================================
          CLOSING CALL TO ACTION
          "Talk to us about data" and "Join the app waitlist"
         ========================================================================= */}
      <section className="pt-8">
        <div className="p-8 sm:p-12 rounded-3xl bg-[var(--bg-surface-subdued)] border border-[var(--border-subdued)] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 shadow-sm">
          <div className="max-w-2xl">
            <h3
              style={{ fontFamily: "'Bricolage Grotesque', Figtree, sans-serif" }}
              className="text-2xl sm:text-3xl font-display font-bold text-[var(--text-primary)]"
            >
              {language === "hi" ? closingCta.title.hi : closingCta.title.en}
            </h3>
            <p className="mt-2 text-sm text-[var(--text-muted)]">
              {language === "hi" ? closingCta.desc.hi : closingCta.desc.en}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              href="/contact?intent=data"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border border-[var(--border-subdued)] bg-[var(--bg-surface)] text-xs sm:text-sm font-semibold text-[var(--text-primary)] hover:bg-[var(--bg-surface-subdued)] transition-colors cursor-pointer"
            >
              <span>{language === "hi" ? closingCta.dataButtonText.hi : closingCta.dataButtonText.en}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <Link
              href="/#waitlist"
              className="btn-custom"
            >
              <span>{language === "hi" ? closingCta.waitlistButtonText.hi : closingCta.waitlistButtonText.en}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
