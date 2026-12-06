import Link from "next/link";
import { ArrowDown, ArrowRight, ShieldCheck, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/Button";

export function BookHero() {
  return (
    <section className="pt-36 pb-20 md:pt-44 md:pb-24 bg-[#F4F7FB] border-b border-slate-200">
      <div className="container mx-auto px-6 text-center max-w-4xl">
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.1] text-[#0D2547] mb-6">
          Get the IT Support <br className="hidden sm:block" />
          <span className="text-[#0768C7]">
            Your Business Needs
          </span>
        </h1>

        <p className="text-lg sm:text-xl text-slate-600 leading-relaxed max-w-2xl mx-auto mb-8 font-medium">
          Tell us what your business needs help with. Choose from our 12 specialized service categories, pick a specific nested service if needed, and our team will contact you to plan the next steps.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-[#0D2547] font-semibold mb-10">
          <span className="inline-flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-[#0768C7]" />
            Remote &amp; On-Site Options
          </span>
          <span className="inline-flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-[#0768C7]" />
            Certified Infrastructure Engineers
          </span>
          <span className="inline-flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-[#0768C7]" />
            Fast Response &amp; Clear Scope
          </span>
        </div>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button size="lg" asChild className="rounded-full font-bold px-8 py-6 text-base bg-[#0768C7] hover:bg-[#0553A1] text-white transition-colors">
            <a href="#service-form" className="inline-flex items-center gap-2">
              Start Your Service Request <ArrowDown className="w-5 h-5" />
            </a>
          </Button>
          <Button size="lg" variant="outline" asChild className="rounded-full font-bold px-8 py-6 text-base border-2 border-[#0D2547]/20 text-[#0D2547] hover:bg-[#E8F2FC] hover:border-[#0768C7] hover:text-[#0768C7]">
            <Link href="/services" className="inline-flex items-center gap-2">
              Browse Full Catalog <ArrowRight className="w-4 h-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
