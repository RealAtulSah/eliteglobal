import type { Metadata } from "next";
import { ServicesDirectoryClient } from "@/components/services/ServicesDirectoryClient";

export const metadata: Metadata = {
  title: "IT Services Directory | Elite Global Technology",
  description:
    "Explore all 12 core IT service categories from Elite Global Technology: Managed IT Support, Networking, Server & Storage, Cloud Services, Cybersecurity, Infrastructure Projects, Hardware, Rentals, Printer Solutions, Web Development, and Business Consulting.",
  alternates: {
    canonical: "/services",
  },
  openGraph: {
    title: "IT Services Directory | Elite Global Technology",
    description:
      "Complete 12-category IT services catalog covering managed IT, networking, cloud, cybersecurity, infrastructure, hardware, rentals, websites, and business consulting.",
    url: "https://eliteglobal-flax.vercel.app/services",
    siteName: "Elite Global Technology",
    type: "website",
  },
};

export default function ServicesDirectoryPage() {
  return <ServicesDirectoryClient />;
}
