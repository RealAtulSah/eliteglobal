import Link from "next/link";
import { ArrowRight, HelpCircle, Lightbulb, CheckCircle2, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/Button";

export function WhyContactUs() {
  return (
    <section className="py-20 md:py-28 relative bg-white border-t border-gray-100">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="text-center max-w-4xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight text-[#172554] mb-6">
            Here When Your Business <br className="hidden md:block" />
            <span className="text-[#FF7A00]">Needs IT Support</span>
          </h2>
          <p className="text-lg text-gray-600 leading-relaxed text-justify">
            Technology plays an important role in keeping your business productive and connected. Whether you are dealing with an unexpected IT issue, planning a technology upgrade, or simply need guidance on the right solution, having the right IT partner can make the process easier.
          </p>
          <p className="text-lg text-gray-600 leading-relaxed text-justify mt-4">
            Our team takes the time to understand your business, your current technology environment, and the challenges you are facing. From everyday IT questions to larger technology discussions, we're here to help you identify the right next step.
          </p>
        </div>

        <div className="mb-12 text-center">
          <h3 className="text-2xl font-bold text-gray-900 inline-block pb-2 border-b-4 border-[#FF7A00]">
            How We Can Help
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {/* Technical Questions */}
          <div className="bg-gray-50 rounded-[2rem] p-8 md:p-10 border border-gray-100 hover:shadow-xl transition-shadow duration-300">
            <div className="w-14 h-14 bg-[#FF7A00]/10 rounded-2xl flex items-center justify-center mb-6">
              <HelpCircle className="w-7 h-7 text-[#FF7A00]" />
            </div>
            <h4 className="text-2xl font-bold text-[#172554] mb-4">Technical Questions</h4>
            <p className="text-gray-600 mb-6 leading-relaxed">
              Have a question about your hardware, software, network, cloud environment, or other IT systems? Reach out to our team for guidance and information.
            </p>
            <ul className="space-y-3">
              {["Computer or hardware issues", "Software-related questions", "Network connectivity concerns", "Cloud-related queries", "Security questions", "General IT troubleshooting"].map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                  <span className="text-gray-700">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Business IT Consultation */}
          <div className="bg-gray-50 rounded-[2rem] p-8 md:p-10 border border-gray-100 hover:shadow-xl transition-shadow duration-300">
            <div className="w-14 h-14 bg-[#FF7A00]/10 rounded-2xl flex items-center justify-center mb-6">
              <Lightbulb className="w-7 h-7 text-[#FF7A00]" />
            </div>
            <h4 className="text-2xl font-bold text-[#172554] mb-4">Business IT Consultation</h4>
            <p className="text-gray-600 mb-6 leading-relaxed">
              Planning to improve or upgrade your company's technology? Discuss your requirements with our team and explore possible approaches for your business.
            </p>
            <ul className="space-y-3">
              {["IT infrastructure planning", "Technology upgrades", "Cloud adoption", "Network improvements", "Cybersecurity requirements", "IT management needs", "Business growth and scalability"].map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                  <span className="text-gray-700">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Service Information */}
          <div className="bg-gray-50 rounded-[2rem] p-8 md:p-10 border border-gray-100 hover:shadow-xl transition-shadow duration-300">
            <div className="w-14 h-14 bg-[#FF7A00]/10 rounded-2xl flex items-center justify-center mb-6">
              <MessageSquare className="w-7 h-7 text-[#FF7A00]" />
            </div>
            <h4 className="text-2xl font-bold text-[#172554] mb-4">Service Information</h4>
            <p className="text-gray-600 mb-6 leading-relaxed">
              Not sure which service is right for your business? Contact us to learn more about our IT solutions and understand what type of support may fit your requirements.
            </p>
            <ul className="space-y-3">
              {["Hardware & Software Support", "Network Management", "Cloud Services & Cybersecurity", "Managed IT Services", "Remote & On-site Support"].map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                  <span className="text-gray-700">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Partnership & Immediate Support */}
          <div className="flex flex-col gap-6">
            <div className="bg-[#172554] rounded-[2rem] p-8 md:p-10 border border-[#172554] hover:shadow-xl transition-shadow duration-300 flex-1">
              <h4 className="text-xl font-bold text-white mb-3">Partnership & Business Enquiries</h4>
              <p className="text-blue-100/80 leading-relaxed mb-4 text-sm">
                Looking to explore a business partnership, technology collaboration, or other professional opportunity?
              </p>
              <p className="text-blue-100/80 leading-relaxed text-sm">
                Share your requirements with our team and we'll direct your enquiry to the appropriate contact.
              </p>
            </div>
            
            <div className="bg-[#FF7A00] rounded-[2rem] p-8 md:p-10 border border-[#FF7A00] shadow-lg shadow-[#FF7A00]/20 flex-1 flex flex-col justify-between">
              <div>
                <h4 className="text-xl font-bold text-white mb-3">Need Immediate Service Support?</h4>
                <p className="text-white/90 leading-relaxed mb-6 text-sm">
                  If you already know which IT service you need, you don't need to use the general contact form. Use our dedicated service request process to provide details about your requirement.
                </p>
              </div>
              <Button asChild className="w-full bg-white text-[#FF7A00] hover:bg-gray-100 rounded-full font-bold shadow-md">
                <Link href="/book">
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
