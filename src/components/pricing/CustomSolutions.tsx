import { 
  Building2, 
  UserCheck, 
  ShieldCheck, 
  Cloud, 
  Server, 
  Cpu, 
  Headphones, 
  Activity, 
  Database, 
  Sparkles, 
  ArrowRight, 
  CheckCircle2, 
  Shield, 
  Zap 
} from "lucide-react";
import { Button } from "@/components/ui/Button";

export function CustomSolutions() {
  const customCapabilities = [
    {
      name: "Multi-Location Support",
      category: "Enterprise Scale",
      icon: Building2,
      badgeColor: "bg-sky-50 text-sky-600 border-sky-200/70 group-hover:bg-sky-500 group-hover:text-white",
      hoverBorder: "hover:border-sky-300 hover:shadow-sky-500/10",
    },
    {
      name: "Dedicated IT Management",
      category: "Strategic Governance",
      icon: UserCheck,
      badgeColor: "bg-indigo-50 text-indigo-600 border-indigo-200/70 group-hover:bg-indigo-500 group-hover:text-white",
      hoverBorder: "hover:border-indigo-300 hover:shadow-indigo-500/10",
    },
    {
      name: "Advanced Cybersecurity",
      category: "Zero Trust Protection",
      icon: ShieldCheck,
      badgeColor: "bg-emerald-50 text-emerald-600 border-emerald-200/70 group-hover:bg-emerald-500 group-hover:text-white",
      hoverBorder: "hover:border-emerald-300 hover:shadow-emerald-500/10",
    },
    {
      name: "Cloud Migration & Mgt.",
      category: "AWS / Azure Hybrid",
      icon: Cloud,
      badgeColor: "bg-blue-50 text-blue-600 border-blue-200/70 group-hover:bg-blue-500 group-hover:text-white",
      hoverBorder: "hover:border-blue-300 hover:shadow-blue-500/10",
    },
    {
      name: "Network Infrastructure",
      category: "Cisco / SD-WAN",
      icon: Server,
      badgeColor: "bg-orange-50 text-[#FF7A00] border-orange-200/70 group-hover:bg-[#FF7A00] group-hover:text-white",
      hoverBorder: "hover:border-orange-300 hover:shadow-orange-500/10",
    },
    {
      name: "Hardware Lifecycle Mgt.",
      category: "Procurement & Refresh",
      icon: Cpu,
      badgeColor: "bg-purple-50 text-purple-600 border-purple-200/70 group-hover:bg-purple-500 group-hover:text-white",
      hoverBorder: "hover:border-purple-300 hover:shadow-purple-500/10",
    },
    {
      name: "Remote & On-Site Support",
      category: "24/7 Rapid Dispatch",
      icon: Headphones,
      badgeColor: "bg-rose-50 text-rose-600 border-rose-200/70 group-hover:bg-rose-500 group-hover:text-white",
      hoverBorder: "hover:border-rose-300 hover:shadow-rose-500/10",
    },
    {
      name: "Customized Monitoring",
      category: "Real-time Telemetry",
      icon: Activity,
      badgeColor: "bg-teal-50 text-teal-600 border-teal-200/70 group-hover:bg-teal-500 group-hover:text-white",
      hoverBorder: "hover:border-teal-300 hover:shadow-teal-500/10",
    },
    {
      name: "Backup & Disaster Recovery",
      category: "Immutable Snapshots",
      icon: Database,
      badgeColor: "bg-cyan-50 text-cyan-600 border-cyan-200/70 group-hover:bg-cyan-500 group-hover:text-white",
      hoverBorder: "hover:border-cyan-300 hover:shadow-cyan-500/10",
    },
    {
      name: "Ongoing IT Consulting",
      category: "vCIO Roadmapping",
      icon: Sparkles,
      badgeColor: "bg-amber-50 text-amber-600 border-amber-200/70 group-hover:bg-amber-500 group-hover:text-white",
      hoverBorder: "hover:border-amber-300 hover:shadow-amber-500/10",
    },
  ];

  return (
    <section className="py-20 md:py-28 relative bg-[#FAF9F6] border-b border-gray-200/70 overflow-hidden">
      {/* Subtle ambient lighting orbs */}
      <div className="absolute top-1/4 left-10 w-[500px] h-[500px] bg-orange-200/15 rounded-full blur-3xl pointer-events-none -z-0" />
      <div className="absolute bottom-10 right-10 w-[500px] h-[500px] bg-sky-200/15 rounded-full blur-3xl pointer-events-none -z-0" />

      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        <div className="bg-white rounded-[32px] p-8 sm:p-10 lg:p-14 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.06)] border border-gray-200/80 relative overflow-hidden flex flex-col lg:flex-row gap-12 lg:gap-14 items-center">
          
          {/* Top Multi-Color Gradient Line */}
          <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#FF7A00] via-sky-400 via-indigo-500 to-emerald-400" />

          {/* Left Column: Headline & Value Proposition */}
          <div className="w-full lg:w-5/12 flex flex-col justify-center">
            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight text-[#0B1220] mb-3 leading-tight">
              Custom IT Solutions
            </h2>
            
            <p className="text-xl font-bold text-[#FF7A00] mb-5">
              Need Something More Specific?
            </p>

            <p className="text-gray-600 mb-4 leading-relaxed font-normal text-base">
              Not every business fits neatly into a standardized support plan. Your infrastructure may require specialized compliance, branch interconnects, or custom escalation protocols.
            </p>

            <p className="text-gray-600 mb-8 leading-relaxed font-normal text-base">
              If you have larger deployments, multi-region offices, or a hybrid cloud setup, our architects engineer a personalized SLA arrangement tailored precisely to your operational needs.
            </p>

            {/* Feature highlights */}
            <div className="flex flex-wrap gap-x-6 gap-y-2.5 mb-8 text-xs font-semibold text-gray-700">
              <div className="inline-flex items-center gap-1.5 text-sky-800">
                <Zap className="w-4 h-4 text-sky-600 shrink-0" />
                Guaranteed 15-Min Response
              </div>
              <div className="inline-flex items-center gap-1.5 text-indigo-800">
                <Shield className="w-4 h-4 text-indigo-600 shrink-0" />
                Dedicated Senior vCIO
              </div>
              <div className="inline-flex items-center gap-1.5 text-emerald-800">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                Zero Long-Term Lock-Ins
              </div>
            </div>

            {/* Action CTA Button */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <Button size="lg" asChild className="rounded-full font-bold px-8 py-6 text-base bg-[#FF7A00] hover:bg-[#E66900] text-white shadow-lg shadow-[#FF7A00]/25 transition-all duration-300 hover:shadow-xl hover:shadow-[#FF7A00]/35 hover:-translate-y-0.5">
                <a href="/contact" className="inline-flex items-center gap-2">
                  Talk to an Expert 
                  <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
                </a>
              </Button>
              <span className="text-xs text-gray-500 font-medium">
                Free 30-min architectural audit
              </span>
            </div>
          </div>

          {/* Right Column: Colorful Interactive Capability Grid */}
          <div className="w-full lg:w-7/12 bg-gray-50/70 rounded-3xl p-6 sm:p-8 border border-gray-200/70 shadow-inner">
            <div className="mb-5 pb-3 border-b border-gray-200/60">
              <h3 className="text-base sm:text-lg font-bold text-[#0B1220]">
                Custom Solutions Can Include
              </h3>
              <p className="text-xs text-gray-500">
                Select and bundle any combination of enterprise capabilities
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {customCapabilities.map((capability, idx) => {
                const Icon = capability.icon;
                return (
                  <div 
                    key={idx} 
                    className={`group bg-white rounded-2xl p-3 sm:p-3.5 border border-gray-200/70 shadow-2xs hover:shadow-md ${capability.hoverBorder} transition-all duration-200 hover:-translate-y-0.5 flex items-center gap-3`}
                  >
                    <div className={`w-9 h-9 rounded-xl flex items-center justify-center border shrink-0 transition-all duration-200 shadow-2xs ${capability.badgeColor}`}>
                      <Icon className="w-4 h-4 transition-transform duration-200 group-hover:scale-110" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs sm:text-sm font-bold text-[#0B1220] group-hover:text-gray-900 truncate">
                        {capability.name}
                      </p>
                      <p className="text-[10px] font-medium text-gray-500 uppercase tracking-wider truncate">
                        {capability.category}
                      </p>
                    </div>
                    <CheckCircle2 className="w-4 h-4 text-gray-300 group-hover:text-emerald-500 shrink-0 transition-colors duration-200" />
                  </div>
                );
              })}
            </div>

            {/* Bottom Assurance Note */}
            <div className="mt-5 pt-4 border-t border-gray-200/60 flex items-center gap-2 text-xs text-gray-500 font-medium">
              <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
              <span>Full SLA coverage, real-time dashboards, and assigned primary engineers included.</span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

