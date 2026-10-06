import type { Metadata, Viewport } from "next";
import "./globals.css";
import { LanguageProvider } from "@/components/LanguageContext";
import { ThemeProvider } from "@/components/ThemeContext";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F8FAF6" },
    { media: "(prefers-color-scheme: dark)", color: "#0E1712" },
  ],
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "Prakruty, Agri-Tech Solutions | Offline AI Plant Diagnosis & Vertical Farming Racks",
  description: "Diagnose 40+ leaf diseases in 2.4 seconds with 100% offline on-device AI. Explore modular hydroponic vertical farming racks saving up to 95% water.",
  keywords: [
    "Prakruty",
    "Agri-Tech Solutions",
    "plant disease diagnosis",
    "offline plant AI",
    "vertical farming racks India",
    "hydroponics India",
    "organic farming treatments",
    "late blight diagnosis",
  ],
  authors: [{ name: "Prakruty Agri-Tech Solutions" }],
  creator: "Prakruty",
  publisher: "Prakruty, Agri-Tech Solutions",
  metadataBase: new URL("https://prakruty.com"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Prakruty, Agri-Tech Solutions | Sustainable Food Production",
    description: "On-device AI plant disease diagnosis and modular vertical farming hardware built for Indian growers.",
    url: "https://prakruty.com",
    siteName: "Prakruty, Agri-Tech Solutions",
    images: [
      {
        url: "/vertical_farming.jpg",
        width: 1200,
        height: 630,
        alt: "Prakruty Modular Vertical Farming Rack and Hydroponic Systems",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Prakruty, Agri-Tech Solutions",
    description: "Instant offline leaf disease diagnosis & vertical farming racks saving up to 95% water.",
    images: ["/vertical_farming.jpg"],
  },
  icons: {
    icon: "/logo.png",
    apple: "/logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Prakruty, Agri-Tech Solutions",
    url: "https://prakruty.com",
    logo: "https://prakruty.com/logo.png",
    description: "Prakruty develops on-device AI plant pathology tools and modular vertical hydroponic farming racks.",
    email: "info@prakruty.com",
    address: {
      "@type": "PostalAddress",
      addressCountry: "IN",
    },
    sameAs: [],
  };

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400..800&family=Figtree:ital,wght@0,300..900;1,300..900&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen flex flex-col antialiased selection:bg-[var(--brand-sprout)]/30 selection:text-[var(--text-primary)]">
        <ThemeProvider>
          <LanguageProvider>
            <a
              href="#main-content"
              className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 z-50 px-4 py-2 bg-[var(--brand-forest)] text-white rounded-md text-sm font-semibold shadow-lg"
            >
              Skip to main content
            </a>
            <Navbar />
            <main id="main-content" className="flex-1">
              {children}
            </main>
            <Footer />
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
