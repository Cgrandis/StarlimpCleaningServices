import type { Metadata } from "next";
import AboutUsContent from "./AboutUsContent";

export const metadata: Metadata = {
  title: "About Us",
  description: "Family-run cleaning business based in Peterborough providing fast, reliable, and professional cleaning services.",
};

export default function AboutUsPage() {
  return <AboutUsContent />;
}