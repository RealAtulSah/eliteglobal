import type { Metadata } from "next";
import { WebDesignDevelopmentClient } from "@/components/services/WebDesignDevelopmentClient";

export const metadata: Metadata = {
  title: "Website Design & Development | Elite Global Technology",
  description:
    "Create a professional digital presence with modern website design, responsive development, and reliable technical solutions built around your business goals.",
  keywords: [
    "Website Design",
    "Web Development",
    "Responsive Websites",
    "E-Commerce Websites",
    "Website Redesign",
    "Business Websites",
    "Landing Pages",
    "Elite Global",
  ],
  openGraph: {
    title: "Website Design & Development | Elite Global Technology",
    description:
      "Create a professional digital presence with modern website design, responsive development, and reliable technical solutions built around your business goals.",
    url: "https://eliteglobal-flax.vercel.app/services/web-design-and-development",
    siteName: "Elite Global Technology",
    type: "website",
  },
};

export default function WebDesignDevelopmentPage() {
  return <WebDesignDevelopmentClient />;
}
