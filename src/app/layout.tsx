import type { Metadata, Viewport } from "next";
import Script from "next/script";
import ThemeProviderWrapper from "../components/ThemeProviderWrapper";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import localFont from "next/font/local";
import PerformanceMonitor from "@/components/PerformanceMonitor";
import StructuredData from "@/components/StructuredData";
import { businessStructuredData, SITE_URL } from "@/lib/seo";

const GOOGLE_ANALYTICS_ID =
  process.env.NEXT_PUBLIC_GA_ID ?? "G-PE6L4Z98LP";

const interFontBold = localFont({
  src: "./fonts/Satoshi-Black.otf",
  variable: "--font-inter-bold",
  weight: "900",
  display: "swap",
  preload: false,
  fallback: ["system-ui", "arial"],
});

const interFontThin = localFont({
  src: "./fonts/Satoshi-Medium.otf",
  variable: "--font-inter-thin",
  weight: "600",
  display: "swap",
  preload: false,
  fallback: ["system-ui", "arial"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: "Tint It Pro",
  title: {
    default: "Tint It Pro | Calgary Home & Commercial Window Film",
    template: "%s | Tint It Pro",
  },
  description:
    "Tint It Pro installs architectural window film for Calgary homes and commercial buildings, plus TuffSkin® natural stone protection film for marble, onyx, travertine, quartz and other countertops.",
  keywords: [
    "architectural window film Calgary",
    "residential window film Calgary",
    "home window film Calgary",
    "commercial window film Calgary",
    "natural stone protection Calgary",
    "privacy window film Calgary",
    "TuffSkin Calgary",
    "TuffSkin countertop protection Calgary",
    "natural stone protection film Calgary",
    "countertop protection film Calgary",
    "marble countertop protection Calgary",
    "onyx countertop protection Calgary",
    "travertine countertop protection Calgary",
    "quartz countertop protection Calgary",
    "glass protection Calgary",
    "decorative window film Calgary",
    "security window film Calgary",
    "Tint It Pro",
  ],
  authors: [{ name: "Tint It Pro", url: "https://tintitpro.ca" }],
  creator: "Tint It Pro",
  publisher: "Tint It Pro",
  category: "Home Services",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    title: "Tint It Pro | Calgary Home & Commercial Window Film",
    description:
      "Architectural window film for Calgary homes and commercial buildings, plus TuffSkin® natural stone protection film for countertops.",
    url: "https://tintitpro.ca",
    siteName: "Tint It Pro",
    locale: "en_CA",
    type: "website",
    images: [
      {
        url: "https://tintitpro.ca/images/tint-it-pro-van-parallax.webp",
        width: 2400,
        height: 1356,
        alt: "Tint It Pro architectural window film and surface protection service in Calgary",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Tint It Pro | Calgary Home & Commercial Window Film",
    description:
      "Calgary architectural window film for residential and commercial glass, with UV reduction, privacy control, solar comfort, and surface protection.",
    images: ["https://tintitpro.ca/images/tint-it-pro-van-parallax.webp"],
    creator: "@tintitpro",
  },
  manifest: "/manifest.webmanifest",
  icons: {
    icon: [
      {
        url: "/tint-it-pro-icon-96.png",
        type: "image/png",
        sizes: "96x96",
      },
      { url: "/favicon.ico", type: "image/x-icon", sizes: "48x48" },
      { url: "/icon-192.png", type: "image/png", sizes: "192x192" },
      { url: "/icon-512.png", type: "image/png", sizes: "512x512" },
    ],
    shortcut: "/favicon.ico",
    apple: [
      {
        url: "/apple-touch-icon.png",
        type: "image/png",
        sizes: "180x180",
      },
    ],
  },
  alternates: {
    canonical: "https://tintitpro.ca",
    languages: {
      "en-CA": "https://tintitpro.ca",
    },
  },
  ...(process.env.GOOGLE_SITE_VERIFICATION
    ? {
        verification: {
          google: process.env.GOOGLE_SITE_VERIFICATION,
        },
      }
    : {}),
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FFFFFF" },
    { media: "(prefers-color-scheme: dark)", color: "#050505" },
  ],
  colorScheme: "light dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${interFontBold.variable} ${interFontThin.variable}`}
    >
      <body>
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GOOGLE_ANALYTICS_ID}`}
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];
function gtag(){window.dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${GOOGLE_ANALYTICS_ID}');`}
        </Script>
        <StructuredData data={businessStructuredData} />
        <ThemeProviderWrapper>
          <a className="skip-content" href="#page-content">Skip to main content</a>
          <Header />
          <div id="page-content" tabIndex={-1}>{children}</div>
          <Footer />
          {process.env.NODE_ENV === "development" && <PerformanceMonitor />}
        </ThemeProviderWrapper>
      </body>
    </html>
  );
}
