import { Send, Search, PhoneCall, Calendar, CheckCircle } from "lucide-react";

export function WhatHappensNextBook() {
  const steps = [
    {
      num: "01",
      title: "Request Submitted",
      icon: Send,
      desc: "Your service request is securely submitted with the information you've provided.",
    },
    {
      num: "02",
      title: "Request Reviewed",
      icon: Search,
      desc: "Our team reviews your service requirement and the details you've shared.",
    },
    {
      num: "03",
      title: "We Contact You",
      icon: PhoneCall,
      desc: "We'll get in touch using your preferred contact method to discuss your requirement.",
    },
    {
      num: "04",
      title: "Service Planning",
      icon: Calendar,
      desc: "We'll discuss the appropriate support approach, requirements, scheduling, and next steps.",
    },
    {
      num: "05",
      title: "Support Begins",
      icon: CheckCircle,
      desc: "Once the details are confirmed, the requested IT service can be arranged according to the agreed scope and schedule.",
    }
  ];

  return (
    <section className="py-20 md:py-28 relative bg-white border-b border-slate-200/80">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-[#0768C7] font-bold tracking-widest uppercase text-xs mb-4">What Happens After You Submit?</p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight text-[#0D2547] mb-4">
            What Happens Next?
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <div key={step.num} className="bg-[#F4F7FB] rounded-3xl p-8 border border-slate-200 hover:shadow-lg hover:border-[#0768C7]/40 transition-all duration-300 relative group flex flex-col items-center text-center">
                <span className="absolute top-4 left-6 text-4xl font-black text-[#0768C7]/15 group-hover:text-[#0768C7]/25 transition-colors">{step.num}</span>
                
                <div className="w-16 h-16 bg-white border border-[#0768C7]/20 rounded-2xl shadow-xs flex items-center justify-center mb-6 relative z-10 group-hover:bg-[#0768C7] transition-colors duration-300">
                  <Icon className="w-8 h-8 text-[#0768C7] group-hover:text-white transition-colors" />
                </div>
                
                <h3 className="text-xl font-bold text-[#0D2547] mb-3 relative z-10">{step.title}</h3>
                <p className="text-slate-600 leading-relaxed text-sm relative z-10">{step.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
