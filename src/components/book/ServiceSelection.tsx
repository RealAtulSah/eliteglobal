"use client";

import {
  Headphones,
  Network,
  Server,
  Cloud,
  ShieldCheck,
  Building2,
  Monitor,
  Laptop,
  Keyboard,
  Printer,
  Globe,
  Briefcase,
  Layers,
  ArrowRight,
  MessageSquare,
} from "lucide-react";
import { servicesCatalog } from "@/data/servicesCatalog";
import { Button } from "@/components/ui/Button";

const categoryIconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  "managed-it-services": Headphones,
  "network-management": Network,
  "server-and-storage": Server,
  "cloud-services": Cloud,
  cybersecurity: ShieldCheck,
  "it-infrastructure-projects": Building2,
  "hardware-solutions": Monitor,
  "it-equipment-rental": Laptop,
  "peripherals-and-accessories": Keyboard,
  "printer-solution": Printer,
  "web-design-and-development": Globe,
  "business-consulting": Briefcase,
};

function selectAndScroll(categorySlug: string, subServiceSlug = "") {
  window.dispatchEvent(
    new CustomEvent("book:select-service", {
      detail: { categorySlug, subServiceSlug },
    })
  );
  const el = document.getElementById("service-form");
  if (el) {
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

export function ServiceSelection() {
  return (
    <section className="py-12 md:py-20 lg:py-28 relative bg-white">
      <div className="mx-auto px-4 sm:px-6 max-w-7xl">
        <div className="text-left sm:text-center max-w-3xl sm:mx-auto mb-10 md:mb-16">
          <p className="text-xs font-bold uppercase tracking-widest text-[#0768C7] mb-3">
            12 Specialized Service Categories
          </p>
          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight text-[#0D2547] mb-3 sm:mb-4">
            Tell Us What You Need
          </h2>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            Click any category or nested service below to pre-fill your request, or select &quot;Talk to Expert&quot; if you want our team to recommend the right fit.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {servicesCatalog.map((category) => {
            const Icon = categoryIconMap[category.slug] || Layers;
            return (
              <div
                key={category.id}
                className="bg-[#F4F7FB] rounded-2xl border border-slate-200 hover:border-[#0768C7]/40 transition-colors duration-200 flex flex-col p-5 sm:p-6 group"
              >
                <div className="flex items-start justify-between gap-3 mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-xl bg-[#E8F2FC] border border-[#0768C7]/20 text-[#0768C7] flex items-center justify-center shrink-0 group-hover:bg-[#0768C7] group-hover:text-white transition-colors">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#0768C7] block">
                        Category {category.categoryNumber}
                      </span>
                      <h3 className="text-lg font-bold text-[#0D2547] leading-snug">
                        {category.title}
                      </h3>
                    </div>
                  </div>
                  {category.comingSoon && (
                    <span className="shrink-0 px-2.5 py-0.5 rounded-md text-[11px] font-bold bg-[#E8F2FC] text-[#0768C7] border border-[#0768C7]/30">
                      Coming Soon
                    </span>
                  )}
                </div>

                <p className="text-slate-600 text-sm leading-relaxed mb-4">
                  {category.summary || category.tagline}
                </p>

                {category.subServices.length > 0 && (
                  <div className="mb-5 flex-1">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-2">
                      Included Services ({category.subServices.length})
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {category.subServices.map((sub) => (
                        <button
                          key={sub.id}
                          type="button"
                          onClick={() => selectAndScroll(category.slug, sub.slug)}
                          className="min-h-[40px] text-left px-3 py-1.5 rounded-lg text-xs font-medium bg-white border border-slate-200 text-[#0D2547] hover:border-[#0768C7] hover:bg-[#E8F2FC] hover:text-[#0768C7] transition-colors cursor-pointer"
                        >
                          {sub.title}
                          {sub.comingSoon ? " (Coming Soon)" : ""}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                <button
                  type="button"
                  onClick={() => selectAndScroll(category.slug)}
                  className="mt-auto min-h-[48px] pt-3 border-t border-slate-200/80 w-full flex items-center justify-between text-sm font-bold text-[#0768C7] hover:text-[#0553A1] transition-colors cursor-pointer"
                >
                  <span>Select {category.title}</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </button>
              </div>
            );
          })}
        </div>

        {/* Talk to Expert Option Card */}
        <div className="mt-8 bg-[#E8F2FC] rounded-2xl p-5 sm:p-8 border border-[#0768C7]/25 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-5 sm:gap-6">
          <div className="flex items-start sm:items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-white border border-[#0768C7]/20 text-[#0768C7] flex items-center justify-center shrink-0">
              <MessageSquare className="w-6 h-6" aria-hidden="true" />
            </div>
            <div>
              <h3 className="text-lg sm:text-xl font-bold text-[#0D2547] mb-1">
                Talk to Expert
              </h3>
              <p className="text-slate-600 text-sm sm:text-base">
                Tell us about your requirement and our team will identify the appropriate IT services for your business.
              </p>
            </div>
          </div>
          <Button
            type="button"
            aria-label="Talk to Expert - pre-fill service request form"
            onClick={() => selectAndScroll("talk-to-expert")}
            className="w-full md:w-auto min-h-[48px] shrink-0 rounded-full font-bold px-7 py-3.5 bg-[#0768C7] hover:bg-[#0553A1] text-white cursor-pointer"
          >
            Talk to Expert <ArrowRight className="ml-2 w-4 h-4" aria-hidden="true" />
          </Button>
        </div>
      </div>
    </section>
  );
}
