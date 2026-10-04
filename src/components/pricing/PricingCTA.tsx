import Link from "next/link";
import { ArrowRight, Calendar } from "lucide-react";
import { Button } from "@/components/ui/Button";

export function PricingCTA() {
  return (
    <section className="py-24 relative overflow-hidden bg-gradient-to-br from-orange-600 via-[#D95F12] to-orange-900">
      <div className="absolute inset-0 bg-[url('/images/noise.png')] opacity-10 mix-blend-overlay" />
      
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-white/10 rounded-full blur-[100px] -translate-y-1/2 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-black/20 rounded-full blur-[100px] translate-y-1/2 pointer-events-none" />
      
      <div className="container relative z-10 mx-auto px-6 text-center max-w-4xl">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white mb-6">
          Not Sure Which Plan Fits Your Business?
        </h2>
        <p className="text-lg text-white/70 max-w-2xl mx-auto mb-10 leading-relaxed text-justify sm:text-center">
          Tell us about your IT environment and requirements. We'll help you understand the available support options.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
          <Button size="lg" className="w-full sm:w-auto rounded-full font-semibold px-8 py-6 text-base bg-white hover:bg-gray-100 text-orange-600 shadow-xl shadow-black/10" asChild>
            <Link href="/contact" className="flex items-center gap-2">
              Talk to an Expert <ArrowRight className="w-5 h-5" />
            </Link>
          </Button>
          
          <Button size="lg" variant="outline" className="w-full sm:w-auto rounded-full font-semibold px-8 py-6 text-base border-white/20 text-white hover:bg-white/10 hover:border-white/30" asChild>
            <Link href="/book" className="flex items-center gap-2">
              <Calendar className="w-5 h-5" />
              Book a Service
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
