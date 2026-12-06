import { Metadata } from "next";
import { PricingHero } from "@/components/pricing/PricingHero";
import { PricingPlans } from "@/components/pricing/PricingPlans";
import { PricingComparison } from "@/components/pricing/PricingComparison";
import { WhyFlexiblePricing } from "@/components/pricing/WhyFlexiblePricing";
import { CustomSolutions } from "@/components/pricing/CustomSolutions";
import { HowPricingWorks } from "@/components/pricing/HowPricingWorks";
import { PricingFAQ } from "@/components/pricing/PricingFAQ";
import { PricingCTA } from "@/components/pricing/PricingCTA";

export const metadata: Metadata = {
  title: "Pricing | Elite Global IT Services",
  description: "Flexible IT support pricing tailored to your business needs.",
};

export default function PricingPage() {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      <PricingHero />
      <PricingPlans />
      <PricingComparison />
      <WhyFlexiblePricing />
      <CustomSolutions />
      <HowPricingWorks />
      <PricingFAQ />
      <PricingCTA />
    </div>
  );
}
