export function HowPricingWorks() {
  const steps = [
    {
      number: "01",
      title: "Tell Us About Your Business",
      description: "Share information about your company, users, devices, locations, and current IT environment."
    },
    {
      number: "02",
      title: "Understand Your Requirements",
      description: "We'll discuss your current challenges and the type of support you need."
    },
    {
      number: "03",
      title: "Choose Your Support Level",
      description: "Select a suitable service plan or discuss a customized solution."
    },
    {
      number: "04",
      title: "Get Your IT Support Plan",
      description: "We'll outline the services, scope, support approach, and applicable pricing."
    }
  ];

  return (
    <section className="py-20 md:py-28 relative bg-white border-b border-gray-100">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#172554] mb-4">
            How Pricing Works
          </h2>
          <p className="text-xl font-medium text-[#FF7A00] mb-4">
            A Simple & Transparent Approach
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, idx) => (
            <div key={idx} className="relative">
              <div className="bg-[#F8FAFC] rounded-2xl p-8 h-full border border-gray-100 hover:border-[#FF7A00]/30 transition-colors">
                <span className="text-5xl font-black text-gray-200 block mb-6">{step.number}</span>
                <h3 className="text-xl font-bold text-[#172554] mb-4">{step.title}</h3>
                <p className="text-gray-600 leading-relaxed">{step.description}</p>
              </div>
              
              {/* Connector line for desktop */}
              {idx < steps.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-[2px] bg-gray-200 -translate-y-1/2 z-0" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
