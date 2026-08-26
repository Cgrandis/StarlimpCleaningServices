import type { Metadata } from "next";
import AboutUsContent from "./AboutUsContent";

export const metadata: Metadata = {
  title: "About Us | Starlimp Cleaning Services",
  description: "Family-run cleaning business based in Peterborough providing fast, reliable, and professional cleaning services.",
};

export default function AboutUsPage() {
  return <AboutUsContent />;
}