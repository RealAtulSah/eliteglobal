import Link from "next/link"
import Image from "next/image"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/Button"

export function CTASection() {
  return (
    <section 
      className="relative pt-32 pb-20 md:pt-40 md:pb-24 z-0 bg-fixed bg-cover bg-center"
      style={{ backgroundImage: 'url("/cta-new-bg.webp")' }}
    >
      {/* Dark overlay to ensure text readability */}
      <div className="absolute inset-0 bg-[#0a101a]/60 z-0" />

      <div className="container relative z-10 mx-auto px-4 text-center">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight text-white mb-8">
          Ready to Transform Your IT Experience?
        </h2>

        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button size="lg" asChild className="w-full sm:w-auto text-lg px-8 shadow-[0_0_20px_rgba(232,108,20,0.4)] hover:shadow-[0_0_30px_rgba(232,108,20,0.6)] transition-all">
            <Link href="/book">
              Talk to an Expert <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
          </Button>
          <Button size="lg" variant="outline" asChild className="w-full sm:w-auto text-lg px-8">
            <Link href="/services">Explore Services</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
