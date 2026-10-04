import Link from "next/link";
import { ArrowDown } from "lucide-react";
import { Button } from "@/components/ui/Button";

export function BookHero() {
  return (
    <section className="relative flex items-center justify-center min-h-screen overflow-hidden bg-black">
      {/* Background and overlays */}
      <video 
        autoPlay 
        loop 
        muted 
        playsInline
        preload="auto"
        poster="/posters/unified_enterprise_it_ecosystem.webp"
        className="absolute inset-0 w-full h-full object-cover z-0"
      >
        <source src="/videos/unified_enterprise_it_ecosystem.mp4" type="video/mp4" />
      </video>

      {/* Cinematic overlays tuned for 70% background brightness */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#040914]/50 via-[#071326]/25 to-[#040914]/50 z-0 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#040914]/40 via-transparent to-[#040914]/25 z-0 pointer-events-none" />
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#FF7A00]/10 rounded-full blur-[150px] -translate-y-1/2 translate-x-1/4 pointer-events-none z-0" />

      <div className="container relative z-10 mx-auto px-6 text-center max-w-4xl">

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.1] text-white mb-6">
          Get the IT Support <br className="hidden sm:block" />
          <span className="bg-gradient-to-r from-[#FFA800] to-[#FF7A00] bg-clip-text text-transparent">
            Your Business Needs
          </span>
        </h1>
        <p className="text-lg sm:text-xl text-white/70 leading-relaxed max-w-2xl mx-auto mb-10 text-justify sm:text-center">
          Tell us what your business needs help with. Select a service, share a few details about your requirement, and our team will get in touch to discuss the next steps.
        </p>
        
        <Button size="lg" asChild className="rounded-full font-bold px-8 py-6 text-base bg-[#FF7A00] hover:bg-[#E66900] text-white shadow-[0_8px_25px_rgba(255,122,0,0.4)] transition-all">
          <a href="#service-form">
            Start Your Service Request <ArrowDown className="ml-2 w-5 h-5 animate-bounce" />
          </a>
        </Button>
      </div>
    </section>
  );
}
