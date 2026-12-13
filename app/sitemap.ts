import type { MetadataRoute } from "next";
import { countriesData } from "@/lib/countriesData";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://nexgenhyderabad.com";
  const countryRoutes = countriesData.map((c) => ({
    url: `${baseUrl}/destinations/${c.slug}`,
    lastModified: new Date(),
    priority: 0.9,
  }));

  return [
    { url: `${baseUrl}/`, lastModified: new Date(), priority: 1.0 },
    { url: `${baseUrl}/destinations`, lastModified: new Date(), priority: 0.9 },
    ...countryRoutes,
    { url: `${baseUrl}/services`, lastModified: new Date(), priority: 0.9 },
    { url: `${baseUrl}/visas`, lastModified: new Date(), priority: 0.9 },
    { url: `${baseUrl}/blog`, lastModified: new Date(), priority: 0.85 },
    { url: `${baseUrl}/test-prep`, lastModified: new Date(), priority: 0.8 },
    { url: `${baseUrl}/about`, lastModified: new Date(), priority: 0.8 },
    { url: `${baseUrl}/contact`, lastModified: new Date(), priority: 0.9 },
    { url: `${baseUrl}/privacy-policy`, lastModified: new Date(), priority: 0.5 },
    { url: `${baseUrl}/terms`, lastModified: new Date(), priority: 0.5 },
    { url: `${baseUrl}/site-map`, lastModified: new Date(), priority: 0.6 },
  ];
}
