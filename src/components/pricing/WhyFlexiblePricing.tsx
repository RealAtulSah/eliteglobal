import { Scaling, Target, Settings2, BarChart3 } from "lucide-react";

export function WhyFlexiblePricing() {
  const benefits = [
    {
      title: "Scale as You Grow",
      description: "Add services and support as your business and technology environment expand.",
      icon: Scaling
    },
    {
      title: "Predictable IT Planning",
      description: "Choose a support approach that aligns with your ongoing IT requirements.",
      icon: BarChart3
    },
    {
      title: "Right Level of Support",
      description: "Pay for the services and support your business actually needs.",
      icon: Target
    },
    {
      title: "Flexible Service Options",
      description: "Combine different areas of IT support based on your environment.",
      icon: Settings2
    }
  ];

  return (
    <section className="py-20 md:py-28 relative bg-[#172554] overflow-hidden">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#FF7A00]/10 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/4 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-900/20 rounded-full blur-[100px] translate-y-1/3 -translate-x-1/4 pointer-events-none" />

      <div className="container relative z-10 mx-auto px-6 max-w-7xl">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-20 items-center">
          
          <div className="w-full lg:w-1/3 text-center lg:text-left">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white mb-6">
              Why Choose Flexible IT Pricing?
            </h2>
            <p className="text-xl font-medium text-[#FF7A00] mb-6">Your IT Requirements Aren't One-Size-Fits-All</p>
            <p className="text-lg text-white/70 leading-relaxed mb-4">
              Every business has a different technology environment. The number of users, devices, locations, applications, network infrastructure, security requirements, and level of support can all affect the scope of IT services.
            </p>
            <p className="text-lg text-white/70 leading-relaxed">
              That's why we offer flexible service options that can be adapted to your business requirements.
            </p>
          </div>

          <div className="w-full lg:w-2/3 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {benefits.map((benefit, idx) => {
              const Icon = benefit.icon;
              return (
                <div key={idx} className="bg-white/5 p-8 rounded-2xl border border-white/10 hover:bg-white/10 transition-colors">
                  <div className="w-12 h-12 bg-[#FF7A00]/20 rounded-xl flex items-center justify-center mb-6">
                    <Icon className="w-6 h-6 text-[#FF7A00]" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">{benefit.title}</h3>
                  <p className="text-white/60 leading-relaxed">{benefit.description}</p>
                </div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}
