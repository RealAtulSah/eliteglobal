import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";

export function BookCTA() {
  return (
    <section className="py-20 md:py-24 relative overflow-hidden bg-gradient-to-br from-[#F4F7FB] via-[#E8F2FC] to-[#FFFFFF] border-t border-slate-200/80">
      <div className="container relative z-10 mx-auto px-6 max-w-5xl">
        <div className="bg-white rounded-3xl p-10 md:p-16 border border-slate-200 shadow-lg shadow-[#0768C7]/10 text-center relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#0D2547] via-[#0768C7] to-[#0D2547]" />

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight text-[#0D2547] mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto mb-10 leading-relaxed">
            Tell us what your business needs, and let&apos;s find the right IT support for you.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <Button size="lg" className="w-full sm:w-auto rounded-full font-semibold px-8 py-6 text-base bg-[#0768C7] hover:bg-[#0553A1] text-white shadow-lg shadow-[#0768C7]/20" asChild>
              <a href="#service-form" className="flex items-center gap-2">
                Submit Your Service Request <ArrowRight className="w-5 h-5" />
              </a>
            </Button>
            <div className="flex flex-col sm:flex-row items-center gap-2">
              <span className="text-slate-600 text-sm">Need to Ask a Question First?</span>
              <Link href="/contact" className="text-[#0768C7] font-bold hover:text-[#0553A1] transition-colors flex items-center gap-1">
                Contact Us <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
