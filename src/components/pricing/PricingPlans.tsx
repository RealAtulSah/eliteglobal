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
    <section id="pricing-plans" className="py-24 bg-[#F8FAFC]">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#0B1220] mb-4">
            Choose the Right Level of IT Support
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Flexible pricing options to scale with your business growth.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <div 
              key={index}
              className={`relative flex flex-col bg-white rounded-3xl p-8 border ${
                plan.popular ? 'border-[#FF7A00] shadow-xl shadow-[#FF7A00]/10' : 'border-gray-200 shadow-lg'
              }`}
            >
              {plan.popular && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#FF7A00] text-white text-xs font-bold uppercase tracking-wider py-1 px-3 rounded-full">
                  Most Popular
                </div>
              )}
              
              <div className="mb-6">
                <h3 className="text-2xl font-bold text-[#0B1220] mb-2">{plan.name}</h3>
                <p className="text-[#FF7A00] font-medium mb-4">{plan.description}</p>
                <p className="text-gray-600 text-sm">{plan.bestFor}</p>
              </div>

              <div className="mb-8 pb-8 border-b border-gray-100">
                {plan.price === "Custom" ? (
                  <div className="flex items-baseline gap-2">
                    <span className="text-4xl font-bold text-[#172554]">{plan.price}</span>
                    <span className="text-gray-500 font-medium">{plan.period}</span>
                  </div>
                ) : (
                  <div>
                    <span className="text-sm text-gray-500 block mb-1">Starting at</span>
                    <div className="flex items-baseline gap-2">
                      <span className="text-4xl font-bold text-[#172554]">{plan.price}</span>
                      <span className="text-gray-500 font-medium">{plan.period}</span>
                    </div>
                  </div>
                )}
              </div>

              <div className="flex-grow mb-8">
                {plan.featuresTitle && (
                  <p className="font-semibold text-[#172554] mb-4 text-sm">{plan.featuresTitle}</p>
                )}
                {!plan.featuresTitle && (
                  <p className="font-semibold text-[#172554] mb-4 text-sm">Includes:</p>
                )}
                <ul className="space-y-4">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-[#FF7A00] shrink-0" />
                      <span className="text-gray-600 text-sm leading-tight">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Button 
                asChild 
                className={`w-full rounded-full font-semibold py-6 ${
                  plan.popular 
                    ? 'bg-[#FF7A00] hover:bg-[#E66900] text-white shadow-lg shadow-[#FF7A00]/20' 
                    : 'bg-[#172554] hover:bg-[#1e3270] text-white'
                }`}
              >
                <a href={plan.name === 'Managed IT' ? '/contact' : '#service-form'} className="flex items-center justify-center gap-2">
                  {plan.ctaText} <ArrowRight className="w-4 h-4" />
                </a>
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
