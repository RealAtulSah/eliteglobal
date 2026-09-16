import { ServicePageTemplate } from "@/components/layout/ServicePageTemplate";
import { servicesData } from "@/data/services";

export default function ServicePage() {
  const data = servicesData["managed-it-services"];
  
  if (!data) {
    return <div className="min-h-screen flex items-center justify-center text-white">Service not found</div>;
  }

  return <ServicePageTemplate data={data} />;
}