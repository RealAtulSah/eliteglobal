import { Check, Minus } from "lucide-react";

export function PricingComparison() {
  const features = [
    { name: "Hardware Support", essential: "check", business: "check", managed: "check" },
    { name: "Software Support", essential: "check", business: "check", managed: "check" },
    { name: "Network Management", essential: "Basic", business: "check", managed: "check" },
    { name: "Cloud Services", essential: "none", business: "check", managed: "check" },
    { name: "Cybersecurity", essential: "Basic", business: "check", managed: "Advanced" },
    { name: "Managed IT", essential: "none", business: "Basic", managed: "check" },
    { name: "Remote Support", essential: "check", business: "check", managed: "check" },
    { name: "On-site Support", essential: "Optional", business: "check", managed: "check" },
    { name: "Monitoring", essential: "none", business: "check", managed: "check" },
    { name: "Backup Management", essential: "none", business: "check", managed: "check" },
  ];

  const renderValue = (val: string) => {
    if (val === "check") {
      return <Check className="w-5 h-5 text-emerald-500 mx-auto" />;
    }
    if (val === "none") {
      return <Minus className="w-5 h-5 text-gray-300 mx-auto" />;
    }
    return <span className="text-gray-700 font-medium">{val}</span>;
  };

  return (
    <section 
      className="py-20 md:py-28 relative bg-cover bg-center bg-fixed"
      style={{ backgroundImage: 'url("/pexels-steve-12623750.webp")' }}
    >
      {/* Overall semi-transparent overlay */}
      <div className="absolute inset-0 bg-white/40 z-0" />
      {/* Top fade gradient to blend seamlessly with the section above */}
      <div className="absolute inset-x-0 top-0 h-64 bg-gradient-to-b from-white via-white/80 to-transparent z-0 pointer-events-none" />
      
      <div className="container relative z-10 mx-auto px-6 max-w-5xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#0B1220] mb-4">
            More Than Just Technical Support
          </h2>
          <p className="text-lg text-gray-700 max-w-2xl mx-auto">
            Our IT services can cover the complete technology environment of your business.
          </p>
        </div>

        <div className="max-w-5xl mx-auto overflow-hidden rounded-[2rem] border border-white/50 bg-white/20 shadow-[0_8px_32px_rgba(0,0,0,0.1)] backdrop-blur-xl">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-white/30">
                  <th className="py-3 px-1 md:py-6 md:px-8 font-semibold text-gray-700 uppercase tracking-wider text-[10px] md:text-sm border-b border-white/30 w-[28%]">Service</th>
                  <th className="py-3 px-1 md:py-6 md:px-8 font-semibold text-[#172554] uppercase tracking-wider text-[10px] md:text-sm text-center border-b border-white/30">Essential</th>
                  <th className="py-3 px-1 md:py-6 md:px-8 font-semibold text-[#172554] uppercase tracking-wider text-[10px] md:text-sm text-center border-b border-white/30">Business</th>
                  <th className="py-3 px-1 md:py-6 md:px-8 font-bold text-[#FF7A00] uppercase tracking-wider text-[10px] md:text-sm text-center border-b border-white/30">Managed IT</th>
                </tr>
              </thead>
              <tbody>
                {features.map((feature, idx) => (
                  <tr key={idx} className={`border-b border-white/30 ${idx % 2 === 0 ? "bg-white/20" : "bg-transparent"} hover:bg-white/40 transition-colors last:border-0`}>
                    <td className="py-3 px-1 md:py-6 md:px-8 font-medium text-gray-900 text-[10px] md:text-base leading-tight">{feature.name}</td>
                    <td className="py-3 px-1 md:py-6 md:px-8 text-[10px] md:text-base text-center">{renderValue(feature.essential)}</td>
                    <td className="py-3 px-1 md:py-6 md:px-8 text-[10px] md:text-base text-center">{renderValue(feature.business)}</td>
                    <td className="py-3 px-1 md:py-6 md:px-8 text-[10px] md:text-base text-center">{renderValue(feature.managed)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        
        <p className="mt-8 text-sm text-white/80 text-center font-medium">
          Note: Exact services and pricing can vary based on business requirements, infrastructure, number of users/devices, and support scope.
        </p>
      </div>
    </section>
  );
}
