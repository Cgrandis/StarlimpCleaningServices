import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";
import LocalBusinessSchema from "@/app/components/LocalBusinessSchema";
import MobileContactBar from "@/app/components/MobileContactBar";
import Analytics from "@/app/components/Analytics";
import AttributionCapture from "@/app/components/AttributionCapture";
import CookieBanner from "@/app/components/CookieBanner";
import { siteConfig } from "@/config/site";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const defaultDescription =
  "Fast, reliable cleaning in Peterborough & East England: end of tenancy, after builders, deep, office and move in/out cleaning. Same & next day service with a 7-day re-clean guarantee.";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.name,
    template: `%s | ${siteConfig.name}`,
  },
  description: defaultDescription,
  openGraph: {
    type: "website",
    locale: "en_GB",
    siteName: siteConfig.name,
    title: "Cleaning Services in Peterborough & East England | Starlimp",
    description: defaultDescription,
    images: [
      {
        url: "/Gemini_Generated_Image_x9xg8bx9xg8bx9xg.jpeg",
        alt: "Starlimp cleaner at work in a kitchen",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-slate-50 text-slate-800 pb-[calc(64px+env(safe-area-inset-bottom))] md:pb-0">
        <Analytics />
        <AttributionCapture />
        <LocalBusinessSchema />
        <Navbar />
        <div className="flex-1">{children}</div>
        <Footer />
        <MobileContactBar />
        {siteConfig.analytics.gtmId && <CookieBanner />}
      </body>
    </html>
  );
}