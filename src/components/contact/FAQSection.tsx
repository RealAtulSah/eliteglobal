"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, MessageCircleQuestion } from "lucide-react";
import { servicesCatalog } from "@/data/servicesCatalog";

const categoryLines = servicesCatalog
  .map((cat) => `- ${cat.categoryNumber}. ${cat.title}${cat.comingSoon ? " (Coming Soon)" : ""}`)
  .join("\n");

const faqs = [
  {
    question: "How quickly will I receive a response?",
    answer:
      "Our team will review your enquiry and respond during our business hours. Response times may vary depending on the nature and complexity of your request.\n\nIf your enquiry contains specific technical details, including relevant information in the form can help our team understand your requirement more efficiently."
  },
  {
    question: "Can I ask about a specific IT service?",
    answer: `Yes. You can contact us about any of our 12 IT service categories:\n\n${categoryLines}\n\nIf you're unsure which service you need, you can simply explain your problem or requirement and our team can discuss the appropriate options with you.`
  },
  {
    question: "Do you provide remote IT support?",
    answer:
      "Yes. Remote support can be provided for suitable technical issues where physical access to the equipment or location isn't required.\n\nRemote support may be useful for:\n- Software issues\n- Application problems\n- System configuration\n- Basic troubleshooting\n- User support\n- Certain network-related issues\n- General technical assistance\n\nThe appropriate support method depends on the nature of the issue."
  },
  {
    question: "Do you provide on-site IT support?",
    answer:
      "Yes. On-site support can be arranged for requirements where physical access to the equipment, network, or business location is necessary.\n\nOn-site support may be useful for:\n- Hardware problems\n- Device installation\n- Network equipment\n- Infrastructure setup\n- Physical troubleshooting\n- Office IT setup\n- Equipment replacement or configuration\n\nAvailability may depend on your location and the type of service required."
  },
  {
    question: "I need immediate IT support. What should I do?",
    answer:
      "If you already know the service you need, use the Book a Service page and provide details about your requirement.\n\nThis allows you to specify the type of service, describe the issue, and provide other relevant information.\n\nFor general questions or enquiries, you can continue using the Contact Us form."
  },
  {
    question: "I don't know which IT service I need. Can I still contact you?",
    answer:
      "Absolutely.\n\nYou don't need to know the exact technical name of the service. Simply describe the problem you're facing or what you're trying to achieve.\n\nFor example:\n\"Our office internet keeps disconnecting.\"\nor\n\"We want to move some of our business systems to the cloud.\"\n\nOur team can understand the requirement and discuss the relevant service options."
  },
  {
    question: "Can I contact you about upgrading our IT infrastructure?",
    answer:
      "Yes. You can contact us if you're planning to upgrade or improve your existing IT environment.\n\nThis may include:\n- Computers and hardware\n- Network infrastructure\n- Servers and storage\n- Cloud solutions\n- Security systems\n- Business software\n- IT management\n\nShare your current situation and what you're planning to achieve, and we can discuss the next steps."
  },
  {
    question: "Do you support small and growing businesses?",
    answer:
      "Yes. IT requirements can vary depending on the size, industry, infrastructure, and growth stage of a business.\n\nOur services can be discussed based on your specific technology requirements rather than simply the size of your organization."
  },
  {
    question: "Can I request a consultation before booking a service?",
    answer:
      "Yes. If you're still evaluating your options or aren't sure what support you need, you can contact the team first.\n\nA consultation can help clarify your requirements before moving forward with a specific service request."
  },
  {
    question: "What information should I include in my enquiry?",
    answer:
      "Try to provide information such as:\n- Your name and company\n- Type of IT issue or requirement\n- Devices or systems involved\n- When the issue started\n- Any noticeable error or symptoms\n- Type of support you're looking for\n- Your preferred contact method\n\nYou don't need to provide technical information if you don't know it. Just describe the situation in your own words."
  }
];

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-12 md:py-20 lg:py-28 relative bg-[#F4F7FB]">
      <div className="container mx-auto px-4 sm:px-6 max-w-4xl">
        <div className="text-left sm:text-center mb-10 md:mb-16">
          <div className="w-16 h-16 bg-[#E8F2FC] border border-[#0768C7]/20 rounded-2xl flex items-center justify-center sm:mx-auto mb-5 sm:mb-6">
            <MessageCircleQuestion className="w-8 h-8 text-[#0768C7]" />
          </div>
          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight text-[#0D2547] mb-4 sm:mb-6">
            Frequently Asked Questions
          </h2>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed text-left sm:text-center max-w-2xl sm:mx-auto">
            Find answers to some of the common questions businesses have before getting in touch with an IT service provider.
          </p>
        </div>

        <div className="space-y-3 sm:space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div 
                key={index} 
                className={`border rounded-2xl transition-colors duration-200 ${
                  isOpen
                    ? "border-[#0768C7] bg-white"
                    : "border-slate-200 bg-white hover:border-[#0768C7]/40"
                }`}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => toggleFAQ(index)}
                  className="w-full min-h-[48px] text-left px-4 py-4 sm:px-6 sm:py-5 flex items-center justify-between gap-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0768C7] rounded-2xl cursor-pointer"
                >
                  <span className={`text-base sm:text-lg font-bold transition-colors ${isOpen ? "text-[#0768C7]" : "text-[#0D2547]"}`}>
                    {faq.question}
                  </span>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-colors ${isOpen ? "bg-[#0768C7] text-white" : "bg-[#F4F7FB] text-[#0D2547]"}`}>
                    <ChevronDown className={`w-5 h-5 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`} />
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
                      <div className="px-4 sm:px-6 pb-5 sm:pb-6 pt-3 border-t border-slate-100">
                        <div className="text-slate-600 leading-relaxed whitespace-pre-wrap text-sm md:text-base">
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
