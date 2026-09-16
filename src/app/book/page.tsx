"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { CheckCircle2, Building2, User, Phone, Mail, MapPin, Calendar, HardDrive, AlertCircle, ArrowRight } from "lucide-react";

export default function BookServicePage() {
  const [step, setStep] = useState(1);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleNext = (e: React.MouseEvent) => {
    e.preventDefault();
    setStep(2);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  if (isSubmitted) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center pt-32 pb-20">
        <div className="glass-panel p-12 rounded-2xl max-w-md w-full text-center">
          <div className="w-20 h-20 bg-green-500/20 text-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="w-10 h-10" />
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.1] text-white">Request Received</h2>
          <p className="text-white/60 mb-8">
            Thank you for reaching out to Elite Global Technology. One of our IT specialists will contact you shortly to confirm your appointment.
          </p>
          <Button onClick={() => window.location.href = '/'} className="w-full">
            Return Home
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-20 container mx-auto px-4 max-w-3xl min-h-[90vh]">
      <div className="mb-10 text-center">
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.1] text-white">Book a Service</h1>
        <p className="text-lg text-white/60">Fill out the form below to request IT support or schedule a consultation.</p>
      </div>

      <div className="glass-panel rounded-2xl p-6 md:p-10">
        {/* Progress Bar */}
        <div className="flex items-center justify-between mb-10 relative">
          <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-1 bg-white/10 -z-10 rounded-full"></div>
          <div className={`absolute left-0 top-1/2 -translate-y-1/2 h-1 bg-primary -z-10 rounded-full transition-all duration-300 ${step === 2 ? 'w-full' : 'w-1/2'}`}></div>
          
          <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-colors ${step >= 1 ? 'bg-primary text-white' : 'bg-[#1a2333] text-white/40'}`}>
            1
          </div>
          <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-colors ${step >= 2 ? 'bg-primary text-white' : 'bg-[#1a2333] text-white/40'}`}>
            2
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {step === 1 ? (
            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <h3 className="text-2xl font-semibold text-white mb-6 border-b border-white/10 pb-4">Personal & Company Info</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-white/80 flex items-center gap-2"><User className="w-4 h-4"/> Full Name</label>
                  <Input required placeholder="John Doe" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-white/80 flex items-center gap-2"><Building2 className="w-4 h-4"/> Company Name</label>
                  <Input placeholder="Acme Corp" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-white/80 flex items-center gap-2"><Mail className="w-4 h-4"/> Email Address</label>
                  <Input required type="email" placeholder="john@acme.com" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-white/80 flex items-center gap-2"><Phone className="w-4 h-4"/> Phone / WhatsApp</label>
                  <Input required type="tel" placeholder="+1 (555) 000-0000" />
                </div>
                <div className="space-y-2 md:col-span-2">
                  <label className="text-sm font-medium text-white/80 flex items-center gap-2"><MapPin className="w-4 h-4"/> Service Location / Address</label>
                  <Input required placeholder="123 Tech Blvd, Suite 400" />
                </div>
              </div>
              
              <div className="pt-6 flex justify-end">
                <Button onClick={handleNext} type="button" className="w-full md:w-auto">
                  Continue to Request Details <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </div>
          ) : (
            <div className="space-y-6 animate-in fade-in slide-in-from-right-8 duration-500">
              <h3 className="text-2xl font-semibold text-white mb-6 border-b border-white/10 pb-4">Service Details</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-white/80 flex items-center gap-2"><HardDrive className="w-4 h-4"/> Service Required</label>
                  <select className="flex h-10 w-full rounded-md border border-white/10 bg-[#0B1220] px-3 py-2 text-sm text-white focus:outline-none focus:ring-2 focus:ring-primary appearance-none">
                    <option>Hardware Support</option>
                    <option>Software Support</option>
                    <option>Network Management</option>
                    <option>Cloud Services</option>
                    <option>Cybersecurity</option>
                    <option>Managed IT Services</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-white/80 flex items-center gap-2"><AlertCircle className="w-4 h-4"/> Priority Level</label>
                  <select className="flex h-10 w-full rounded-md border border-white/10 bg-[#0B1220] px-3 py-2 text-sm text-white focus:outline-none focus:ring-2 focus:ring-primary appearance-none">
                    <option>Normal (Response within 24h)</option>
                    <option>Urgent (Response within 4h)</option>
                    <option>Emergency (Immediate Response)</option>
                  </select>
                </div>
                <div className="space-y-2 md:col-span-2">
                  <label className="text-sm font-medium text-white/80 flex items-center gap-2"><Calendar className="w-4 h-4"/> Preferred Date</label>
                  <Input type="date" className="bg-[#0B1220]" />
                </div>
                <div className="space-y-2 md:col-span-2">
                  <label className="text-sm font-medium text-white/80">Issue Description</label>
                  <textarea 
                    required
                    rows={4}
                    className="flex w-full rounded-md border border-white/10 bg-white/5 px-3 py-2 text-sm text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                    placeholder="Please describe the issue or your requirements in detail..."
                  ></textarea>
                </div>
              </div>
              
              <div className="pt-6 flex justify-between">
                <Button onClick={() => setStep(1)} type="button" variant="outline" className="w-full md:w-auto mb-4 md:mb-0">
                  Back
                </Button>
                <Button type="submit" className="w-full md:w-auto">
                  Submit Request
                </Button>
              </div>
            </div>
          )}
        </form>
      </div>
    </div>
  );
}
