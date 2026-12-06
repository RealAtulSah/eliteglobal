"use client";

import { ArrowRight, Send, Search, PhoneCall, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/Button";

export function WhatHappensNext() {
  const steps = [
    {
      num: "01",
      title: "Send Your Message",
      icon: Send,
      desc: "Fill out the contact form and tell us what you need help with. You can include information about your business, your current IT environment, a technical challenge, or any questions you may have.",
      list: [
        "Your basic contact details",
        "Company information",
        "Your area of interest",
        "IT challenges you're experiencing",
        "Questions or requirements",
        "Additional information that may help us understand your enquiry"
      ]
    },
    {
      num: "02",
      title: "We Review Your Request",
      icon: Search,
      desc: "Once your enquiry is submitted, our team reviews the information you've provided. We look at the nature of your requirement and determine what type of information or support may be appropriate.",
      note: "For technical or service-related enquiries, providing as much relevant information as possible can help us understand your requirements more clearly."
    },
    {
      num: "03",
      title: "We Get in Touch",
      icon: PhoneCall,
      desc: "A member of our team will contact you using the details provided in your enquiry. Depending on your request, we may discuss:",
      list: [
        "Your current IT setup",
        "The issue you're experiencing",
        "Your business requirements",
        "Your preferred type of support",
        "Possible service options",
        "Next steps"
      ]
    },
    {
      num: "04",
      title: "Find the Right Solution",
      icon: CheckCircle,
      desc: "After understanding your requirements, we'll discuss the appropriate next step. This could include:",
      list: [
        "Providing additional information",
        "Scheduling a consultation",
        "Recommending a suitable service",
        "Arranging remote support",
        "Discussing on-site support",
        "Moving forward with a service request"
      ],
      note: "The goal is to make sure the next step is aligned with your actual business requirement."
    }
  ];

  return (
    <section className="py-12 md:py-20 lg:py-28 relative bg-white border-t border-slate-200/80">
      <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
        <div className="text-left sm:text-center max-w-3xl sm:mx-auto mb-10 md:mb-16">
          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight text-[#0D2547] mb-3 sm:mb-4">
            What Happens Next?
          </h2>
          <p className="text-lg sm:text-xl font-semibold text-[#0768C7] mb-4 sm:mb-6">A Simple Way to Get Started</p>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed text-left sm:text-center">
            Getting in touch with an IT service provider shouldn&apos;t be complicated. We&apos;ve designed our enquiry process to keep things straightforward and transparent.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 lg:gap-10 relative z-10 mb-12 md:mb-16">
          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <div key={step.num} className="bg-[#F4F7FB] rounded-3xl p-5 sm:p-8 md:p-10 border border-slate-200 hover:border-[#0768C7]/40 transition-colors duration-200">
                <div className="flex items-center gap-4 mb-5 sm:mb-6">
                  <span className="text-4xl font-black text-[#0768C7]/20">{step.num}</span>
                  <div className="w-12 h-12 bg-white border border-[#0768C7]/20 rounded-xl flex items-center justify-center shrink-0">
                    <Icon className="w-6 h-6 text-[#0768C7]" />
                  </div>
                </div>
                
                <h3 className="text-xl sm:text-2xl font-bold text-[#0D2547] mb-3 sm:mb-4 relative z-10">{step.title}</h3>
                <p className="text-slate-600 leading-relaxed mb-5 sm:mb-6 relative z-10 text-sm md:text-base">{step.desc}</p>
                
                {step.list && (
                  <ul className="space-y-2.5 sm:space-y-3 relative z-10 mb-4">
                    {step.list.map((item, i) => (
                      <li key={i} className="flex items-start gap-3 text-sm md:text-base">
                        <div className="w-1.5 h-1.5 rounded-full bg-[#0768C7] shrink-0 mt-2" />
                        <span className="text-slate-700">{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
                
                {step.note && (
                  <div className="mt-5 sm:mt-6 p-4 bg-[#E8F2FC] rounded-xl border border-[#0768C7]/20 relative z-10">
                    <p className="text-sm text-[#0D2547] font-medium leading-relaxed">{step.note}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <div className="bg-[#E8F2FC] border-y border-[#0768C7]/20 py-10 sm:py-14 relative overflow-hidden w-full mt-6 sm:mt-8">
        <div className="container mx-auto px-4 sm:px-6 max-w-7xl relative z-10 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-6 sm:gap-8">
          <div className="text-left">
            <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-[#0D2547] mb-2">Ready to discuss your IT requirements?</h3>
            <p className="text-slate-600">Our team is ready to help you find the right solution.</p>
          </div>
          <Button 
            size="lg" 
            onClick={(e) => {
              e.preventDefault();
              const element = document.getElementById("contact-form");
              if (element) {
                const y = element.getBoundingClientRect().top + window.scrollY - 80;
                const lenis = (window as unknown as { lenis?: { scrollTo: (y: number) => void } }).lenis;
                if (lenis) {
                  lenis.scrollTo(y);
                } else {
                  window.scrollTo({ top: y, behavior: "smooth" });
                }
              }
            }}
            className="w-full md:w-auto min-h-[48px] rounded-full font-bold px-8 py-3.5 text-base bg-[#0768C7] hover:bg-[#0553A1] text-white transition-colors shrink-0 cursor-pointer"
          >
            Talk to Our Team <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
        </div>
      </div>
    </section>
  );
}
