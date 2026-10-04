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
    "/services/cloud-services",
    "/services/cybersecurity",
    "/services/hardware-support",
    "/services/managed-it-services",
    "/services/network-management",
    "/services/on-site-support",
    "/services/remote-support",
    "/services/software-support",
    "/services/web-design-and-development",
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: now,
    changeFrequency: route === "" ? "daily" : "weekly",
    priority: route === "" ? 1.0 : 0.8,
  }));
}
