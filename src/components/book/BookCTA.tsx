import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";

export function BookCTA() {
  return (
    <section className="py-12 md:py-20 lg:py-24 bg-[#F4F7FB] border-t border-slate-200">
      <div className="container mx-auto px-4 sm:px-6 max-w-5xl">
        <div className="bg-white rounded-3xl p-6 sm:p-10 md:p-16 border border-slate-200 text-center">
          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight text-[#0D2547] mb-4 sm:mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto mb-8 sm:mb-10 leading-relaxed">
            Tell us what your business needs, and let&apos;s find the right IT support for you.
          </p>
          
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-4 sm:gap-6">
            <Button size="lg" className="w-full sm:w-auto min-h-[48px] rounded-full font-semibold px-8 py-3.5 text-base bg-[#0768C7] hover:bg-[#0553A1] text-white" asChild>
              <a href="#service-form" className="flex items-center justify-center gap-2">
                Submit Your Service Request <ArrowRight className="w-5 h-5" />
              </a>
            </Button>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2">
              <span className="text-slate-600 text-sm">Need to Ask a Question First?</span>
              <Link href="/contact" className="min-h-[44px] inline-flex items-center text-[#0768C7] font-bold hover:text-[#0553A1] transition-colors gap-1 px-2">
                Contact Us <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
