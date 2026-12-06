import { Activity, ShieldCheck, Headphones, Target, Settings2, TrendingUp } from "lucide-react";

export function WhyBookWithUs() {
  const reasons = [
    {
      title: "Proactive Support",
      desc: "Identify and address IT issues before they become larger disruptions.",
      icon: Activity
    },
    {
      title: "Experienced IT Services",
      desc: "Access support across hardware, software, networks, servers, cloud, security, and IT management.",
      icon: ShieldCheck
    },
    {
      title: "Flexible Support Options",
      desc: "Choose remote or on-site assistance depending on your requirement.",
      icon: Headphones
    },
    {
      title: "Business-Focused Approach",
      desc: "IT support designed around your operational needs and technology environment.",
      icon: Target
    },
    {
      title: "One IT Services Partner",
      desc: "Manage multiple areas of your IT environment through one service provider.",
      icon: Settings2
    },
    {
      title: "Scalable Solutions",
      desc: "Support your changing technology requirements as your business grows.",
      icon: TrendingUp
    }
  ];

  return (
    <section className="py-20 md:py-28 relative overflow-hidden bg-white border-b border-slate-200/80">
      <div className="absolute top-0 right-0 w-[460px] h-[460px] bg-[#E8F2FC]/70 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/4 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[460px] h-[460px] bg-[#F4F7FB] rounded-full blur-[120px] translate-y-1/3 -translate-x-1/4 pointer-events-none" />

      <div className="container relative z-10 mx-auto px-6 max-w-7xl">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16 items-center">
          
          <div className="w-full lg:w-1/3 text-center lg:text-left">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight text-[#0D2547] mb-6">
              Why Book With Us?
            </h2>
            <p className="text-xl font-bold text-[#0768C7] mb-6">IT Support Built Around Your Business</p>
            <p className="text-lg text-slate-600 leading-relaxed">
              Every business has different technology requirements. Our approach focuses on understanding your environment and providing support based on what you actually need.
            </p>
          </div>

          <div className="w-full lg:w-2/3 grid grid-cols-1 md:grid-cols-2 gap-6">
            {reasons.map((reason, idx) => {
              const Icon = reason.icon;
              return (
                <div key={idx} className="bg-[#F4F7FB] p-6 rounded-2xl border border-slate-200 hover:border-[#0768C7]/40 hover:shadow-lg hover:shadow-[#0768C7]/10 transition-all duration-300">
                  <div className="flex items-center gap-4 mb-3">
                    <div className="w-10 h-10 rounded-full bg-[#E8F2FC] border border-[#0768C7]/20 flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5 text-[#0768C7]" />
                    </div>
                    <h3 className="text-lg font-bold text-[#0D2547]">{reason.title}</h3>
                  </div>
                  <p className="text-slate-600 text-sm leading-relaxed pl-14">
                    {reason.desc}
                  </p>
                </div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}
