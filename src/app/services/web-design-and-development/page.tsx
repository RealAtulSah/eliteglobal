import type { Metadata } from "next";
import { WebDesignDevelopmentClient } from "@/components/services/WebDesignDevelopmentClient";

export const metadata: Metadata = {
  title: "Web & App Services | Elite Global Technology",
  description:
    "Create a professional digital presence with custom websites, Online Shopping and E-Commerce platforms, custom web app development, and mobile & progressive web apps built around your business goals.",
  keywords: [
    "Web & App Services",
    "Web App Development",
    "Mobile Apps",
    "Progressive Web Apps",
    "Custom Websites",
    "Online Shopping",
    "E-Commerce Websites",
    "Website Design",
    "Responsive UI/UX",
    "Website Redesign",
    "Business Websites",
    "Landing Pages",
    "Elite Global",
  ],
  openGraph: {
    title: "Web & App Services | Elite Global Technology",
    description:
      "Create a professional digital presence with custom websites, Online Shopping and E-Commerce platforms, custom web app development, and mobile & progressive web apps built around your business goals.",
    url: "https://eliteglobal-flax.vercel.app/services/web-design-and-development",
    siteName: "Elite Global Technology",
    type: "website",
  },
};

export default function WebDesignDevelopmentPage() {
  return <WebDesignDevelopmentClient />;
}
