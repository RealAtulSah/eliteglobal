"use client";

import { useState, useRef, useEffect } from "react";
import { ArrowRight, CheckCircle2, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/Button";

function CustomSelect({ options, placeholder }: { options: string[]; placeholder: string }) {
  const [isOpen, setIsOpen] = useState(false);
  const [selected, setSelected] = useState("");
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className={`w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#FF7A00] focus:ring-2 focus:ring-[#FF7A00]/20 outline-none transition-all bg-white text-left flex items-center justify-between cursor-pointer ${selected ? "text-gray-900" : "text-gray-500"}`}
      >
        <span>{selected || placeholder}</span>
        <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform ${isOpen ? "rotate-180" : ""}`} />
      </button>
      {isOpen && (
        <div className="absolute z-50 top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-xl shadow-lg overflow-hidden">
          {options.map((opt) => (
            <div
              key={opt}
              onClick={() => { setSelected(opt); setIsOpen(false); }}
              className={`px-4 py-2 cursor-pointer transition-colors text-sm text-gray-900 ${selected === opt ? "bg-[#FF7A00] text-white" : "hover:bg-[#FF7A00] hover:text-white"}`}
            >
              {opt}
            </div>
          ))}
        </div>
      )}
      <input type="hidden" name="service" value={selected} required />
    </div>
  );
}

export function ServiceRequestForm() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  if (isSubmitted) {
    return (
      <section id="service-form" className="py-20 md:py-28 relative bg-[#F8FAFC] scroll-mt-24">
        <div className="container mx-auto px-6 max-w-3xl text-center">
          <div className="bg-white rounded-3xl p-12 shadow-[0_8px_30px_rgba(0,0,0,0.04)] border border-gray-100">
            <div className="w-20 h-20 bg-green-500/10 text-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#172554] mb-4">Request Submitted</h2>
            <p className="text-gray-600 mb-8 text-lg">
              Thank you for reaching out. Your service request has been securely submitted, and our team will get in touch with you shortly.
            </p>
            <Button onClick={() => window.location.reload()} className="px-8 py-4 rounded-full font-bold bg-[#FF7A00] hover:bg-[#E66900] text-white">
              Submit Another Request
            </Button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="service-form" className="py-20 md:py-28 relative bg-[#F8FAFC] scroll-mt-24">
      <div className="mx-auto px-2 md:px-4 max-w-7xl">
        <div className="bg-white rounded-3xl p-8 md:p-12 shadow-[0_8px_30px_rgba(0,0,0,0.04)] border border-gray-100">
          <div className="mb-10 border-b border-gray-100 pb-6">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#172554] tracking-tight">Request Your Service</h2>
          </div>
          
          <form onSubmit={handleSubmit} autoComplete="off" className="space-y-10">
            {/* Section 1: Your Information */}
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                <span className="w-8 h-8 rounded-full bg-[#172554] text-white flex items-center justify-center text-sm">1</span>
                Your Information
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="fullName" className="text-sm font-semibold text-gray-700">Full Name*</label>
                  <input required type="text" id="fullName" placeholder="Enter your full name" autoComplete="off" spellCheck={false} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#FF7A00] focus:ring-2 focus:ring-[#FF7A00]/20 outline-none transition-all text-gray-900" />
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-semibold text-gray-700">Business Email*</label>
                  <input required type="email" id="email" placeholder="Enter your business email" autoComplete="off" spellCheck={false} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#FF7A00] focus:ring-2 focus:ring-[#FF7A00]/20 outline-none transition-all text-gray-900" />
                </div>
                <div className="space-y-2">
                  <label htmlFor="phone" className="text-sm font-semibold text-gray-700">Phone Number*</label>
                  <input required type="tel" id="phone" placeholder="Enter your phone number" autoComplete="off" spellCheck={false} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#FF7A00] focus:ring-2 focus:ring-[#FF7A00]/20 outline-none transition-all text-gray-900" />
                </div>
                <div className="space-y-2">
                  <label htmlFor="company" className="text-sm font-semibold text-gray-700">Company Name</label>
                  <input type="text" id="company" placeholder="Enter your company name" autoComplete="off" spellCheck={false} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#FF7A00] focus:ring-2 focus:ring-[#FF7A00]/20 outline-none transition-all text-gray-900" />
                </div>
              </div>
            </div>

            {/* Section 2: Service Details */}
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                <span className="w-8 h-8 rounded-full bg-[#172554] text-white flex items-center justify-center text-sm">2</span>
                Service Details
              </h3>
              <div className="space-y-6">
                <div className="space-y-2">
                  <label htmlFor="service" className="text-sm font-semibold text-gray-700">Service Required*</label>
                  <CustomSelect 
                    options={[
                      "Hardware Support", "Software Support", "Network Management", 
                      "Cloud Services", "Cybersecurity", "Managed IT Services", 
                      "Remote Support", "On-site Support", "Not Sure"
                    ]}
                    placeholder="Select a service"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="requirement" className="text-sm font-semibold text-gray-700">Tell Us About Your Requirement*</label>
                  <textarea required id="requirement" rows={4} placeholder="Describe the issue you're experiencing or the service you need. Include any relevant details that may help us understand your requirement." className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#FF7A00] focus:ring-2 focus:ring-[#FF7A00]/20 outline-none transition-all resize-none text-gray-900"></textarea>
                </div>
              </div>
            </div>

            {/* Section 3: Support Preference */}
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                <span className="w-8 h-8 rounded-full bg-[#172554] text-white flex items-center justify-center text-sm">3</span>
                Support Preference
              </h3>
              <div className="space-y-4">
                <label className="text-sm font-semibold text-gray-700 block">How would you prefer to receive support?</label>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
                  {["Remote Support", "On-site Support", "Consultation", "Not Sure"].map((opt) => (
                    <label key={opt} className="flex items-center gap-3 p-4 rounded-xl border border-gray-200 cursor-pointer hover:bg-gray-50 transition-colors">
                      <input type="radio" name="preference" value={opt} className="w-4 h-4 text-[#FF7A00] focus:ring-[#FF7A00]" />
                      <span className="text-sm font-medium text-gray-700">{opt}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>

            {/* Section 4: Preferred Contact & Time */}
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                <span className="w-8 h-8 rounded-full bg-[#172554] text-white flex items-center justify-center text-sm">4</span>
                Scheduling
              </h3>
              <div className="space-y-6">
                <div className="space-y-3">
                  <label className="text-sm font-semibold text-gray-700 block">Preferred Contact Method</label>
                  <div className="flex flex-wrap gap-6">
                    {["Email", "Phone", "Either"].map((opt) => (
                      <label key={opt} className="flex items-center gap-2 cursor-pointer">
                        <input type="radio" name="contactMethod" value={opt} className="w-4 h-4 text-[#FF7A00] focus:ring-[#FF7A00]" defaultChecked={opt === "Either"} />
                        <span className="text-sm font-medium text-gray-700">{opt}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label htmlFor="date" className="text-sm font-semibold text-gray-700">Preferred Date:</label>
                    <input type="date" id="date" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#FF7A00] focus:ring-2 focus:ring-[#FF7A00]/20 outline-none transition-all text-gray-900" />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="time" className="text-sm font-semibold text-gray-700">Preferred Time:</label>
                    <input type="time" id="time" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#FF7A00] focus:ring-2 focus:ring-[#FF7A00]/20 outline-none transition-all text-gray-900" />
                  </div>
                </div>
                <p className="text-xs text-gray-500 italic">Preferred date and time are subject to availability and confirmation.</p>
              </div>
            </div>

            {/* Section 5: Additional Info */}
            <div>
              <div className="space-y-2">
                <label htmlFor="additional" className="text-sm font-semibold text-gray-700">Additional Information</label>
                <textarea id="additional" rows={3} placeholder="Anything else we should know? Add any additional details..." className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#FF7A00] focus:ring-2 focus:ring-[#FF7A00]/20 outline-none transition-all resize-none text-gray-900"></textarea>
              </div>
            </div>

            {/* Submit */}
            <div className="pt-6 border-t border-gray-100 flex flex-col items-center">
              <Button type="submit" size="lg" className="w-full sm:w-auto px-10 py-5 rounded-full font-bold text-lg bg-[#FF7A00] hover:bg-[#E66900] text-white shadow-xl shadow-[#FF7A00]/25 transition-all mb-4">
                Submit Service Request <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <p className="text-xs text-gray-400 text-center">
                By submitting this form, you agree to be contacted regarding your service request.
              </p>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
