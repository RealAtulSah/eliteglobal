import Link from "next/link";
import { ArrowDown } from "lucide-react";

export function PricingHero() {
  return (
    <section className="relative pt-36 pb-20 md:pt-44 md:pb-28 overflow-hidden bg-[#172554]">
      {/* Background and overlays */}
      <div className="absolute inset-0 bg-grid-white/[0.02] bg-[length:32px_32px] z-0" />
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#FF7A00]/10 rounded-full blur-[150px] -translate-y-1/2 translate-x-1/4 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-900/20 rounded-full blur-[120px] translate-y-1/3 -translate-x-1/4 pointer-events-none" />

      <div className="container relative z-10 mx-auto px-6 text-center max-w-4xl">
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.1] text-white mb-6">
          IT Support That Fits{" "}
          <span className="bg-gradient-to-r from-[#FFA800] to-[#FF7A00] bg-clip-text text-transparent">
            Your Business
          </span>
        </h1>
        <p className="text-lg sm:text-xl text-white/70 leading-relaxed max-w-2xl mx-auto mb-10 text-justify sm:text-center">
          Choose the level of IT support that matches your business needs. From essential technical assistance to complete IT management, our flexible service options are designed to support businesses at different stages of growth.
        </p>
        
        <p className="text-sm text-white/50 mb-8">
          Need a customized solution?{" "}
          <Link href="/contact" className="text-[#FF7A00] hover:text-[#FFA800] underline underline-offset-4">
            Contact us to discuss your requirements.
          </Link>
        </p>

        <a href="#pricing-plans" className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-white/5 border border-white/10 text-white hover:bg-white/10 transition-colors">
          <ArrowDown className="w-5 h-5 animate-bounce" />
        </a>
      </div>
    </section>
  );
}
