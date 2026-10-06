"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useLanguage } from "./LanguageContext";
import { useTheme } from "./ThemeContext";
import {
  Menu,
  X,
  Sun,
  Moon,
  Globe,
  ChevronDown,
  Smartphone,
  Layers,
  Database,
  ArrowRight,
  Clock
} from "lucide-react";

export const Navbar: React.FC = () => {
  const { t, language, toggleLanguage } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setServicesDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Close dropdown on escape key
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setServicesDropdownOpen(false);
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, []);

  const closeMenu = () => {
    setMobileMenuOpen(false);
    setServicesDropdownOpen(false);
  };

  const isServicesActive = pathname.startsWith("/services");

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-200 ${
        isScrolled
          ? "bg-[var(--bg-surface)]/95 backdrop-blur-md shadow-xs border-b border-[var(--border-subdued)] py-3"
          : "bg-[var(--bg-page)]/90 backdrop-blur-sm border-b border-[var(--border-subdued)]/60 py-4"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4">
          {/* Brand Logo & Tagline */}
          <Link
            href="/"
            onClick={closeMenu}
            className="flex items-center gap-3 group focus:outline-none focus:ring-2 focus:ring-[var(--brand-sprout)] rounded-lg p-1"
          >
            <div className="relative w-10 h-10 rounded-xl overflow-hidden border border-[var(--border-subdued)] bg-white shrink-0 shadow-2xs">
              <Image
                src="/logo.png"
                alt="Prakruty Agri-Tech Solutions Logo"
                fill
                sizes="40px"
                className="object-contain p-1"
                priority
              />
            </div>
            <div className="flex flex-col">
              <span className="font-display font-bold text-lg sm:text-xl tracking-tight text-[var(--text-primary)] leading-none">
                Prakruty
              </span>
              <span className="text-[11px] font-medium text-[var(--brand-leaf)] tracking-normal mt-0.5">
                Agri-Tech Solutions
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links with Services Dropdown */}
          <nav className="hidden md:flex items-center gap-6 lg:gap-8" aria-label="Main Navigation">
            {/* Home */}
            <Link
              href="/"
              className={`text-sm font-medium transition-colors py-1 ${
                pathname === "/"
                  ? "text-[var(--brand-leaf)] font-semibold border-b-2 border-[var(--brand-leaf)]"
                  : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
              }`}
            >
              {language === "hi" ? "होम" : "Home"}
            </Link>

            {/* Services with Dropdown */}
            <div ref={dropdownRef} className="relative">
              <button
                type="button"
                onClick={() => setServicesDropdownOpen(!servicesDropdownOpen)}
                onMouseEnter={() => setServicesDropdownOpen(true)}
                className={`inline-flex items-center gap-1 text-sm font-medium transition-colors py-1 cursor-pointer ${
                  isServicesActive
                    ? "text-[var(--brand-leaf)] font-semibold border-b-2 border-[var(--brand-leaf)]"
                    : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                }`}
                aria-expanded={servicesDropdownOpen}
                aria-haspopup="true"
              >
                <span>{language === "hi" ? "सेवाएं" : "Services"}</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    servicesDropdownOpen ? "rotate-180 text-[var(--brand-leaf)]" : ""
                  }`}
                />
              </button>

              {/* Dropdown Menu Box */}
              {servicesDropdownOpen && (
                <div
                  onMouseLeave={() => setServicesDropdownOpen(false)}
                  className="absolute top-full left-0 mt-2 w-80 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subdued)] shadow-lg p-2 z-50 animate-in fade-in slide-in-from-top-2 duration-150 text-left"
                  role="menu"
                >
                  {/* Option 1: Services Hub */}
                  <Link
                    href="/services"
                    onClick={closeMenu}
                    className="flex items-start gap-3 p-3 rounded-xl hover:bg-[var(--bg-surface-subdued)] transition-colors group"
                    role="menuitem"
                  >
                    <div className="p-2 rounded-lg bg-[var(--bg-surface-subdued)] text-[var(--brand-leaf)] group-hover:bg-[var(--brand-leaf)] group-hover:text-white transition-colors shrink-0">
                      <Database className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="block text-xs font-bold text-[var(--text-primary)]">
                        {language === "hi" ? "सेवाएं अवलोकन (हब)" : "Services Overview"}
                      </span>
                      <span className="block text-[11px] text-[var(--text-muted)] mt-0.5">
                        Overview of our two agricultural data tools
                      </span>
                    </div>
                  </Link>

                  {/* Option 2: Plant Diagnosis App */}
                  <Link
                    href="/services/plant-diagnosis"
                    onClick={closeMenu}
                    className="flex items-start gap-3 p-3 rounded-xl hover:bg-[var(--bg-surface-subdued)] transition-colors group"
                    role="menuitem"
                  >
                    <div className="p-2 rounded-lg bg-[var(--bg-surface-subdued)] text-[var(--brand-leaf)] group-hover:bg-[var(--brand-leaf)] group-hover:text-white transition-colors shrink-0">
                      <Smartphone className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className="block text-xs font-bold text-[var(--text-primary)]">
                          {language === "hi" ? "पौधा निदान ऐप" : "Plant Diagnosis"}
                        </span>
                        <span className="px-1.5 py-0.2 rounded text-[9px] font-mono bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 font-bold">
                          Beta
                        </span>
                      </div>
                      <span className="block text-[11px] text-[var(--text-muted)] mt-0.5">
                        Offline 2.4s leaf scans & bio-treatments
                      </span>
                    </div>
                  </Link>

                  {/* Option 3: Vertical Farming Hardware */}
                  <Link
                    href="/services/vertical-farming"
                    onClick={closeMenu}
                    className="flex items-start gap-3 p-3 rounded-xl hover:bg-[var(--bg-surface-subdued)] transition-colors group"
                    role="menuitem"
                  >
                    <div className="p-2 rounded-lg bg-[var(--bg-surface-subdued)] text-[var(--brand-soil)] group-hover:bg-[var(--brand-soil)] group-hover:text-white transition-colors shrink-0">
                      <Layers className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className="block text-xs font-bold text-[var(--text-primary)]">
                          {language === "hi" ? "वर्टिकल फार्मिंग" : "Vertical Farming"}
                        </span>
                        <span className="px-1.5 py-0.2 rounded text-[9px] font-mono bg-amber-500/15 text-amber-800 dark:text-amber-300 font-bold">
                          R&D
                        </span>
                      </div>
                      <span className="block text-[11px] text-[var(--text-muted)] mt-0.5">
                        Hardware anatomy & resource estimator
                      </span>
                    </div>
                  </Link>
                </div>
              )}
            </div>

            {/* Data Page */}
            <Link
              href="/data"
              className={`text-sm font-medium transition-colors py-1 ${
                pathname === "/data"
                  ? "text-[var(--brand-leaf)] font-semibold border-b-2 border-[var(--brand-leaf)]"
                  : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
              }`}
            >
              {language === "hi" ? "डेटा" : "Data"}
            </Link>

            {/* About Us */}
            <Link
              href="/about"
              className={`text-sm font-medium transition-colors py-1 ${
                pathname === "/about"
                  ? "text-[var(--brand-leaf)] font-semibold border-b-2 border-[var(--brand-leaf)]"
                  : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
              }`}
            >
              {language === "hi" ? "हमारे बारे में" : "About Us"}
            </Link>

            {/* Contact */}
            <Link
              href="/contact"
              className={`text-sm font-medium transition-colors py-1 ${
                pathname === "/contact"
                  ? "text-[var(--brand-leaf)] font-semibold border-b-2 border-[var(--brand-leaf)]"
                  : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
              }`}
            >
              {language === "hi" ? "संपर्क" : "Contact"}
            </Link>
          </nav>

          {/* Right Action Bar: Language + Theme + Primary CTA */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Language Toggle */}
            <button
              type="button"
              onClick={toggleLanguage}
              title={t.nav.toggleLanguage}
              aria-label={`Switch to ${language === "en" ? "Hindi" : "English"}`}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-[var(--border-subdued)] bg-[var(--bg-surface)] text-xs font-medium text-[var(--text-primary)] hover:bg-[var(--bg-surface-subdued)] transition-colors cursor-pointer"
            >
              <Globe className="w-3.5 h-3.5 text-[var(--brand-leaf)]" aria-hidden="true" />
              <span>{language === "en" ? "हिन्दी" : "English"}</span>
            </button>

            {/* Dark Mode Toggle */}
            <button
              type="button"
              onClick={toggleTheme}
              title={t.nav.toggleTheme}
              aria-label={theme === "light" ? "Switch to dark mode" : "Switch to light mode"}
              className="p-2 rounded-lg border border-[var(--border-subdued)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:bg-[var(--bg-surface-subdued)] transition-colors cursor-pointer"
            >
              {theme === "light" ? (
                <Moon className="w-4 h-4 text-[var(--text-muted)]" aria-hidden="true" />
              ) : (
                <Sun className="w-4 h-4 text-amber-400" aria-hidden="true" />
              )}
            </button>

            {/* Desktop Primary CTA Button */}
            <div className="hidden lg:block">
              <Link
                href="/#waitlist"
                className="btn-custom"
              >
                {t.nav.joinWaitlist}
              </Link>
            </div>

            {/* Mobile Hamburger Button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              className="md:hidden p-2 rounded-lg border border-[var(--border-subdued)] bg-[var(--bg-surface)] text-[var(--text-primary)] cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-[var(--border-subdued)] mt-3">
            <nav className="flex flex-col gap-1.5 text-left">
              <Link
                href="/"
                onClick={closeMenu}
                className={`px-3 py-2 rounded-lg text-sm font-medium ${
                  pathname === "/" ? "bg-[var(--bg-surface-subdued)] text-[var(--brand-leaf)] font-bold" : "text-[var(--text-primary)]"
                }`}
              >
                {language === "hi" ? "होम" : "Home"}
              </Link>

              {/* Mobile Services Group */}
              <div className="px-3 py-1 text-xs font-bold font-mono uppercase text-[var(--text-muted)] mt-2">
                {language === "hi" ? "सेवाएं एवं उत्पाद" : "Services & Tools"}
              </div>
              <Link
                href="/services"
                onClick={closeMenu}
                className={`px-4 py-1.5 rounded-lg text-xs font-medium ${
                  pathname === "/services" ? "text-[var(--brand-leaf)] font-bold" : "text-[var(--text-muted)]"
                }`}
              >
                • {language === "hi" ? "सेवाएं अवलोकन (हब)" : "Services Overview"}
              </Link>
              <Link
                href="/services/plant-diagnosis"
                onClick={closeMenu}
                className={`px-4 py-1.5 rounded-lg text-xs font-medium ${
                  pathname === "/services/plant-diagnosis" ? "text-[var(--brand-leaf)] font-bold" : "text-[var(--text-muted)]"
                }`}
              >
                • {language === "hi" ? "पौधा निदान ऐप (बीटा)" : "Plant Diagnosis App (Beta)"}
              </Link>
              <Link
                href="/services/vertical-farming"
                onClick={closeMenu}
                className={`px-4 py-1.5 rounded-lg text-xs font-medium ${
                  pathname === "/services/vertical-farming" ? "text-[var(--brand-leaf)] font-bold" : "text-[var(--text-muted)]"
                }`}
              >
                • {language === "hi" ? "वर्टिकल फार्मिंग (R&D)" : "Vertical Farming (R&D)"}
              </Link>

              <Link
                href="/data"
                onClick={closeMenu}
                className={`px-3 py-2 rounded-lg text-sm font-medium mt-1 ${
                  pathname === "/data" ? "bg-[var(--bg-surface-subdued)] text-[var(--brand-leaf)] font-bold" : "text-[var(--text-primary)]"
                }`}
              >
                {language === "hi" ? "डेटा" : "Data"}
              </Link>

              <Link
                href="/about"
                onClick={closeMenu}
                className={`px-3 py-2 rounded-lg text-sm font-medium ${
                  pathname === "/about" ? "bg-[var(--bg-surface-subdued)] text-[var(--brand-leaf)] font-bold" : "text-[var(--text-primary)]"
                }`}
              >
                {language === "hi" ? "हमारे बारे में" : "About Us"}
              </Link>

              <Link
                href="/contact"
                onClick={closeMenu}
                className={`px-3 py-2 rounded-lg text-sm font-medium ${
                  pathname === "/contact" ? "bg-[var(--bg-surface-subdued)] text-[var(--brand-leaf)] font-bold" : "text-[var(--text-primary)]"
                }`}
              >
                {language === "hi" ? "संपर्क" : "Contact"}
              </Link>

              <div className="pt-3 mt-2 border-t border-[var(--border-subdued)]">
                <Link
                  href="/#waitlist"
                  onClick={closeMenu}
                  className="btn-custom w-full"
                >
                  {t.nav.joinWaitlist}
                </Link>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};
