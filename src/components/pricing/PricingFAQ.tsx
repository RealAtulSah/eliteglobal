"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";

export function PricingFAQ() {
  const faqs = [
    {
      question: "Are these fixed prices?",
      answer: "Pricing can vary depending on the size of your IT environment, number of users/devices, services required, and support scope. The displayed prices can be used as starting points where applicable."
    },
    {
      question: "Can I create a custom package?",
      answer: "Yes. Businesses with specific requirements can discuss a customized combination of IT services across any of our 12 service categories."
    },
    {
      question: "Can I change my plan later?",
      answer: "Your support requirements can change as your business grows. Plan changes can be discussed based on the services and scope required."
    },
    {
      question: "Does the price include on-site support?",
      answer: "On-site support can depend on the selected service plan, location, and specific requirement. Confirm the applicable scope before starting service."
    },
    {
      question: "Is remote support included?",
      answer: "Remote support can be included depending on the selected plan."
    },
    {
      question: "Do you provide cybersecurity as part of IT management?",
      answer: "Cybersecurity services can be included depending on the selected service level and your organization's security requirements."
    },
    {
      question: "Do you offer services for small businesses?",
      answer: "Yes. Support can be structured according to the size and technology requirements of your business."
    },
    {
      question: "What if I don't know which plan I need?",
      answer: "That's completely fine. Contact our team and describe your current IT setup or challenges. We can discuss the available options."
    }
  ];

  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-12 md:py-20 lg:py-28 bg-white">
      <div className="container mx-auto px-4 sm:px-6 max-w-4xl">
        <div className="text-left sm:text-center mb-10 md:mb-16">
          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#0D2547] mb-3 sm:mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-base sm:text-lg text-slate-600 max-w-2xl sm:mx-auto">
            Find answers to common questions about our IT support pricing.
          </p>
        </div>

        <div className="space-y-3 sm:space-y-4">
          {faqs.map((faq, index) => (
            <div 
              key={index}
              className={`bg-white rounded-2xl border transition-colors duration-200 overflow-hidden ${
                openIndex === index 
                  ? "border-[#0768C7]" 
                  : "border-slate-200 hover:border-[#0768C7]/40"
              }`}
            >
              <button
                type="button"
                aria-expanded={openIndex === index}
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full min-h-[48px] flex items-center justify-between p-4 sm:p-6 text-left cursor-pointer gap-3"
              >
                <span className="text-base sm:text-lg font-bold text-[#0D2547] pr-2 sm:pr-6">{faq.question}</span>
                <span className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-colors ${
                  openIndex === index ? "bg-[#0768C7] text-white" : "bg-[#F4F7FB] text-[#0D2547]"
                }`}>
                  {openIndex === index ? <Minus className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
                </span>
              </button>
              
              <div 
                className={`transition-all duration-300 ease-in-out ${
                  openIndex === index 
                    ? "max-h-96 opacity-100 pb-5 sm:pb-6 px-4 sm:px-6" 
                    : "max-h-0 opacity-0 px-4 sm:px-6 overflow-hidden"
                }`}
              >
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed pt-3 border-t border-slate-100">
                  {faq.answer}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
