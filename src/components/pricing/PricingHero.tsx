import Link from "next/link";
import { ArrowDown, ArrowRight, ShieldCheck, Layers, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/Button";

export function PricingHero() {
  return (
    <section className="relative pt-36 pb-20 md:pt-44 md:pb-24 overflow-hidden bg-gradient-to-b from-[#FFFFFF] via-[#F4F7FB] to-[#FFFFFF] border-b border-slate-200/80">
      {/* Soft light-blue accent washes */}
      <div className="absolute top-0 right-0 w-[520px] h-[520px] bg-[#E8F2FC] rounded-full blur-[120px] -translate-y-1/2 translate-x-1/4 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[420px] h-[420px] bg-[#0768C7]/8 rounded-full blur-[110px] translate-y-1/3 -translate-x-1/4 pointer-events-none" />

      <div className="container relative z-10 mx-auto px-6 text-center max-w-4xl">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#E8F2FC] border border-[#0768C7]/20 text-[#0768C7] text-xs font-bold uppercase tracking-wider mb-6">
          <Layers className="w-3.5 h-3.5" />
          Transparent IT Support Tiers
        </div>

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.1] text-[#0D2547] mb-6">
          IT Support That Fits{" "}
          <span className="text-[#0768C7]">
            Your Business
          </span>
        </h1>

        <p className="text-lg sm:text-xl text-slate-600 leading-relaxed max-w-2xl mx-auto mb-8 font-medium">
          Choose the level of IT support that matches your business needs. From essential technical assistance to complete IT management, our flexible service options are designed to support businesses at different stages of growth.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-[#0D2547] font-semibold mb-10">
          <span className="inline-flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-[#0768C7]" />
            Predictable Monthly Plans
          </span>
          <span className="inline-flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-[#0768C7]" />
            Enterprise-Grade SLAs
          </span>
          <span className="inline-flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-[#0768C7]" />
            12 Specialized Service Categories
          </span>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10">
          <Button size="lg" asChild className="rounded-full font-bold px-8 py-6 text-base bg-[#0768C7] hover:bg-[#0553A1] text-white shadow-lg shadow-[#0768C7]/20">
            <a href="#pricing-plans" className="inline-flex items-center gap-2">
              Explore Support Plans <ArrowDown className="w-4 h-4" />
            </a>
          </Button>
          <Button size="lg" variant="outline" asChild className="rounded-full font-bold px-8 py-6 text-base border-2 border-[#0D2547]/20 text-[#0D2547] hover:bg-[#E8F2FC] hover:border-[#0768C7] hover:text-[#0768C7]">
            <Link href="/contact" className="inline-flex items-center gap-2">
              Request Custom Quote <ArrowRight className="w-4 h-4" />
            </Link>
          </Button>
        </div>

        <p className="text-sm text-slate-600">
          Need a customized solution?{" "}
          <Link href="/contact" className="text-[#0768C7] hover:text-[#0553A1] font-semibold underline underline-offset-4">
            Contact us to discuss your requirements.
          </Link>
        </p>
      </div>
    </section>
  );
}
