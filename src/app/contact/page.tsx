import { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Mail, Phone, Clock } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { WhyContactUs } from "@/components/contact/WhyContactUs";
import { WhatHappensNext } from "@/components/contact/WhatHappensNext";
import { FAQSection } from "@/components/contact/FAQSection";
import { servicesCatalog } from "@/data/servicesCatalog";

export const metadata: Metadata = {
  title: "Contact Us | Elite Global IT Services",
  description: "Get in touch with Elite Global IT Services to discuss your IT needs.",
};

export default function ContactPage() {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      {/* HERO SECTION */}
      <section className="pt-24 pb-12 sm:pt-28 sm:pb-16 md:pt-36 md:pb-24 bg-[#F4F7FB] border-b border-slate-200">
        <div className="container mx-auto px-4 sm:px-6 md:px-12 lg:px-24 text-left sm:text-center max-w-4xl">
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.1] text-[#0D2547] mb-5 sm:mb-6">
            Let&apos;s Talk About <br className="hidden sm:block" />
            <span className="text-[#0768C7]">
              Your IT Needs
            </span>
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-slate-600 leading-relaxed max-w-2xl sm:mx-auto mb-8 sm:mb-10 font-medium">
            Have a question, need expert advice, or want to discuss your IT requirements? Our team is here to help you find the right solution for your business.
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4">
            <Button size="lg" asChild className="w-full sm:w-auto min-h-[48px] rounded-full font-bold px-8 py-3.5 text-base bg-[#0768C7] hover:bg-[#0553A1] text-white">
              <a href="#contact-form" className="inline-flex items-center justify-center gap-2">
                Send an Enquiry <ArrowRight className="w-4 h-4" />
              </a>
            </Button>
            <Button size="lg" variant="outline" asChild className="w-full sm:w-auto min-h-[48px] rounded-full font-bold px-8 py-3.5 text-base border-2 border-[#0D2547]/20 text-[#0D2547] hover:bg-[#E8F2FC] hover:border-[#0768C7] hover:text-[#0768C7]">
              <Link href="/book" className="inline-flex items-center justify-center">
                Book a Specific Service
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <WhyContactUs />

      {/* CONTACT SECTION */}
      <section id="contact-form" className="py-12 md:py-20 lg:py-28 relative bg-[#F4F7FB] scroll-mt-24 border-t border-slate-200/80">
        <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
          <div className="flex flex-col lg:flex-row gap-8 sm:gap-12 lg:gap-16">
            {/* Left: Contact Form */}
            <div className="w-full lg:w-3/5 bg-white rounded-3xl p-5 sm:p-8 md:p-12 border border-slate-200">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0D2547] mb-6 sm:mb-8">
                Tell Us How We Can Help
              </h2>
              
              <form className="space-y-5 sm:space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
                  {/* Full Name */}
                  <div className="space-y-2">
                    <label htmlFor="fullName" className="text-sm font-semibold text-[#0D2547]">Full Name</label>
                    <input 
                      type="text" 
                      id="fullName"
                      placeholder="John Doe"
                      className="w-full min-h-[48px] px-4 py-3 text-base sm:text-sm rounded-xl border border-slate-200 text-[#0D2547] placeholder:text-slate-400 focus:border-[#0768C7] focus:ring-2 focus:ring-[#0768C7]/20 outline-none transition-all bg-white"
                    />
                  </div>
                  {/* Business Email */}
                  <div className="space-y-2">
                    <label htmlFor="email" className="text-sm font-semibold text-[#0D2547]">Business Email</label>
                    <input 
                      type="email" 
                      id="email"
                      placeholder="john@company.com"
                      className="w-full min-h-[48px] px-4 py-3 text-base sm:text-sm rounded-xl border border-slate-200 text-[#0D2547] placeholder:text-slate-400 focus:border-[#0768C7] focus:ring-2 focus:ring-[#0768C7]/20 outline-none transition-all bg-white"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
                  {/* Company Name */}
                  <div className="space-y-2">
                    <label htmlFor="company" className="text-sm font-semibold text-[#0D2547]">Company Name</label>
                    <input 
                      type="text" 
                      id="company"
                      placeholder="Your Company"
                      className="w-full min-h-[48px] px-4 py-3 text-base sm:text-sm rounded-xl border border-slate-200 text-[#0D2547] placeholder:text-slate-400 focus:border-[#0768C7] focus:ring-2 focus:ring-[#0768C7]/20 outline-none transition-all bg-white"
                    />
                  </div>
                  {/* Phone Number */}
                  <div className="space-y-2">
                    <label htmlFor="phone" className="text-sm font-semibold text-[#0D2547]">Phone Number</label>
                    <input 
                      type="tel" 
                      id="phone"
                      placeholder="+91 XXXXX XXXXX"
                      className="w-full min-h-[48px] px-4 py-3 text-base sm:text-sm rounded-xl border border-slate-200 text-[#0D2547] placeholder:text-slate-400 focus:border-[#0768C7] focus:ring-2 focus:ring-[#0768C7]/20 outline-none transition-all bg-white"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
                  {/* Subject */}
                  <div className="space-y-2">
                    <label htmlFor="subject" className="text-sm font-semibold text-[#0D2547]">Subject</label>
                    <input 
                      type="text" 
                      id="subject"
                      placeholder="How can we help?"
                      className="w-full min-h-[48px] px-4 py-3 text-base sm:text-sm rounded-xl border border-slate-200 text-[#0D2547] placeholder:text-slate-400 focus:border-[#0768C7] focus:ring-2 focus:ring-[#0768C7]/20 outline-none transition-all bg-white"
                    />
                  </div>
                  {/* How Can We Help? */}
                  <div className="space-y-2">
                    <label htmlFor="service" className="text-sm font-semibold text-[#0D2547]">How Can We Help?</label>
                    <select 
                      id="service"
                      className="w-full min-h-[48px] px-4 py-3 text-base sm:text-sm rounded-xl border border-slate-200 text-[#0D2547] focus:border-[#0768C7] focus:ring-2 focus:ring-[#0768C7]/20 outline-none transition-all bg-white"
                    >
                      <option value="">Select a service category</option>
                      {servicesCatalog.map((category) => (
                        <option key={category.id} value={category.slug}>
                          {category.categoryNumber}. {category.title}
                          {category.comingSoon ? " (Coming Soon)" : ""}
                        </option>
                      ))}
                      <option value="not-sure">Not Sure / General Enquiry</option>
                    </select>
                  </div>
                </div>

                {/* Message */}
                <div className="space-y-2">
                  <label htmlFor="message" className="text-sm font-semibold text-[#0D2547]">Message</label>
                  <textarea 
                    id="message"
                    rows={4}
                    placeholder="Tell us more about your IT needs..."
                    className="w-full min-h-[48px] px-4 py-3 text-base sm:text-sm rounded-xl border border-slate-200 text-[#0D2547] placeholder:text-slate-400 focus:border-[#0768C7] focus:ring-2 focus:ring-[#0768C7]/20 outline-none transition-all resize-none bg-white"
                  ></textarea>
                </div>

                <Button type="submit" className="w-full sm:w-auto min-h-[48px] px-8 py-3.5 rounded-full text-base font-bold bg-[#0768C7] hover:bg-[#0553A1] text-white transition-colors">
                  Send Message <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </form>
            </div>

            {/* Right: Contact Information */}
            <div className="w-full lg:w-2/5 flex flex-col justify-center">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0D2547] mb-4 sm:mb-6">
                Have a Question?
              </h2>
              <p className="text-base sm:text-lg text-slate-600 mb-8 sm:mb-10">
                Reach out to our team and we&apos;ll get back to you.
              </p>

              <div className="space-y-6 sm:space-y-8">
                {/* Email */}
                <div className="flex items-start gap-4 sm:gap-5">
                  <div className="w-12 h-12 rounded-2xl bg-[#E8F2FC] border border-[#0768C7]/20 flex items-center justify-center shrink-0">
                    <Mail className="w-6 h-6 text-[#0768C7]" />
                  </div>
                  <div className="min-w-0">
                    <h4 className="text-sm font-bold uppercase tracking-wider text-slate-500 mb-1">Email</h4>
                    <a href="mailto:support@yourcompany.com" className="inline-flex items-center min-h-[44px] text-base sm:text-lg font-semibold text-[#0D2547] hover:text-[#0768C7] transition-colors break-all">
                      support@yourcompany.com
                    </a>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-start gap-4 sm:gap-5">
                  <div className="w-12 h-12 rounded-2xl bg-[#E8F2FC] border border-[#0768C7]/20 flex items-center justify-center shrink-0">
                    <Phone className="w-6 h-6 text-[#0768C7]" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold uppercase tracking-wider text-slate-500 mb-1">Phone</h4>
                    <a href="tel:+910000000000" className="inline-flex items-center min-h-[44px] text-base sm:text-lg font-semibold text-[#0D2547] hover:text-[#0768C7] transition-colors">
                      +91 XXXXX XXXXX
                    </a>
                  </div>
                </div>

                {/* Business Hours */}
                <div className="flex items-start gap-4 sm:gap-5">
                  <div className="w-12 h-12 rounded-2xl bg-[#E8F2FC] border border-[#0768C7]/20 flex items-center justify-center shrink-0">
                    <Clock className="w-6 h-6 text-[#0768C7]" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold uppercase tracking-wider text-slate-500 mb-1">Business Hours</h4>
                    <p className="text-base sm:text-lg font-semibold text-[#0D2547]">
                      Monday - Friday<br />
                      <span className="text-slate-600 font-medium">9:00 AM - 6:00 PM</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <WhatHappensNext />
      <FAQSection />

      {/* BOTTOM CTA */}
      <section className="py-12 md:py-20 lg:py-24 bg-[#F4F7FB] border-t border-slate-200">
        <div className="container mx-auto px-4 sm:px-6 max-w-5xl">
          <div className="bg-white rounded-3xl p-6 sm:p-10 md:p-16 border border-slate-200 text-center">
            <h2 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#0D2547] mb-4 sm:mb-6">
              Let&apos;s Find the Right IT Solution for Your Business
            </h2>
            <p className="text-base sm:text-lg text-slate-600 max-w-3xl mx-auto mb-8 sm:mb-10 leading-relaxed">
              Whether you have a technical question, need help with an existing IT environment, or are planning your next technology upgrade, we&apos;re ready to understand your requirements.
            </p>
            
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-4 sm:gap-6">
              <div className="flex flex-col items-center w-full sm:w-auto">
                <span className="text-slate-600 mb-2 sm:mb-3 text-sm md:text-base font-medium">Have a question?</span>
                <Button size="lg" asChild className="w-full sm:w-auto min-h-[48px] text-base px-8 py-3.5 transition-colors bg-[#0768C7] hover:bg-[#0553A1] text-white rounded-full font-bold">
                  <a href="#contact-form" className="inline-flex items-center justify-center">
                    Contact Our Team <ArrowRight className="ml-2 w-5 h-5" />
                  </a>
                </Button>
              </div>
              <div className="flex flex-col items-center w-full sm:w-auto">
                <span className="text-slate-600 mb-2 sm:mb-3 text-sm md:text-base font-medium">Need a Specific Service?</span>
                <Button size="lg" variant="outline" asChild className="w-full sm:w-auto min-h-[48px] text-base px-8 py-3.5 rounded-full border-2 border-[#0D2547]/20 text-[#0D2547] hover:bg-[#E8F2FC] hover:border-[#0768C7] hover:text-[#0768C7] font-bold">
                  <Link href="/book" className="inline-flex items-center justify-center">
                    Book a Service <ArrowRight className="ml-2 w-5 h-5" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
