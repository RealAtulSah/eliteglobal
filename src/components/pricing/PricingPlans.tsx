import Link from "next/link";
import { Check, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";

export function PricingPlans() {
  const plans = [
    {
      name: "Essential Support",
      description: "For Businesses That Need Reliable IT Assistance",
      bestFor: "Small businesses with basic IT support requirements.",
      price: "₹X",
      period: "/ month",
      ctaText: "Get Started",
      href: "/book",
      popular: false,
      features: [
        "Basic IT troubleshooting",
        "Hardware support",
        "Software support",
        "Remote technical assistance",
        "Basic network support",
        "Routine system guidance",
        "Email-based support",
        "Business-hours assistance"
      ]
    },
    {
      name: "Business Support",
      description: "For Growing Businesses With Ongoing IT Needs",
      bestFor: "Small and mid-size businesses that need proactive IT support.",
      price: "₹X",
      period: "/ month",
      ctaText: "Choose Business",
      href: "/book",
      popular: true,
      featuresTitle: "Includes everything in Essential, plus:",
      features: [
        "Proactive IT monitoring",
        "Network management",
        "System maintenance",
        "Security monitoring",
        "Cloud support",
        "Backup management",
        "Priority technical support",
        "Regular IT health checks"
      ]
    },
    {
      name: "Managed IT",
      description: "For Businesses That Want IT Managed End-to-End",
      bestFor: "Businesses looking for continuous IT management and support.",
      price: "Custom",
      period: "Pricing",
      ctaText: "Talk to an Expert",
      href: "/contact",
      popular: false,
      features: [
        "Complete IT management",
        "24/7 monitoring options",
        "Network & infrastructure management",
        "Cybersecurity management",
        "Cloud management",
        "Hardware & software management",
        "Backup & recovery management",
        "Remote & on-site support",
        "Dedicated IT support",
        "Regular performance reviews"
      ]
    }
  ];

  return (
    <section id="pricing-plans" className="py-12 md:py-20 lg:py-24 bg-[#F4F7FB] scroll-mt-24">
      <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
        <div className="text-left sm:text-center mb-10 md:mb-16">
          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#0D2547] mb-3 sm:mb-4">
            Choose the Right Level of IT Support
          </h2>
          <p className="text-base sm:text-lg text-slate-600 max-w-2xl sm:mx-auto">
            Flexible pricing options to scale with your business growth.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {plans.map((plan, index) => (
            <div 
              key={index}
              className={`relative flex flex-col bg-white rounded-3xl p-6 sm:p-8 transition-colors duration-200 ${
                plan.popular
                  ? "border-2 border-[#0768C7]"
                  : "border border-slate-200 hover:border-[#0768C7]/40"
              }`}
            >
              {plan.popular && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-max bg-[#0768C7] text-white text-xs font-bold uppercase tracking-wider py-1 px-3.5 rounded-md">
                  Most Popular
                </div>
              )}
              
              <div className="mb-5 sm:mb-6">
                <h3 className="text-2xl font-bold text-[#0D2547] mb-2">{plan.name}</h3>
                <p className="text-[#0768C7] font-semibold mb-3 sm:mb-4">{plan.description}</p>
                <p className="text-slate-600 text-sm">{plan.bestFor}</p>
              </div>

              <div className="mb-6 sm:mb-8 pb-6 sm:pb-8 border-b border-slate-100">
                {plan.price === "Custom" ? (
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl sm:text-4xl font-bold text-[#0D2547]">{plan.price}</span>
                    <span className="text-slate-500 font-medium">{plan.period}</span>
                  </div>
                ) : (
                  <div>
                    <span className="text-sm text-slate-500 block mb-1">Starting at</span>
                    <div className="flex items-baseline gap-2">
                      <span className="text-3xl sm:text-4xl font-bold text-[#0D2547]">{plan.price}</span>
                      <span className="text-slate-500 font-medium">{plan.period}</span>
                    </div>
                  </div>
                )}
              </div>

              <div className="flex-grow mb-6 sm:mb-8">
                <p className="font-semibold text-[#0D2547] mb-4 text-sm">
                  {plan.featuresTitle || "Includes:"}
                </p>
                <ul className="space-y-3 sm:space-y-4">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-[#0768C7] shrink-0" />
                      <span className="text-slate-600 text-sm leading-tight">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Button 
                asChild 
                className={`w-full min-h-[48px] rounded-full font-semibold py-3.5 text-base ${
                  plan.popular 
                    ? "bg-[#0768C7] hover:bg-[#0553A1] text-white" 
                    : "bg-[#0D2547] hover:bg-[#0768C7] text-white"
                }`}
              >
                <Link href={plan.href} className="flex items-center justify-center gap-2">
                  {plan.ctaText} <ArrowRight className="w-4 h-4" />
                </Link>
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
