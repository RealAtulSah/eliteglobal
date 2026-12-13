import Link from "next/link";
import Image from "next/image";
import { Mail, Phone, MapPin, Clock, ArrowRight, Calendar } from "lucide-react";
import { Button } from "@/components/ui/Button";

const SERVICE_LINKS = [
  { label: "Managed IT Support", href: "/services/managed-it-services" },
  { label: "Networking", href: "/services/network-management" },
  { label: "Cloud Services", href: "/services/cloud-services" },
  { label: "Cybersecurity", href: "/services/cybersecurity" },
  { label: "IT Infrastructure Projects", href: "/services/it-infrastructure-projects" },
  { label: "Web & App Services", href: "/services/web-design-and-development" },
] as const;

const COMPANY_LINKS = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Pricing", href: "/pricing" },
  { label: "Case Studies", href: "/case-studies" },
  { label: "Book a Service", href: "/book" },
  { label: "Contact Us", href: "/contact" },
] as const;

const SOCIAL_LINKS = [
  {
    name: "Facebook",
    href: "https://facebook.com",
    ariaLabel: "Elite Global on Facebook",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="15"
        height="15"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
      </svg>
    ),
  },
  {
    name: "Twitter",
    href: "https://twitter.com",
    ariaLabel: "Elite Global on Twitter",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="15"
        height="15"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
      </svg>
    ),
  },
  {
    name: "LinkedIn",
    href: "https://linkedin.com",
    ariaLabel: "Elite Global on LinkedIn",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="15"
        height="15"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect width="4" height="12" x="2" y="9" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    ),
  },
  {
    name: "Instagram",
    href: "https://instagram.com",
    ariaLabel: "Elite Global on Instagram",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="15"
        height="15"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
      </svg>
    ),
  },
] as const;

export function Footer() {
  return (
    <footer className="bg-[#F4F7FB] border-t border-slate-200 text-[#0D2547]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-8 pb-10 md:pb-12">
          {/* Col 1: Brand Lockup, Overview, CTA & Social */}
          <div className="lg:col-span-4 flex flex-col items-start">
            <Link
              href="/"
              aria-label="Elite Global Homepage"
              className="inline-flex items-center mb-4 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0768C7]"
            >
              <Image
                src="/images/elite-global-brand-logo.png"
                alt="Elite Global IT Support"
                width={500}
                height={409}
                className="h-16 sm:h-20 w-auto object-contain hover:opacity-90 transition-opacity"
              />
            </Link>
            <p className="text-sm text-slate-600 leading-relaxed max-w-sm mb-6">
              Enterprise IT support, managed infrastructure, cloud architecture,
              and web &amp; app engineering for modern organizations.
            </p>
            <div className="mb-6 w-full sm:w-auto">
              <Button asChild className="min-h-[44px] w-full sm:w-auto px-6">
                <Link href="/book" className="inline-flex items-center justify-center gap-2">
                  <Calendar className="w-4 h-4" aria-hidden="true" />
                  <span>Book a Consultation</span>
                </Link>
              </Button>
            </div>
            <div className="flex items-center gap-2.5 flex-wrap">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.ariaLabel}
                  className="w-11 h-11 min-h-[44px] min-w-[44px] rounded-full bg-white border border-slate-200 flex items-center justify-center text-[#0D2547] hover:bg-[#0768C7] hover:text-white hover:border-[#0768C7] transition-colors"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Col 2: Services */}
          <nav
            aria-label="Footer Services Navigation"
            className="lg:col-span-3"
          >
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#0D2547] mb-3">
              Services
            </h3>
            <ul className="space-y-0.5 text-sm">
              {SERVICE_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="min-h-[44px] inline-flex items-center text-slate-600 hover:text-[#0768C7] transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/services"
                  className="min-h-[44px] group inline-flex items-center gap-1.5 font-semibold text-[#0768C7] hover:text-[#0553A1] transition-colors"
                >
                  <span>View All Categories</span>
                  <ArrowRight
                    className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </li>
            </ul>
          </nav>

          {/* Col 3: Company */}
          <nav
            aria-label="Footer Company Navigation"
            className="lg:col-span-2"
          >
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#0D2547] mb-3">
              Company
            </h3>
            <ul className="space-y-0.5 text-sm">
              {COMPANY_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="min-h-[44px] inline-flex items-center text-slate-600 hover:text-[#0768C7] transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Col 4: Contact & Support */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#0D2547] mb-3">
              Contact &amp; Support
            </h3>
            <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-2 text-sm">
              <div className="flex items-start gap-3 text-slate-600 py-1.5">
                <MapPin
                  className="w-4 h-4 text-[#0768C7] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span className="leading-snug">
                  123 Tech Avenue, Silicon Valley,
                  <br />
                  CA 94025, USA
                </span>
              </div>
              <div className="flex items-center gap-3 text-slate-600">
                <Phone
                  className="w-4 h-4 text-[#0768C7] shrink-0"
                  aria-hidden="true"
                />
                <a
                  href="tel:+18001234567"
                  className="min-h-[44px] inline-flex items-center hover:text-[#0768C7] transition-colors font-medium text-[#0D2547]"
                >
                  +1 (800) 123-4567
                </a>
              </div>
              <div className="flex items-center gap-3 text-slate-600">
                <Mail
                  className="w-4 h-4 text-[#0768C7] shrink-0"
                  aria-hidden="true"
                />
                <a
                  href="mailto:sales@hyphenet.net"
                  className="min-h-[44px] inline-flex items-center hover:text-[#0768C7] transition-colors break-all"
                >
                  sales@hyphenet.net
                </a>
              </div>
              <div className="pt-3 border-t border-slate-100 flex items-start gap-3 text-slate-600">
                <Clock
                  className="w-4 h-4 text-[#0768C7] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div className="leading-snug">
                  <p className="text-xs font-semibold uppercase tracking-wide text-[#0D2547]">
                    Support Hours
                  </p>
                  <p className="text-xs text-slate-600 mt-0.5">
                    24x7 Remote | On-Site Dispatch
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 border-t border-slate-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-sm text-slate-600">
          <p className="text-left">
            &copy; {new Date().getFullYear()} Elite Global Technology. All rights
            reserved.
          </p>
          <p className="text-left sm:text-right">
            Developed by{" "}
            <a
              href="https://atulsah.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] inline-flex items-center text-[#0768C7] hover:text-[#0553A1] font-semibold transition-colors"
            >
              Atul Sah
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
