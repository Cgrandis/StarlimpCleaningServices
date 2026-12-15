import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

const routes: { path: string; priority: number }[] = [
  { path: "", priority: 1 },
  { path: "/services/end-of-tenancy-cleaning", priority: 0.9 },
  { path: "/services/after-builders-cleaning", priority: 0.9 },
  { path: "/services/deep-cleaning", priority: 0.9 },
  { path: "/services/carpet-cleaning", priority: 0.8 },
  { path: "/services/office-cleaning", priority: 0.9 },
  { path: "/services/move-in-move-out-cleaning", priority: 0.9 },
  { path: "/areas-we-cover", priority: 0.8 },
  { path: "/about-us", priority: 0.6 },
  { path: "/terms-and-conditions", priority: 0.3 },
  { path: "/privacy-policy", priority: 0.3 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map(({ path, priority }) => ({
    url: `${siteConfig.url}${path}`,
    changeFrequency: "monthly",
    priority,
  }));
}
