import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/Button"

export function CTASection() {
  return (
    <section className="relative py-20 md:py-28 bg-gradient-to-b from-[#FFFFFF] via-[#F4F7FB] to-[#E8F2FC]/80 border-t border-slate-200 overflow-hidden">
      <div className="hero-grid absolute inset-0 pointer-events-none opacity-80" />
      <div className="container relative z-10 mx-auto px-4 md:px-6">
        <div className="max-w-4xl mx-auto bg-white border border-slate-200/90 rounded-3xl p-8 sm:p-12 md:p-14 text-center shadow-[0_20px_50px_-15px_rgba(13,37,71,0.1)]">
          <span className="inline-flex items-center px-3.5 py-1 rounded-full text-xs font-bold tracking-wider uppercase bg-[#E8F2FC] text-[#0768C7] border border-[#0768C7]/20 mb-5">
            24x7 Enterprise IT Support
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight text-[#0D2547] mb-4">
            Ready to Transform Your{" "}
            <span className="text-[#0768C7]">IT Experience?</span>
          </h2>
          <p className="text-slate-600 text-base sm:text-lg max-w-2xl mx-auto mb-8 leading-relaxed">
            Partner with certified infrastructure, cloud, and cybersecurity specialists for reliable operations and predictable growth.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="lg" asChild className="w-full sm:w-auto text-base sm:text-lg px-8">
              <Link href="/book">
                Talk to an Expert <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild className="w-full sm:w-auto text-base sm:text-lg px-8 border-[#0D2547] text-[#0D2547] hover:bg-[#0D2547] hover:text-white">
              <Link href="/services">Explore Services</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
