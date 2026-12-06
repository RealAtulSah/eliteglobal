import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://eliteglobal-flax.vercel.app";
  const now = new Date();

  const routes = [
    "",
    "/about",
    "/pricing",
    "/case-studies",
    "/contact",
    "/book",
    "/services",
    "/services/managed-it-services",
    "/services/network-management",
    "/services/server-and-storage",
    "/services/cloud-services",
    "/services/cybersecurity",
    "/services/it-infrastructure-projects",
    "/services/hardware-solutions",
    "/services/it-equipment-rental",
    "/services/peripherals-and-accessories",
    "/services/printer-solution",
    "/services/web-design-and-development",
    "/services/business-consulting",
    "/services/hardware-support",
    "/services/software-support",
    "/services/remote-support",
    "/services/on-site-support",
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: now,
    changeFrequency: route === "" ? "daily" : "weekly",
    priority: route === "" ? 1.0 : route === "/services" ? 0.9 : 0.8,
  }));
}
