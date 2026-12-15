"use client";

import { useEffect } from "react";
import { captureAttribution } from "@/app/lib/analytics";

// Keeps utm_* / gclid / fbclid from the landing URL for the rest of the visit.
export default function AttributionCapture() {
  useEffect(() => {
    captureAttribution();
  }, []);
  return null;
}
