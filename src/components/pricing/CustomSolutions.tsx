import Link from "next/link";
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
    },
    {
      name: "Dedicated IT Management",
      category: "Strategic Governance",
      icon: UserCheck,
    },
    {
      name: "Advanced Cybersecurity",
      category: "Zero Trust Protection",
      icon: ShieldCheck,
    },
    {
      name: "Cloud Migration & Mgt.",
      category: "AWS / Azure Hybrid",
      icon: Cloud,
    },
    {
      name: "Network Infrastructure",
      category: "Switching / SD-WAN",
      icon: Server,
    },
    {
      name: "Hardware Lifecycle Mgt.",
      category: "Procurement & Refresh",
      icon: Cpu,
    },
    {
      name: "Remote & On-Site Support",
      category: "24/7 Rapid Dispatch",
      icon: Headphones,
    },
    {
      name: "Customized Monitoring",
      category: "Real-time Telemetry",
      icon: Activity,
    },
    {
      name: "Backup & Disaster Recovery",
      category: "Immutable Snapshots",
      icon: Database,
    },
    {
      name: "Ongoing IT Consulting",
      category: "Business Advisory",
      icon: Sparkles,
    },
  ];

  return (
    <section className="py-20 md:py-28 relative bg-white border-b border-slate-200/80 overflow-hidden">
      <div className="absolute top-1/4 left-10 w-[450px] h-[450px] bg-[#E8F2FC]/60 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[450px] h-[450px] bg-[#F4F7FB] rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        <div className="bg-white rounded-[32px] p-8 sm:p-10 lg:p-14 shadow-lg shadow-slate-200/60 border border-slate-200 relative overflow-hidden flex flex-col lg:flex-row gap-12 lg:gap-14 items-center">
          
          {/* Top Navy-Cobalt Gradient Line */}
          <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#0D2547] via-[#0768C7] to-[#0D2547]" />

          {/* Left Column: Headline & Value Proposition */}
          <div className="w-full lg:w-5/12 flex flex-col justify-center">
            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight text-[#0D2547] mb-3 leading-tight">
              Custom IT Solutions
            </h2>
            
            <p className="text-xl font-bold text-[#0768C7] mb-5">
              Need Something More Specific?
            </p>

            <p className="text-slate-600 mb-4 leading-relaxed font-normal text-base">
              Not every business fits neatly into a standardized support plan. Your infrastructure may require specialized compliance, branch interconnects, or custom escalation protocols.
            </p>

            <p className="text-slate-600 mb-8 leading-relaxed font-normal text-base">
              If you have larger deployments, multi-region offices, or a hybrid cloud setup, our architects engineer a personalized SLA arrangement tailored precisely to your operational needs.
            </p>

            {/* Feature highlights */}
            <div className="flex flex-wrap gap-x-6 gap-y-2.5 mb-8 text-xs font-semibold text-[#0D2547]">
              <div className="inline-flex items-center gap-1.5">
                <Zap className="w-4 h-4 text-[#0768C7] shrink-0" />
                Guaranteed 15-Min Response
              </div>
              <div className="inline-flex items-center gap-1.5">
                <Shield className="w-4 h-4 text-[#0768C7] shrink-0" />
                Dedicated Senior Advisory
              </div>
              <div className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#0768C7] shrink-0" />
                Zero Long-Term Lock-Ins
              </div>
            </div>

            {/* Action CTA Button */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <Button size="lg" asChild className="rounded-full font-bold px-8 py-6 text-base bg-[#0768C7] hover:bg-[#0553A1] text-white shadow-lg shadow-[#0768C7]/20 transition-all duration-300">
                <Link href="/contact" className="inline-flex items-center gap-2">
                  Talk to an Expert 
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </Button>
              <span className="text-xs text-slate-500 font-medium">
                Free 30-min architectural audit
              </span>
            </div>
          </div>

          {/* Right Column: Capability Grid */}
          <div className="w-full lg:w-7/12 bg-[#F4F7FB] rounded-3xl p-6 sm:p-8 border border-slate-200/80">
            <div className="mb-5 pb-3 border-b border-slate-200">
              <h3 className="text-base sm:text-lg font-bold text-[#0D2547]">
                Custom Solutions Can Include
              </h3>
              <p className="text-xs text-slate-500">
                Select and bundle any combination of enterprise capabilities
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {customCapabilities.map((capability, idx) => {
                const Icon = capability.icon;
                return (
                  <div 
                    key={idx} 
                    className="group bg-white rounded-2xl p-3 sm:p-3.5 border border-slate-200/80 shadow-xs hover:shadow-md hover:border-[#0768C7]/40 transition-all duration-200 hover:-translate-y-0.5 flex items-center gap-3"
                  >
                    <div className="w-9 h-9 rounded-xl flex items-center justify-center border border-[#0768C7]/20 bg-[#E8F2FC] text-[#0768C7] shrink-0 transition-all duration-200 group-hover:bg-[#0768C7] group-hover:text-white">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs sm:text-sm font-bold text-[#0D2547] truncate">
                        {capability.name}
                      </p>
                      <p className="text-[10px] font-medium text-slate-500 uppercase tracking-wider truncate">
                        {capability.category}
                      </p>
                    </div>
                    <CheckCircle2 className="w-4 h-4 text-slate-300 group-hover:text-[#0768C7] shrink-0 transition-colors duration-200" />
                  </div>
                );
              })}
            </div>

            {/* Bottom Assurance Note */}
            <div className="mt-5 pt-4 border-t border-slate-200 flex items-center gap-2 text-xs text-slate-600 font-medium">
              <CheckCircle2 className="w-4 h-4 text-[#0768C7] shrink-0" />
              <span>Full SLA coverage, real-time dashboards, and assigned primary engineers included.</span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
