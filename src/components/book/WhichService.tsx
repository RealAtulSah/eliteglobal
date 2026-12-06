import { ArrowRight, HelpCircle } from "lucide-react";
import { Button } from "@/components/ui/Button";

export function WhichService() {
  const examples = [
    {
      problem: "Our office computers are becoming slow and some employees are having software issues.",
      solution: "Managed IT Support + Hardware Solutions"
    },
    {
      problem: "We want to improve our office network, Wi-Fi coverage, and firewall reliability.",
      solution: "Networking"
    },
    {
      problem: "We want to move our email, files, and business applications to Microsoft 365 or Azure.",
      solution: "Cloud Services"
    },
    {
      problem: "We are opening a new office and need structured cabling, server room setup, and CCTV.",
      solution: "IT Infrastructure Projects"
    }
  ];

  return (
    <section className="py-20 md:py-28 relative bg-[#F4F7FB]">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16 items-center">
          
          <div className="w-full lg:w-1/2">
            <div className="w-16 h-16 bg-[#E8F2FC] border border-[#0768C7]/20 rounded-2xl flex items-center justify-center mb-6">
              <HelpCircle className="w-8 h-8 text-[#0768C7]" />
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight text-[#0D2547] mb-6">
              Which Service Do You Need?
            </h2>
            <p className="text-xl font-bold text-[#0768C7] mb-6">Not Sure Which Service You Need?</p>
            <p className="text-lg text-slate-600 leading-relaxed mb-6">
              That&apos;s okay. You don&apos;t need to know the exact technical solution.
            </p>
            <p className="text-lg text-slate-600 leading-relaxed mb-8">
              Simply describe your problem or business requirement and our team can discuss the appropriate support options with you.
            </p>
            
            <Button size="lg" asChild className="rounded-full font-bold px-8 py-6 text-base bg-[#0768C7] hover:bg-[#0553A1] text-white shadow-lg shadow-[#0768C7]/20 transition-all">
              <a href="#service-form">
                Not Sure? Tell Us What You Need <ArrowRight className="ml-2 w-5 h-5" />
              </a>
            </Button>
          </div>

          <div className="w-full lg:w-1/2">
            <div className="bg-white rounded-3xl p-8 md:p-10 border border-slate-200 shadow-sm relative">
              <div className="absolute top-8 right-8 text-[#E8F2FC]">
                <svg width="64" height="64" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M14.017 21v-7.391c0-5.714 2.131-8.609 7.983-8.609h2v-5h-2c-8.947 0-11.983 4.908-11.983 13.609v7.391h4zm-14.017 0v-7.391c0-5.714 2.131-8.609 7.983-8.609h2v-5h-2c-8.947 0-11.983 4.908-11.983 13.609v7.391h4z"/></svg>
              </div>
              <h3 className="text-2xl font-bold text-[#0D2547] mb-8 relative z-10">Examples:</h3>
              <div className="space-y-6 relative z-10">
                {examples.map((ex, idx) => (
                  <div key={idx} className="border-l-4 border-[#0768C7] pl-4 py-1">
                    <p className="text-slate-600 italic mb-2">&quot;{ex.problem}&quot;</p>
                    <p className="text-sm font-bold text-[#0D2547]">
                      <span className="text-[#0768C7]">Possible support:</span> {ex.solution}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
