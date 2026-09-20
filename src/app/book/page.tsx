import { Metadata } from "next";
import { BookHero } from "@/components/book/BookHero";
import { ServiceSelection } from "@/components/book/ServiceSelection";
import { ServiceRequestForm } from "@/components/book/ServiceRequestForm";
import { WhyBookWithUs } from "@/components/book/WhyBookWithUs";
import { SupportOptions } from "@/components/book/SupportOptions";
import { BookFAQ } from "@/components/book/BookFAQ";
import { BookCTA } from "@/components/book/BookCTA";

export const metadata: Metadata = {
  title: "Book a Service | Elite Global IT Services",
  description: "Request IT support for your business, including hardware, software, network, cloud, and cybersecurity services.",
};

export default function BookServicePage() {
  return (
    <div className="flex flex-col min-h-screen">
      <BookHero />
      <ServiceSelection />
      <ServiceRequestForm />
      <WhyBookWithUs />
      <SupportOptions />
      <BookFAQ />
      <BookCTA />
    </div>
  );
}
