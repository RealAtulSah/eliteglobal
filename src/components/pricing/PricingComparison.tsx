import { Check, Minus } from "lucide-react";

export function PricingComparison() {
  const features = [
    { name: "Hardware Solutions & Support", essential: "check", business: "check", managed: "check" },
    { name: "Software Support", essential: "check", business: "check", managed: "check" },
    { name: "Network Management", essential: "Basic", business: "check", managed: "check" },
    { name: "Cloud Services", essential: "none", business: "check", managed: "check" },
    { name: "Cybersecurity", essential: "Basic", business: "check", managed: "Advanced" },
    { name: "Managed IT Support", essential: "none", business: "Basic", managed: "check" },
    { name: "Remote Support", essential: "check", business: "check", managed: "check" },
    { name: "On-site Support", essential: "Optional", business: "check", managed: "check" },
    { name: "Monitoring", essential: "none", business: "check", managed: "check" },
    { name: "Backup & Server Management", essential: "none", business: "check", managed: "check" },
  ];

  const renderValue = (val: string) => {
    if (val === "check") {
      return <Check className="w-5 h-5 text-[#0768C7] mx-auto" />;
    }
    if (val === "none") {
      return <Minus className="w-5 h-5 text-slate-300 mx-auto" />;
    }
    return <span className="text-[#0D2547] font-semibold">{val}</span>;
  };

  return (
    <section className="py-20 md:py-28 relative bg-white border-y border-slate-200/80">
      <div className="container relative z-10 mx-auto px-6 max-w-5xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#0D2547] mb-4">
            More Than Just Technical Support
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Our IT services can cover the complete technology environment of your business.
          </p>
        </div>

        <div className="max-w-5xl mx-auto overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-lg shadow-slate-200/60">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#F4F7FB] border-b border-slate-200">
                  <th className="py-4 px-3 md:py-6 md:px-8 font-bold text-[#0D2547] uppercase tracking-wider text-xs md:text-sm w-[32%]">Service</th>
                  <th className="py-4 px-3 md:py-6 md:px-8 font-bold text-[#0D2547] uppercase tracking-wider text-xs md:text-sm text-center">Essential</th>
                  <th className="py-4 px-3 md:py-6 md:px-8 font-bold text-[#0768C7] uppercase tracking-wider text-xs md:text-sm text-center bg-[#E8F2FC]/60">Business</th>
                  <th className="py-4 px-3 md:py-6 md:px-8 font-bold text-[#0D2547] uppercase tracking-wider text-xs md:text-sm text-center">Managed IT</th>
                </tr>
              </thead>
              <tbody>
                {features.map((feature, idx) => (
                  <tr key={idx} className={`border-b border-slate-100 ${idx % 2 === 0 ? "bg-white" : "bg-[#F4F7FB]/50"} hover:bg-[#E8F2FC]/40 transition-colors last:border-0`}>
                    <td className="py-4 px-3 md:py-5 md:px-8 font-semibold text-[#0D2547] text-xs md:text-base leading-tight">{feature.name}</td>
                    <td className="py-4 px-3 md:py-5 md:px-8 text-xs md:text-base text-center">{renderValue(feature.essential)}</td>
                    <td className="py-4 px-3 md:py-5 md:px-8 text-xs md:text-base text-center bg-[#E8F2FC]/30">{renderValue(feature.business)}</td>
                    <td className="py-4 px-3 md:py-5 md:px-8 text-xs md:text-base text-center">{renderValue(feature.managed)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        
        <p className="mt-8 text-sm text-slate-600 text-center font-medium">
          Note: Exact services and pricing can vary based on business requirements, infrastructure, number of users/devices, and support scope.
        </p>
      </div>
    </section>
  );
}
