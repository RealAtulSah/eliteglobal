import Link from "next/link";
import { ArrowRight, Calendar } from "lucide-react";
import { Button } from "@/components/ui/Button";

export function PricingCTA() {
  return (
    <section className="py-12 md:py-20 lg:py-24 bg-[#F4F7FB] border-t border-slate-200">
      <div className="container mx-auto px-4 sm:px-6 max-w-5xl">
        <div className="bg-white rounded-3xl p-6 sm:p-10 md:p-16 border border-slate-200 text-center">
          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#0D2547] mb-4 sm:mb-6">
            Not Sure Which Plan Fits Your Business?
          </h2>
          <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto mb-8 sm:mb-10 leading-relaxed">
            Tell us about your IT environment and requirements. We&apos;ll help you understand the available support options.
          </p>
          
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4">
            <Button size="lg" className="w-full sm:w-auto min-h-[48px] rounded-full font-semibold px-8 py-3.5 text-base bg-[#0768C7] hover:bg-[#0553A1] text-white" asChild>
              <Link href="/contact" className="flex items-center justify-center gap-2">
                Talk to an Expert <ArrowRight className="w-5 h-5" />
              </Link>
            </Button>
            
            <Button size="lg" variant="outline" className="w-full sm:w-auto min-h-[48px] rounded-full font-semibold px-8 py-3.5 text-base border-2 border-[#0D2547]/20 text-[#0D2547] hover:bg-[#E8F2FC] hover:border-[#0768C7] hover:text-[#0768C7]" asChild>
              <Link href="/book" className="flex items-center justify-center gap-2">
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
