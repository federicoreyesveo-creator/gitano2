import type { MetadataRoute } from "next";
import { OWN_BOOKING, SITE_URL } from "@/lib/data";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: `${SITE_URL}/`, lastModified: now, changeFrequency: "monthly", priority: 1 },
    // la página de reservas propia entra al mapa recién cuando está prendida
    ...(OWN_BOOKING ? [{ url: `${SITE_URL}/reservar`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.8 }] : []),
  ];
}
