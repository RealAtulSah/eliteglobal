"use client";

import Link from "next/link";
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
    <section className="py-20 md:py-28 relative bg-[#F8FAFC]">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight text-[#172554] mb-4">
            What Happens Next?
          </h2>
          <p className="text-xl font-medium text-[#FF7A00] mb-6">A Simple Way to Get Started</p>
          <p className="text-lg text-gray-600 leading-relaxed text-justify md:text-center">
            Getting in touch with an IT service provider shouldn't be complicated. We've designed our enquiry process to keep things straightforward and transparent.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 relative z-10 mb-16">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <div key={step.num} className="bg-white rounded-[2rem] p-8 md:p-10 border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-32 h-32 bg-[#FF7A00]/5 rounded-bl-[100px] transition-transform duration-500 group-hover:scale-110" />
                
                <div className="flex items-center gap-4 mb-6 relative z-10">
                  <span className="text-4xl font-black text-gray-200">{step.num}</span>
                  <div className="w-12 h-12 bg-[#FF7A00]/10 rounded-xl flex items-center justify-center shrink-0">
                    <Icon className="w-6 h-6 text-[#FF7A00]" />
                  </div>
                </div>
                
                <h3 className="text-2xl font-bold text-[#172554] mb-4 relative z-10">{step.title}</h3>
                <p className="text-gray-600 leading-relaxed mb-6 relative z-10 text-sm md:text-base">{step.desc}</p>
                
                {step.list && (
                  <ul className="space-y-3 relative z-10 mb-4">
                    {step.list.map((item, i) => (
                      <li key={i} className="flex items-start gap-3 text-sm md:text-base">
                        <div className="w-1.5 h-1.5 rounded-full bg-[#FF7A00] shrink-0 mt-2" />
                        <span className="text-gray-700">{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
                
                {step.note && (
                  <div className="mt-6 p-4 bg-blue-50/50 rounded-xl border border-blue-100/50 relative z-10">
                    <p className="text-sm text-[#172554]/80 font-medium leading-relaxed">{step.note}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <div className="bg-[#172554] py-16 relative overflow-hidden w-full shadow-2xl mt-12">
        <div className="absolute top-0 left-0 w-[300px] h-[300px] bg-[#FF7A00]/20 rounded-full blur-[80px] -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
        <div className="container mx-auto px-6 max-w-7xl relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="text-left">
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">Ready to discuss your IT requirements?</h3>
            <p className="text-blue-200">Our team is ready to help you find the right solution.</p>
          </div>
          <Button 
            size="lg" 
            onClick={(e) => {
              e.preventDefault();
              const element = document.getElementById('contact-form');
              if (element) {
                const y = element.getBoundingClientRect().top + window.scrollY + 50;
                const lenis = (window as any).lenis;
                if (lenis) {
                  lenis.scrollTo(y);
                } else {
                  window.scrollTo({top: y, behavior: 'smooth'});
                }
              }
            }}
            className="rounded-full font-bold px-8 py-6 text-base bg-[#FF7A00] hover:bg-[#E66900] text-white shadow-[0_8px_25px_rgba(255,122,0,0.4)] transition-all shrink-0 cursor-pointer"
          >
            Talk to Our Team <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
        </div>
      </div>
    </section>
  );
}
