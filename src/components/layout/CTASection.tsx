import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/Button"

export function CTASection() {
  return (
    <section className="py-20 md:py-24 bg-[#F4F7FB] border-t border-slate-200">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-4xl mx-auto bg-white border border-slate-200 rounded-2xl p-8 sm:p-12 md:p-14 text-center shadow-sm">
          <p className="text-xs font-bold tracking-widest uppercase text-[#0768C7] mb-3">
            24x7 Enterprise IT Support
          </p>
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
            <Button
              size="lg"
              variant="outline"
              asChild
              className="w-full sm:w-auto text-base sm:text-lg px-8 border-[#0D2547] text-[#0D2547] hover:bg-[#0D2547] hover:text-white"
            >
              <Link href="/services">Explore Services</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
