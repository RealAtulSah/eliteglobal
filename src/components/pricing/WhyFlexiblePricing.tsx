import { Scaling, Target, Settings2, BarChart3 } from "lucide-react";

export function WhyFlexiblePricing() {
  const benefits = [
    {
      title: "Scale as You Grow",
      description: "Add users, devices, and cloud workloads seamlessly as your business expands.",
      icon: Scaling,
    },
    {
      title: "Predictable IT Planning",
      description: "Lock in predictable monthly OPEX without surprise emergency repair invoices.",
      icon: BarChart3,
    },
    {
      title: "Right Level of Support",
      description: "Pay only for the services, coverage hours, and SLA response speed your business actually needs.",
      icon: Target,
    },
    {
      title: "Flexible Service Options",
      description: "Combine infrastructure, cybersecurity, and helpdesk modules tailored to your stack.",
      icon: Settings2,
    }
  ];

  return (
    <section className="py-12 md:py-20 lg:py-28 bg-[#F4F7FB] border-b border-slate-200">
      <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
        <div className="flex flex-col lg:flex-row gap-8 sm:gap-12 lg:gap-16 items-center">
          
          {/* Left Column */}
          <div className="w-full lg:w-5/12 text-left sm:text-center lg:text-left">
            <h2 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#0D2547] mb-3 sm:mb-4 leading-tight">
              Why Choose Flexible IT Pricing?
            </h2>

            <p className="text-lg sm:text-xl font-bold text-[#0768C7] mb-4 sm:mb-5">
              Your IT Requirements Aren&apos;t One-Size-Fits-All
            </p>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed mb-4 font-normal">
              Every business runs a distinct technology environment. The number of active endpoints, branch offices, mission-critical databases, and security compliance obligations all define your ideal IT scope.
            </p>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
              That&apos;s why we eliminate rigid one-way contracts with flexible, modular tiers designed to evolve alongside your growth.
            </p>
          </div>

          {/* Right Column: 4 White Light Theme Cards */}
          <div className="w-full lg:w-7/12 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
            {benefits.map((benefit, idx) => {
              const Icon = benefit.icon;
              return (
                <div 
                  key={idx} 
                  className="group bg-white p-6 sm:p-7 rounded-3xl border border-slate-200 hover:border-[#0768C7]/40 transition-colors duration-200 flex flex-col justify-between"
                >
                  <div>
                    <div className="w-12 h-12 rounded-2xl flex items-center justify-center bg-[#E8F2FC] text-[#0768C7] border border-[#0768C7]/20 mb-5 transition-colors duration-200 group-hover:bg-[#0768C7] group-hover:text-white">
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="text-lg sm:text-xl font-bold text-[#0D2547] mb-2">
                      {benefit.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed font-normal">
                      {benefit.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}
