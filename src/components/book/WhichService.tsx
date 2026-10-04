import Link from "next/link";
import { ArrowRight, HelpCircle } from "lucide-react";
import { Button } from "@/components/ui/Button";

export function WhichService() {
  const examples = [
    {
      problem: `"Our office computers are becoming slow and some employees are having software issues."`,
      solution: "Hardware Support + Software Support"
    },
    {
      problem: `"We want to improve our office network and make it more reliable."`,
      solution: "Network Management"
    },
    {
      problem: `"We want to move our business applications and data to the cloud."`,
      solution: "Cloud Services"
    },
    {
      problem: `"We need someone to manage our IT systems on an ongoing basis."`,
      solution: "Managed IT Services"
    }
  ];

  return (
    <section className="py-20 md:py-28 relative bg-[#F8FAFC]">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16 items-center">
          
          <div className="w-full lg:w-1/2">
            <div className="w-16 h-16 bg-[#FF7A00]/10 rounded-2xl flex items-center justify-center mb-6">
              <HelpCircle className="w-8 h-8 text-[#FF7A00]" />
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight text-[#172554] mb-6">
              Which Service Do You Need?
            </h2>
            <p className="text-xl font-medium text-[#FF7A00] mb-6">Not Sure Which Service You Need?</p>
            <p className="text-lg text-gray-600 leading-relaxed mb-6">
              That's okay. You don't need to know the exact technical solution.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed mb-8">
              Simply describe your problem or business requirement and our team can discuss the appropriate support options with you.
            </p>
            
            <Button size="lg" asChild className="rounded-full font-bold px-8 py-6 text-base bg-[#FF7A00] hover:bg-[#E66900] text-white shadow-[0_8px_25px_rgba(255,122,0,0.4)] transition-all">
              <a href="#service-form">
                Not Sure? Tell Us What You Need <ArrowRight className="ml-2 w-5 h-5" />
              </a>
            </Button>
          </div>

          <div className="w-full lg:w-1/2">
            <div className="bg-white rounded-[2rem] p-8 md:p-10 border border-gray-100 shadow-[0_8px_30px_rgba(0,0,0,0.04)] relative">
              <div className="absolute top-8 right-8 text-gray-100 opacity-50">
                <svg width="64" height="64" viewBox="0 0 24 24" fill="currentColor"><path d="M14.017 21v-7.391c0-5.714 2.131-8.609 7.983-8.609h2v-5h-2c-8.947 0-11.983 4.908-11.983 13.609v7.391h4zm-14.017 0v-7.391c0-5.714 2.131-8.609 7.983-8.609h2v-5h-2c-8.947 0-11.983 4.908-11.983 13.609v7.391h4z"/></svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-8 relative z-10">Examples:</h3>
              <div className="space-y-6 relative z-10">
                {examples.map((ex, idx) => (
                  <div key={idx} className="border-l-4 border-[#FF7A00] pl-4 py-1">
                    <p className="text-gray-600 italic mb-2">"{ex.problem}"</p>
                    <p className="text-sm font-bold text-[#172554]">
                      <span className="text-[#FF7A00]">Possible support:</span> {ex.solution}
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
