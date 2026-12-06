import { Headphones, MapPin, ArrowRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/Button";

export function SupportOptions() {
  return (
    <section className="py-12 md:py-20 lg:py-28 relative bg-[#F4F7FB] border-b border-slate-200/80">
      <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
        <div className="text-left sm:text-center max-w-3xl sm:mx-auto mb-10 md:mb-16">
          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight text-[#0D2547] mb-3 sm:mb-4">
            Choose the Right Support Option
          </h2>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            Select between remote assistance for quick resolutions or on-site support for hands-on technical requirements.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 lg:gap-12">
          
          {/* Remote Support */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 md:p-12 border border-slate-200 hover:border-[#0768C7]/40 transition-colors duration-200 flex flex-col">
            <div className="w-14 h-14 sm:w-16 sm:h-16 bg-[#E8F2FC] border border-[#0768C7]/20 rounded-2xl flex items-center justify-center mb-6 sm:mb-8">
              <Headphones className="w-7 h-7 sm:w-8 sm:h-8 text-[#0768C7]" />
            </div>
            <h3 className="text-2xl sm:text-3xl font-bold text-[#0D2547] mb-3 sm:mb-4">Remote Support</h3>
            <p className="text-slate-600 mb-6 sm:mb-8 leading-relaxed">
              Suitable for issues that can be diagnosed and resolved remotely.
            </p>
            
            <ul className="space-y-3 sm:space-y-4 mb-8 sm:mb-10 flex-grow">
              {["Software troubleshooting", "Application issues", "System configuration", "User support", "Certain connectivity issues", "General technical assistance"].map((item, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 sm:w-6 sm:h-6 text-[#0768C7] shrink-0 mt-0.5" />
                  <span className="text-slate-700 font-medium">{item}</span>
                </li>
              ))}
            </ul>
            
            <Button size="lg" variant="outline" asChild className="w-full min-h-[48px] py-3.5 rounded-full border-2 border-[#0D2547]/20 text-[#0D2547] hover:bg-[#E8F2FC] hover:border-[#0768C7] hover:text-[#0768C7] transition-all font-bold text-base">
              <a href="#service-form" className="inline-flex items-center justify-center">
                Choose Remote Support <ArrowRight className="ml-2 w-5 h-5" />
              </a>
            </Button>
          </div>

          {/* On-site Support */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 md:p-12 border-2 border-[#0768C7] flex flex-col">
            <div className="w-14 h-14 sm:w-16 sm:h-16 bg-[#0768C7] rounded-2xl flex items-center justify-center mb-6 sm:mb-8">
              <MapPin className="w-7 h-7 sm:w-8 sm:h-8 text-white" />
            </div>
            <h3 className="text-2xl sm:text-3xl font-bold text-[#0D2547] mb-3 sm:mb-4">On-site Support</h3>
            <p className="text-slate-600 mb-6 sm:mb-8 leading-relaxed">
              Suitable when physical access to equipment or infrastructure is required.
            </p>
            
            <ul className="space-y-3 sm:space-y-4 mb-8 sm:mb-10 flex-grow">
              {["Hardware issues", "Device installation", "Network equipment", "Office IT setup", "Physical troubleshooting", "Infrastructure support"].map((item, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 sm:w-6 sm:h-6 text-[#0768C7] shrink-0 mt-0.5" />
                  <span className="text-slate-700 font-medium">{item}</span>
                </li>
              ))}
            </ul>
            
            <Button size="lg" asChild className="w-full min-h-[48px] py-3.5 rounded-full font-bold text-base bg-[#0768C7] hover:bg-[#0553A1] text-white transition-colors">
              <a href="#service-form" className="inline-flex items-center justify-center">
                Choose On-site Support <ArrowRight className="ml-2 w-5 h-5" />
              </a>
            </Button>
          </div>

        </div>
      </div>
    </section>
  );
}
