import { Check, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";

export function CustomSolutions() {
  const customFeatures = [
    "Multi-location IT support",
    "Dedicated IT management",
    "Advanced cybersecurity",
    "Cloud migration and management",
    "Network infrastructure management",
    "Hardware lifecycle management",
    "Remote and on-site support",
    "Customized monitoring",
    "Backup and recovery",
    "Ongoing IT consulting"
  ];

  return (
    <section className="py-20 md:py-28 relative bg-[#F8FAFC]">
      <div className="container mx-auto px-6 max-w-5xl">
        <div className="bg-white rounded-3xl p-8 md:p-12 shadow-[0_8px_30px_rgba(0,0,0,0.04)] border border-gray-100 flex flex-col md:flex-row gap-12 items-center">
          
          <div className="w-full md:w-1/2">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#172554] mb-4">
              Custom IT Solutions
            </h2>
            <p className="text-xl font-medium text-[#FF7A00] mb-6">Need Something More Specific?</p>
            <p className="text-gray-600 mb-6 leading-relaxed">
              Not every business fits neatly into a standard pricing plan.
            </p>
            <p className="text-gray-600 mb-10 leading-relaxed">
              If you have a larger infrastructure, multiple locations, specific security requirements, or need a combination of services, we can discuss a customized IT support arrangement.
            </p>
            <Button size="lg" asChild className="rounded-full font-bold px-8 py-6 text-base bg-[#FF7A00] hover:bg-[#E66900] text-white shadow-lg shadow-[#FF7A00]/20">
              <a href="/contact">
                Talk to an Expert <ArrowRight className="ml-2 w-5 h-5" />
              </a>
            </Button>
          </div>

          <div className="w-full md:w-1/2 bg-gray-50 rounded-2xl p-8 border border-gray-100">
            <h3 className="text-xl font-bold text-[#172554] mb-6">Custom solutions can include:</h3>
            <ul className="space-y-4">
              {customFeatures.map((feature, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                  <span className="text-gray-700">{feature}</span>
                </li>
              ))}
            </ul>
          </div>

        </div>
      </div>
    </section>
  );
}
