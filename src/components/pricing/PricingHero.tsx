import Link from "next/link";
import Image from "next/image";
import { ArrowDown } from "lucide-react";

export function PricingHero() {
  return (
    <section className="relative pt-36 pb-20 md:pt-44 md:pb-28 overflow-hidden min-h-[580px] md:min-h-[640px] flex items-center justify-center bg-[#071326]">
      {/* Background Image (ChatGPT Image Sep 22, 2026, 10_21_40 PM) */}
      <Image 
        src="/images/pricing-hero-bg.webp" 
        alt="Pricing Hero Background" 
        fill 
        priority 
        sizes="100vw"
        className="object-cover object-center z-0" 
      />

      {/* Cinematic overlays tuned for 70% background brightness */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#040914]/50 via-[#071326]/25 to-[#040914]/50 z-0 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#040914]/40 via-transparent to-[#040914]/25 z-0 pointer-events-none" />

      {/* Subtle brand glow orbs */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#FF7A00]/15 rounded-full blur-[140px] -translate-y-1/2 translate-x-1/4 pointer-events-none z-0" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-blue-600/15 rounded-full blur-[120px] translate-y-1/3 -translate-x-1/4 pointer-events-none z-0" />

      {/* Smooth bottom blend into the PricingPlans section (#F8FAFC) */}
      <div className="absolute bottom-0 left-0 right-0 h-20 sm:h-28 bg-gradient-to-t from-[#F8FAFC] via-[#F8FAFC]/50 to-transparent z-[1] pointer-events-none" />

      <div className="container relative z-10 mx-auto px-6 text-center max-w-4xl">
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.1] text-white mb-6 drop-shadow-md">
          IT Support That Fits{" "}
          <span className="bg-gradient-to-r from-[#FFA800] to-[#FF7A00] bg-clip-text text-transparent">
            Your Business
          </span>
        </h1>
        <p className="text-lg sm:text-xl text-white/90 leading-relaxed max-w-2xl mx-auto mb-10 text-justify sm:text-center drop-shadow-sm font-medium">
          Choose the level of IT support that matches your business needs. From essential technical assistance to complete IT management, our flexible service options are designed to support businesses at different stages of growth.
        </p>
        
        <p className="text-sm text-white/80 mb-8 drop-shadow-sm">
          Need a customized solution?{" "}
          <Link href="/contact" className="text-[#FF7A00] hover:text-[#FFA800] font-semibold underline underline-offset-4">
            Contact us to discuss your requirements.
          </Link>
        </p>

        <a href="#pricing-plans" className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white hover:bg-white/20 transition-all shadow-lg hover:scale-105">
          <ArrowDown className="w-5 h-5 animate-bounce" />
        </a>
      </div>
    </section>
  );
}

