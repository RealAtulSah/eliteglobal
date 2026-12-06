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

  const renderMobileValue = (val: string) => {
    if (val === "check") {
      return <Check className="w-4 h-4 text-[#0768C7]" aria-label="Included" />;
    }
    if (val === "none") {
      return <Minus className="w-4 h-4 text-slate-300" aria-label="Not included" />;
    }
    return <span className="text-xs font-semibold text-[#0D2547]">{val}</span>;
  };

  return (
    <section className="py-12 md:py-20 lg:py-28 relative bg-white border-y border-slate-200/80">
      <div className="container relative z-10 mx-auto px-4 sm:px-6 max-w-5xl">
        <div className="text-left sm:text-center mb-10 md:mb-16">
          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#0D2547] mb-3 sm:mb-4">
            More Than Just Technical Support
          </h2>
          <p className="text-base sm:text-lg text-slate-600 max-w-2xl sm:mx-auto">
            Our IT services can cover the complete technology environment of your business.
          </p>
        </div>

        {/* Mobile Stacked Comparison Cards (< sm) */}
        <div className="sm:hidden space-y-3">
          {features.map((feature, idx) => (
            <div
              key={idx}
              className="rounded-2xl border border-slate-200 bg-white p-4"
            >
              <p className="text-sm font-bold text-[#0D2547] mb-3">
                {feature.name}
              </p>
              <div className="grid grid-cols-3 gap-2">
                <div className="rounded-xl bg-[#F4F7FB] border border-slate-200/70 p-2.5 flex flex-col items-center text-center gap-1">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                    Essential
                  </span>
                  <div className="min-h-[20px] flex items-center justify-center">
                    {renderMobileValue(feature.essential)}
                  </div>
                </div>
                <div className="rounded-xl bg-[#E8F2FC]/60 border border-[#0768C7]/25 p-2.5 flex flex-col items-center text-center gap-1">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#0768C7]">
                    Business
                  </span>
                  <div className="min-h-[20px] flex items-center justify-center">
                    {renderMobileValue(feature.business)}
                  </div>
                </div>
                <div className="rounded-xl bg-[#F4F7FB] border border-slate-200/70 p-2.5 flex flex-col items-center text-center gap-1">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                    Managed
                  </span>
                  <div className="min-h-[20px] flex items-center justify-center">
                    {renderMobileValue(feature.managed)}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Desktop Table (>= sm) */}
        <div className="hidden sm:block max-w-5xl mx-auto overflow-hidden rounded-3xl border border-slate-200 bg-white">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#F4F7FB] border-b border-slate-200">
                  <th className="py-4 px-4 md:py-6 md:px-8 font-bold text-[#0D2547] uppercase tracking-wider text-xs md:text-sm w-[32%]">Service</th>
                  <th className="py-4 px-4 md:py-6 md:px-8 font-bold text-[#0D2547] uppercase tracking-wider text-xs md:text-sm text-center">Essential</th>
                  <th className="py-4 px-4 md:py-6 md:px-8 font-bold text-[#0768C7] uppercase tracking-wider text-xs md:text-sm text-center bg-[#E8F2FC]/60">Business</th>
                  <th className="py-4 px-4 md:py-6 md:px-8 font-bold text-[#0D2547] uppercase tracking-wider text-xs md:text-sm text-center">Managed IT</th>
                </tr>
              </thead>
              <tbody>
                {features.map((feature, idx) => (
                  <tr key={idx} className={`border-b border-slate-100 ${idx % 2 === 0 ? "bg-white" : "bg-[#F4F7FB]/50"} hover:bg-[#E8F2FC]/40 transition-colors last:border-0`}>
                    <td className="py-4 px-4 md:py-5 md:px-8 font-semibold text-[#0D2547] text-sm md:text-base leading-tight">{feature.name}</td>
                    <td className="py-4 px-4 md:py-5 md:px-8 text-sm md:text-base text-center">{renderValue(feature.essential)}</td>
                    <td className="py-4 px-4 md:py-5 md:px-8 text-sm md:text-base text-center bg-[#E8F2FC]/30">{renderValue(feature.business)}</td>
                    <td className="py-4 px-4 md:py-5 md:px-8 text-sm md:text-base text-center">{renderValue(feature.managed)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        
        <p className="mt-6 sm:mt-8 text-sm text-slate-600 text-left sm:text-center font-medium">
          Note: Exact services and pricing can vary based on business requirements, infrastructure, number of users/devices, and support scope.
        </p>
      </div>
    </section>
  );
}
