import Link from "next/link";
import { ArrowRight, Calendar } from "lucide-react";
import { Button } from "@/components/ui/Button";

export function PricingCTA() {
  return (
    <section className="py-20 md:py-24 relative overflow-hidden bg-gradient-to-br from-[#F4F7FB] via-[#E8F2FC] to-[#FFFFFF] border-t border-slate-200/80">
      <div className="container relative z-10 mx-auto px-6 max-w-5xl">
        <div className="bg-white rounded-3xl p-10 md:p-16 border border-slate-200 shadow-lg shadow-[#0768C7]/10 text-center relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#0D2547] via-[#0768C7] to-[#0D2547]" />

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#0D2547] mb-6">
            Not Sure Which Plan Fits Your Business?
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto mb-10 leading-relaxed">
            Tell us about your IT environment and requirements. We&apos;ll help you understand the available support options.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="lg" className="w-full sm:w-auto rounded-full font-semibold px-8 py-6 text-base bg-[#0768C7] hover:bg-[#0553A1] text-white shadow-lg shadow-[#0768C7]/20" asChild>
              <Link href="/contact" className="flex items-center gap-2">
                Talk to an Expert <ArrowRight className="w-5 h-5" />
              </Link>
            </Button>
            
            <Button size="lg" variant="outline" className="w-full sm:w-auto rounded-full font-semibold px-8 py-6 text-base border-2 border-[#0D2547]/20 text-[#0D2547] hover:bg-[#E8F2FC] hover:border-[#0768C7] hover:text-[#0768C7]" asChild>
              <Link href="/book" className="flex items-center gap-2">
                <Calendar className="w-5 h-5" />
                Book a Service
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
