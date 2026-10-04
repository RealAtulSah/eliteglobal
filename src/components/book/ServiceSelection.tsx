import Image from "next/image";

export function ServiceSelection() {
  const services = [
    {
      title: "Hardware Support",
      description: "Desktops, laptops, servers, printers, and other business hardware.",
      image: "/images/services/hardware_support.jpg"
    },
    {
      title: "Software Support",
      description: "Operating systems, applications, updates, configuration, and software issues.",
      image: "/images/services/software_support.jpg"
    },
    {
      title: "Network Management",
      description: "Network setup, connectivity, monitoring, and performance management.",
      image: "/images/services/network_management.jpg"
    },
    {
      title: "Cloud Services",
      description: "Cloud setup, migration, management, and ongoing support.",
      image: "/images/services/cloud_services.jpg"
    },
    {
      title: "Cybersecurity",
      description: "Security monitoring, protection, threat management, and security support.",
      image: "/images/services/cybersecurity.jpg"
    },
    {
      title: "Managed IT Services",
      description: "Proactive monitoring, maintenance, management, and ongoing IT support.",
      image: "/images/services/managed_it_services.jpg"
    },
    {
      title: "Remote Support",
      description: "Remote troubleshooting and technical assistance for suitable IT issues.",
      image: "/images/services/remote_support.jpg"
    },
    {
      title: "On-site Support",
      description: "Hands-on technical support at your business location.",
      image: "/images/services/on_site_support.jpg"
    },
    {
      title: "Not Sure",
      description: "Tell us about your requirement and we'll help identify the appropriate service.",
      image: "/images/services/not_sure.jpg"
    }
  ];

  return (
    <section className="py-20 md:py-28 relative bg-white border-t border-gray-100">
      <div className="mx-auto px-2 md:px-4 max-w-[1400px]">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight text-[#172554] mb-4">
            Tell Us What You Need
          </h2>
          <p className="text-lg text-gray-600 leading-relaxed text-justify md:text-center">
            Choose the service that best matches your requirement. If you're not sure, select "Not Sure" and describe your requirement below.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, idx) => {
            return (
              <div 
                key={idx} 
                className="bg-[#FFF5EB] rounded-2xl hover:shadow-lg transition-all duration-300 group cursor-default flex flex-col overflow-hidden"
              >
                <div className="relative h-48 w-full bg-gray-200 overflow-hidden">
                  <Image 
                    src={service.image} 
                    alt={service.title} 
                    fill 
                    className="object-cover group-hover:scale-105 transition-transform duration-500" 
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="text-xl font-bold text-[#172554] mb-3">{service.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed mb-4 flex-1">
                    {service.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
