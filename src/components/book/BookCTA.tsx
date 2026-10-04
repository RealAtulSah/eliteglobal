import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";

export function BookCTA() {
  return (
    <section className="py-24 relative overflow-hidden bg-[#FF7A00]">
      <div className="absolute inset-0 bg-[url('/images/noise.png')] opacity-10 mix-blend-overlay" />
      
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-white/10 rounded-full blur-[100px] -translate-y-1/2 pointer-events-none" />
      
      <div className="container relative z-10 mx-auto px-6 text-center max-w-4xl">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight text-white mb-6">
          Ready to Get Started?
        </h2>
        <p className="text-lg text-white/90 max-w-2xl mx-auto mb-10 leading-relaxed text-justify sm:text-center">
          Tell us what your business needs, and let's find the right IT support for you.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
          <Button size="lg" className="w-full sm:w-auto rounded-full font-semibold px-8 py-6 text-base bg-white hover:bg-gray-100 text-[#FF7A00] shadow-xl shadow-black/10" asChild>
            <a href="#service-form" className="flex items-center gap-2">
              Submit Your Service Request <ArrowRight className="w-5 h-5" />
            </a>
          </Button>
          <div className="flex flex-col sm:flex-row items-center gap-2">
            <span className="text-white/80 text-sm">Need to Ask a Question First?</span>
            <Link href="/contact" className="text-white font-bold hover:text-white/90 transition-colors flex items-center gap-1">
              Contact Us <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
