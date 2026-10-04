import { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Mail, Phone, Clock } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { WhyContactUs } from "@/components/contact/WhyContactUs";
import { WhatHappensNext } from "@/components/contact/WhatHappensNext";
import { FAQSection } from "@/components/contact/FAQSection";

export const metadata: Metadata = {
  title: "Contact Us | Elite Global IT Services",
  description: "Get in touch with Elite Global IT Services to discuss your IT needs.",
};

export default function ContactPage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* ═══════════ HERO SECTION ═══════════ */}
      <section className="relative flex flex-col items-center justify-start md:justify-center min-h-0 md:min-h-screen pt-16 pb-12 md:pt-20 md:pb-0 overflow-hidden bg-black bg-[url('/images/contact-bg.png')] bg-cover bg-center">
        {/* Dark overlay to ensure text readability */}
        <div className="absolute inset-0 bg-black/30 z-0 pointer-events-none" />
        <div className="absolute inset-0 bg-grid-white/[0.02] bg-[length:32px_32px] z-0" />
        
        {/* Glow effects */}
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#FF7A00]/10 rounded-full blur-[150px] -translate-y-1/2 translate-x-1/4 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-900/10 rounded-full blur-[120px] translate-y-1/3 -translate-x-1/4 pointer-events-none" />

        <div className="container relative z-10 mx-auto px-6 md:px-12 lg:px-24 text-center max-w-4xl">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.1] text-white mb-6">
            Let's Talk About <br className="hidden sm:block" />
            <span className="bg-gradient-to-r from-[#FFA800] to-[#FF7A00] bg-clip-text text-transparent">
              Your IT Needs
            </span>
          </h1>
          <p className="text-lg sm:text-xl text-white/70 leading-relaxed text-justify sm:text-center">
            Have a question, need expert advice, or want to discuss your IT
            requirements? Our team is here to help you find the right solution
            for your business.
          </p>
        </div>
      </section>

      <WhyContactUs />

      {/* ═══════════ CONTACT SECTION ═══════════ */}
      <section id="contact-form" className="py-20 md:py-28 relative bg-gray-50 scroll-mt-[200px]">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="flex flex-col lg:flex-row gap-12 lg:gap-20">
            {/* Left: Contact Form */}
            <div className="w-full lg:w-3/5 bg-white rounded-3xl p-8 md:p-12 shadow-[0_8px_30px_rgba(0,0,0,0.04)] border border-gray-100">
              <h2 className="text-3xl font-bold text-gray-900 mb-8">
                Tell Us How We Can Help
              </h2>
              
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Full Name */}
                  <div className="space-y-2">
                    <label htmlFor="fullName" className="text-sm font-semibold text-gray-700">Full Name</label>
                    <input 
                      type="text" 
                      id="fullName"
                      placeholder="John Doe"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#FF7A00] focus:ring-2 focus:ring-[#FF7A00]/20 outline-none transition-all"
                    />
                  </div>
                  {/* Business Email */}
                  <div className="space-y-2">
                    <label htmlFor="email" className="text-sm font-semibold text-gray-700">Business Email</label>
                    <input 
                      type="email" 
                      id="email"
                      placeholder="john@company.com"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#FF7A00] focus:ring-2 focus:ring-[#FF7A00]/20 outline-none transition-all"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Company Name */}
                  <div className="space-y-2">
                    <label htmlFor="company" className="text-sm font-semibold text-gray-700">Company Name</label>
                    <input 
                      type="text" 
                      id="company"
                      placeholder="Your Company"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#FF7A00] focus:ring-2 focus:ring-[#FF7A00]/20 outline-none transition-all"
                    />
                  </div>
                  {/* Phone Number */}
                  <div className="space-y-2">
                    <label htmlFor="phone" className="text-sm font-semibold text-gray-700">Phone Number</label>
                    <input 
                      type="tel" 
                      id="phone"
                      placeholder="+91 xxxxx xxxxx"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#FF7A00] focus:ring-2 focus:ring-[#FF7A00]/20 outline-none transition-all"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Subject */}
                  <div className="space-y-2">
                    <label htmlFor="subject" className="text-sm font-semibold text-gray-700">Subject</label>
                    <input 
                      type="text" 
                      id="subject"
                      placeholder="How can we help?"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#FF7A00] focus:ring-2 focus:ring-[#FF7A00]/20 outline-none transition-all"
                    />
                  </div>
                  {/* How Can We Help? */}
                  <div className="space-y-2">
                    <label htmlFor="service" className="text-sm font-semibold text-gray-700">How Can We Help?</label>
                    <select 
                      id="service"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#FF7A00] focus:ring-2 focus:ring-[#FF7A00]/20 outline-none transition-all bg-white"
                    >
                      <option value="">Select a service</option>
                      <option value="hardware">Hardware Support</option>
                      <option value="software">Software Support</option>
                      <option value="network">Network Management</option>
                      <option value="cloud">Cloud Services</option>
                      <option value="cybersecurity">Cybersecurity</option>
                      <option value="managed">Managed IT Services</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                </div>

                {/* Message */}
                <div className="space-y-2">
                  <label htmlFor="message" className="text-sm font-semibold text-gray-700">Message</label>
                  <textarea 
                    id="message"
                    rows={4}
                    placeholder="Tell us more about your IT needs..."
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#FF7A00] focus:ring-2 focus:ring-[#FF7A00]/20 outline-none transition-all resize-none"
                  ></textarea>
                </div>

                <Button className="w-full sm:w-auto px-8 py-4 rounded-full text-base font-bold bg-[#FF7A00] hover:bg-[#E66900] text-white shadow-lg shadow-[#FF7A00]/25 transition-all">
                  Send Message <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </form>
            </div>

            {/* Right: Contact Information */}
            <div className="w-full lg:w-2/5 flex flex-col justify-center">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Have a Question?
              </h2>
              <p className="text-lg text-gray-600 mb-10 text-justify">
                Reach out to our team and we'll get back to you.
              </p>

              <div className="space-y-8">
                {/* Email */}
                <div className="flex items-start gap-5">
                  <div className="w-12 h-12 rounded-2xl bg-[#FF7A00]/10 flex items-center justify-center shrink-0">
                    <Mail className="w-6 h-6 text-[#FF7A00]" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold uppercase tracking-wider text-gray-500 mb-1">Email</h4>
                    <a href="mailto:support@yourcompany.com" className="text-lg font-semibold text-gray-900 hover:text-[#FF7A00] transition-colors">
                      support@yourcompany.com
                    </a>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-start gap-5">
                  <div className="w-12 h-12 rounded-2xl bg-[#FF7A00]/10 flex items-center justify-center shrink-0">
                    <Phone className="w-6 h-6 text-[#FF7A00]" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold uppercase tracking-wider text-gray-500 mb-1">Phone</h4>
                    <a href="tel:+910000000000" className="text-lg font-semibold text-gray-900 hover:text-[#FF7A00] transition-colors">
                      +91 XXXXX XXXXX
                    </a>
                  </div>
                </div>

                {/* Business Hours */}
                <div className="flex items-start gap-5">
                  <div className="w-12 h-12 rounded-2xl bg-[#FF7A00]/10 flex items-center justify-center shrink-0">
                    <Clock className="w-6 h-6 text-[#FF7A00]" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold uppercase tracking-wider text-gray-500 mb-1">Business Hours</h4>
                    <p className="text-lg font-semibold text-gray-900">
                      Monday – Friday<br />
                      <span className="text-gray-600 font-medium">9:00 AM – 6:00 PM</span>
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

      {/* ═══════════ BOTTOM CTA ═══════════ */}
      <section className="py-24 relative overflow-hidden bg-gradient-to-br from-orange-600 via-[#D95F12] to-orange-900">
        <div className="absolute inset-0 bg-[url('/images/noise.png')] opacity-10 mix-blend-overlay" />
        
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-white/10 rounded-full blur-[100px] -translate-y-1/2 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-black/10 rounded-full blur-[100px] translate-y-1/2 pointer-events-none" />
        
        <div className="container relative z-10 mx-auto px-6 text-center max-w-4xl">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white mb-6">
            Let’s Find the Right IT Solution for Your Business
          </h2>
          <p className="text-lg text-white/90 max-w-3xl mx-auto mb-10 leading-relaxed text-justify sm:text-center">
            Whether you have a technical question, need help with an existing IT environment, or are planning your next technology upgrade, we're ready to understand your requirements.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-8">
            <div className="flex flex-col items-center">
              <span className="text-white/90 mb-3 text-sm md:text-base font-medium">Have a question?</span>
              <Button size="lg" asChild className="w-full sm:w-auto text-lg px-8 py-6 shadow-xl transition-all bg-white hover:bg-gray-100 text-orange-600 rounded-full font-bold">
                <Link href="/contact">
                  Contact Our Team <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
              </Button>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-white/90 mb-3 text-sm md:text-base font-medium">Need a Specific Service?</span>
              <Button size="lg" variant="outline" asChild className="w-full sm:w-auto text-lg px-8 py-6 rounded-full border-2 border-white text-white hover:bg-white/10 hover:text-white font-bold">
                <Link href="/book">
                  Book a Service <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
