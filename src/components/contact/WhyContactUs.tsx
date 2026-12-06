import Link from "next/link";
import { ArrowRight, HelpCircle, Lightbulb, CheckCircle2, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/Button";

export function WhyContactUs() {
  return (
    <section className="py-12 md:py-20 lg:py-28 relative bg-white">
      <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
        <div className="text-left sm:text-center max-w-4xl sm:mx-auto mb-10 md:mb-16">
          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight text-[#0D2547] mb-4 sm:mb-6">
            Here When Your Business <br className="hidden md:block" />
            <span className="text-[#0768C7]">Needs IT Support</span>
          </h2>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed text-left sm:text-center">
            Technology plays an important role in keeping your business productive and connected. Whether you are dealing with an unexpected IT issue, planning a technology upgrade, or simply need guidance on the right solution, having the right IT partner can make the process easier.
          </p>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed text-left sm:text-center mt-4">
            Our team takes the time to understand your business, your current technology environment, and the challenges you are facing. From everyday IT questions to larger technology discussions, we&apos;re here to help you identify the right next step.
          </p>
        </div>

        <div className="mb-8 md:mb-12 text-left sm:text-center">
          <h3 className="text-xl sm:text-2xl font-bold text-[#0D2547]">
            How We Can Help
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 lg:gap-10">
          {/* Technical Questions */}
          <div className="bg-[#F4F7FB] rounded-3xl p-5 sm:p-8 md:p-10 border border-slate-200 hover:border-[#0768C7]/40 transition-colors duration-200">
            <div className="w-14 h-14 bg-[#E8F2FC] border border-[#0768C7]/20 rounded-2xl flex items-center justify-center mb-5 sm:mb-6">
              <HelpCircle className="w-7 h-7 text-[#0768C7]" />
            </div>
            <h4 className="text-xl sm:text-2xl font-bold text-[#0D2547] mb-3 sm:mb-4">Technical Questions</h4>
            <p className="text-slate-600 mb-5 sm:mb-6 leading-relaxed">
              Have a question about your hardware, software, network, cloud environment, or other IT systems? Reach out to our team for guidance and information.
            </p>
            <ul className="space-y-3">
              {["Computer or hardware issues", "Software-related questions", "Network connectivity concerns", "Cloud-related queries", "Security questions", "General IT troubleshooting"].map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#0768C7] shrink-0 mt-0.5" />
                  <span className="text-slate-700">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Business IT Consultation */}
          <div className="bg-[#F4F7FB] rounded-3xl p-5 sm:p-8 md:p-10 border border-slate-200 hover:border-[#0768C7]/40 transition-colors duration-200">
            <div className="w-14 h-14 bg-[#E8F2FC] border border-[#0768C7]/20 rounded-2xl flex items-center justify-center mb-5 sm:mb-6">
              <Lightbulb className="w-7 h-7 text-[#0768C7]" />
            </div>
            <h4 className="text-xl sm:text-2xl font-bold text-[#0D2547] mb-3 sm:mb-4">Business IT Consultation</h4>
            <p className="text-slate-600 mb-5 sm:mb-6 leading-relaxed">
              Planning to improve or upgrade your company&apos;s technology? Discuss your requirements with our team and explore possible approaches for your business.
            </p>
            <ul className="space-y-3">
              {["IT infrastructure planning", "Technology upgrades", "Cloud adoption", "Network improvements", "Cybersecurity requirements", "IT management needs", "Business growth and scalability"].map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#0768C7] shrink-0 mt-0.5" />
                  <span className="text-slate-700">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Service Information */}
          <div className="bg-[#F4F7FB] rounded-3xl p-5 sm:p-8 md:p-10 border border-slate-200 hover:border-[#0768C7]/40 transition-colors duration-200">
            <div className="w-14 h-14 bg-[#E8F2FC] border border-[#0768C7]/20 rounded-2xl flex items-center justify-center mb-5 sm:mb-6">
              <MessageSquare className="w-7 h-7 text-[#0768C7]" />
            </div>
            <h4 className="text-xl sm:text-2xl font-bold text-[#0D2547] mb-3 sm:mb-4">Service Information</h4>
            <p className="text-slate-600 mb-5 sm:mb-6 leading-relaxed">
              Not sure which service is right for your business? Contact us to learn more about our IT solutions and understand what type of support may fit your requirements.
            </p>
            <ul className="space-y-3">
              {[
                "Managed IT Support & Networking",
                "Server & Storage, Cloud Services & Cybersecurity",
                "IT Infrastructure Projects & Hardware Solutions",
                "IT Equipment Rental & Printer Solutions",
                "Website Development & Business Consulting"
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#0768C7] shrink-0 mt-0.5" />
                  <span className="text-slate-700">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Partnership & Immediate Support */}
          <div className="flex flex-col gap-6">
            <div className="bg-[#F4F7FB] rounded-3xl p-5 sm:p-8 md:p-10 border border-slate-200 hover:border-[#0768C7]/40 transition-colors duration-200 flex-1">
              <h4 className="text-xl font-bold text-[#0D2547] mb-3">Partnership &amp; Business Enquiries</h4>
              <p className="text-slate-600 leading-relaxed mb-4 text-sm">
                Looking to explore a business partnership, technology collaboration, or other professional opportunity?
              </p>
              <p className="text-slate-600 leading-relaxed text-sm">
                Share your requirements with our team and we&apos;ll direct your enquiry to the appropriate contact.
              </p>
            </div>
            
            <div className="bg-[#E8F2FC] rounded-3xl p-5 sm:p-8 md:p-10 border border-[#0768C7]/25 flex-1 flex flex-col justify-between">
              <div>
                <h4 className="text-xl font-bold text-[#0D2547] mb-3">Need Immediate Service Support?</h4>
                <p className="text-slate-700 leading-relaxed mb-6 text-sm">
                  If you already know which IT service you need, you don&apos;t need to use the general contact form. Use our dedicated service request process to provide details about your requirement.
                </p>
              </div>
              <Button asChild className="w-full min-h-[48px] bg-[#0768C7] text-white hover:bg-[#0553A1] rounded-full font-bold">
                <Link href="/book" className="inline-flex items-center justify-center">
                  Book a Service <ArrowRight className="ml-2 w-4 h-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
