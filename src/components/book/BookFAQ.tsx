"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, MessageCircleQuestion } from "lucide-react";

const faqs = [
  {
    question: "Can I book a service without knowing exactly what I need?",
    answer: "Yes. Select Not Sure and describe your requirement. Our team can discuss the appropriate service options with you."
  },
  {
    question: "Can I request remote support?",
    answer: "Yes. Select Remote Support in the service request form. Whether the issue can be handled remotely depends on the nature of the requirement."
  },
  {
    question: "Can I request on-site support?",
    answer: "Yes. You can select On-site Support and provide your location and requirement. Availability may depend on the service area and type of support required."
  },
  {
    question: "Can I select more than one service?",
    answer: "If your requirement involves multiple areas of IT, mention them in the requirement/message field. For example, you may need both hardware and software support."
  },
  {
    question: "Will my selected date and time be automatically confirmed?",
    answer: "No. Your preferred date and time are a request. Our team will confirm the actual schedule after reviewing your requirement and availability."
  },
  {
    question: "What happens after I submit the form?",
    answer: "Our team reviews your request and contacts you to discuss your requirement, support options, scheduling, and next steps."
  },
  {
    question: "Can I book a service for my entire company?",
    answer: "Yes. You can describe your organization's requirements in the service request form. For larger or ongoing requirements, our team can discuss an appropriate IT support arrangement."
  }
];

export function BookFAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-20 md:py-28 relative bg-[#F8FAFC]">
      <div className="container mx-auto px-6 max-w-4xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight text-[#172554] mb-6">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div 
                key={index} 
                className={`border rounded-2xl transition-all duration-300 ${isOpen ? 'border-[#FF7A00] shadow-lg shadow-[#FF7A00]/10 bg-white' : 'border-gray-200 bg-gray-50/50 hover:bg-gray-50'}`}
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full text-left px-6 py-5 flex items-center justify-between gap-4 focus:outline-none"
                >
                  <span className={`text-lg font-bold transition-colors ${isOpen ? 'text-[#FF7A00]' : 'text-gray-900'}`}>
                    {faq.question}
                  </span>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-colors ${isOpen ? 'bg-[#FF7A00] text-white' : 'bg-gray-200 text-gray-500'}`}>
                    <ChevronDown className={`w-5 h-5 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
                  </div>
                </button>
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-6 pt-2 border-t border-gray-100">
                        <div className="text-gray-600 leading-relaxed whitespace-pre-wrap text-sm md:text-base">
                          {faq.answer}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
