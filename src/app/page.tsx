"use client";

import { useRef, useEffect, useState, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  Server,
  Shield,
  Cloud,
  Cpu,
  HeadphonesIcon,
  Building2,
  Check,
  X as XIcon,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Network,
  HardDrive,
  Laptop,
  Package,
  Printer,
  Globe,
  Briefcase,
  Layers,
  Clock,
  ShieldCheck,
  Sparkles,
  Quote,
  type LucideIcon,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { CTASection } from "@/components/layout/CTASection";
import { servicesCatalog } from "@/data/servicesCatalog";
import { cn } from "@/lib/utils";

/* --------- DATA --------- */

const CATEGORY_ICON_MAP: Record<string, LucideIcon> = {
  "managed-it-services": HeadphonesIcon,
  "network-management": Network,
  "server-and-storage": HardDrive,
  "cloud-services": Cloud,
  cybersecurity: Shield,
  "it-infrastructure-projects": Building2,
  "hardware-solutions": Cpu,
  "it-equipment-rental": Laptop,
  "peripherals-and-accessories": Package,
  "printer-solution": Printer,
  "web-design-and-development": Globe,
  "business-consulting": Briefcase,
};

const heroHighlights = [
  { label: "Service Categories", value: "12 Core Pillars" },
  { label: "Response SLA", value: "Under 15 Mins" },
  { label: "Uptime Guarantee", value: "99.9% SLA" },
];

const heroServicePreview = [
  {
    icon: HeadphonesIcon,
    title: "Managed IT & Helpdesk",
    detail: "24x7 Remote + On-Site Support",
  },
  {
    icon: Server,
    title: "Networks, Servers & Cloud",
    detail: "Azure, AWS, M365 & Storage",
  },
  {
    icon: ShieldCheck,
    title: "Security & Infrastructure",
    detail: "Firewalls, MFA, Backups & Projects",
  },
];

const comparisonRows = [
  { feature: "Response Time", us: "Under 15 minutes", them: "24 to 72 hours" },
  { feature: "Coverage", us: "24x7x365, Global", them: "Business hours only" },
  { feature: "Pricing Model", us: "Transparent flat-rate plans", them: "Hourly billing, hidden fees" },
  { feature: "Contract Flexibility", us: "Month-to-month, no lock-in", them: "12 to 24 month contracts" },
  { feature: "Security Monitoring", us: "Real-time proactive defense", them: "Periodic manual scans" },
  { feature: "Dedicated Account Manager", us: true, them: false },
];

const certifications = [
  { name: "ISO 27001 Aligned", detail: "Information Security Management" },
  { name: "SOC 2 Type II Ready", detail: "Audited Operational Controls" },
  { name: "GDPR Compliant", detail: "Data Privacy & Governance" },
  { name: "99.9% Uptime SLA", detail: "Guaranteed Availability" },
  { name: "PCI DSS Controls", detail: "Payment & Endpoint Security" },
  { name: "Microsoft & Cloud Certified", detail: "M365, Azure & AWS Engineers" },
];

const testimonials = [
  {
    quote:
      "Elite Global Technology transformed our entire IT infrastructure in under 90 days. Their 24x7 remote team feels like an in-house department. Response times went from hours to minutes.",
    name: "Sarah Chen",
    role: "CTO",
    company: "Nexus Corp",
    avatar: "/images/avatars/sarah.jpg",
  },
  {
    quote:
      "We cut our IT spend by 40% while getting better uptime, faster support, and enterprise-grade cybersecurity. The ROI was visible within the first quarter.",
    name: "James Okafor",
    role: "VP of Operations",
    company: "Pinnacle Systems",
    avatar: "/images/avatars/james.jpg",
  },
  {
    quote:
      "Their on-site team deployed 200+ workstations across three offices in a single weekend with zero downtime and zero data loss. Absolutely world-class execution.",
    name: "Maria Rodriguez",
    role: "IT Director",
    company: "Skyline Digital",
    avatar: "/images/avatars/maria.jpg",
  },
  {
    quote:
      "As a small business, we needed a partner who could scale with us. Elite Global gave us enterprise-level support at a price point that actually made sense.",
    name: "David Kim",
    role: "Founder",
    company: "Prism Analytics",
    avatar: "/images/avatars/david.jpg",
  },
];

const businessTiers = [
  {
    title: "Small Businesses",
    description:
      "Get reliable IT expertise without the cost and complexity of building a large internal IT department.",
    items: [
      "Everyday remote and on-site IT support",
      "Managed Wi-Fi, switching, and network setup",
      "Workstation, laptop, and software setup",
    ],
    delay: 0.1,
  },
  {
    title: "Mid-size Companies",
    description:
      "As your team grows, your IT environment becomes complex. We build scalable and secure technology infrastructure.",
    items: [
      "Server, storage, and Active Directory management",
      "Cloud migration, Microsoft 365, and backup",
      "Dedicated employee helpdesk and asset tracking",
    ],
    delay: 0.2,
  },
  {
    title: "Enterprises",
    description:
      "Multi-location environments require resilient infrastructure, zero-trust security, and dependable support operations.",
    items: [
      "Multi-site IT infrastructure and office rollouts",
      "Layered cybersecurity and firewall governance",
      "Co-managed IT operations and strategic advisory",
    ],
    delay: 0.3,
  },
];

/* --------- SCROLL FADE-IN WRAPPER --------- */

function FadeIn({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* --------- TESTIMONIAL SLIDER --------- */

function TestimonialSlider() {
  const [current, setCurrent] = useState(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const startAutoplay = useCallback(() => {
    timerRef.current = setInterval(() => {
      setCurrent((p) => (p + 1) % testimonials.length);
    }, 5500);
  }, []);

  useEffect(() => {
    startAutoplay();
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [startAutoplay]);

  const go = (dir: number) => {
    if (timerRef.current) clearInterval(timerRef.current);
    setCurrent((p) => (p + dir + testimonials.length) % testimonials.length);
    startAutoplay();
  };

  const t = testimonials[current];

  return (
    <div className="relative max-w-6xl mx-auto rounded-[28px] overflow-hidden shadow-[0_20px_50px_rgba(13,37,71,0.08)] border border-slate-200 bg-white flex flex-col md:flex-row min-h-[380px]">
      {/* Left Content */}
      <div className="w-full md:w-[58%] p-8 sm:p-10 md:p-14 flex flex-col justify-between relative">
        <div className="w-11 h-11 rounded-2xl bg-[#E8F2FC] text-[#0768C7] flex items-center justify-center mb-6">
          <Quote className="w-5 h-5" />
        </div>

        <motion.div
          key={current}
          initial={{ opacity: 0, x: -24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        >
          <blockquote className="text-xl sm:text-2xl md:text-[26px] font-bold text-[#0D2547] mb-6 leading-snug">
            &ldquo;{t.quote}&rdquo;
          </blockquote>
          <div className="flex flex-wrap items-center gap-2 text-base">
            <span className="font-bold text-[#0D2547]">{t.name}</span>
            <span className="text-slate-400">/</span>
            <span className="text-slate-600 font-medium">{t.role},</span>
            <span className="text-[#0768C7] font-semibold">{t.company}</span>
          </div>
        </motion.div>

        {/* Controls & Dots */}
        <div className="flex items-center justify-between pt-8 mt-8 border-t border-slate-100">
          <div className="flex items-center gap-2">
            {testimonials.map((item, idx) => (
              <button
                key={item.name}
                type="button"
                onClick={() => {
                  if (timerRef.current) clearInterval(timerRef.current);
                  setCurrent(idx);
                  startAutoplay();
                }}
                aria-label={`View testimonial from ${item.name}`}
                className={cn(
                  "h-2 rounded-full transition-all duration-300",
                  idx === current
                    ? "w-8 bg-[#0768C7]"
                    : "w-2 bg-slate-200 hover:bg-slate-300"
                )}
              />
            ))}
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => go(-1)}
              className="w-10 h-10 rounded-full bg-[#F4F7FB] hover:bg-[#0768C7] text-[#0D2547] hover:text-white border border-slate-200 hover:border-[#0768C7] flex items-center justify-center transition-colors"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              className="w-10 h-10 rounded-full bg-[#F4F7FB] hover:bg-[#0768C7] text-[#0D2547] hover:text-white border border-slate-200 hover:border-[#0768C7] flex items-center justify-center transition-colors"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Right Image */}
      <div className="w-full md:w-[42%] h-[280px] md:h-auto relative bg-[#F4F7FB]">
        <motion.div
          key={`img-${current}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="absolute inset-0"
        >
          <Image src={t.avatar} alt={t.name} fill className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0D2547]/20 via-transparent to-transparent" />
        </motion.div>
      </div>
    </div>
  );
}

/* --------- SERVICES TABS (ALL 12 SHEET 2 CATEGORIES + NESTED SERVICES) --------- */

function ServicesTabs() {
  const [activeTab, setActiveTab] = useState<number | null>(0);
  const desktopIndex = activeTab ?? 0;
  const activeCategory = servicesCatalog[desktopIndex] ?? servicesCatalog[0];

  if (!activeCategory) return null;

  const ActiveIcon = CATEGORY_ICON_MAP[activeCategory.slug] ?? Layers;

  return (
    <div className="flex flex-col lg:flex-row gap-6 lg:gap-8 items-start w-full">
      {/* Left Sidebar Menu: All 12 Categories */}
      <div className="w-full lg:w-[38%] flex flex-col gap-2">
        {servicesCatalog.map((category, index) => {
          const isActive = index === activeTab;
          const isDesktopActive = index === desktopIndex;
          const Icon = CATEGORY_ICON_MAP[category.slug] ?? Layers;

          return (
            <div key={category.id} className="flex flex-col">
              <button
                type="button"
                onClick={() => setActiveTab(isActive ? null : index)}
                aria-expanded={isActive}
                className={cn(
                  "flex items-center justify-between w-full text-left py-3.5 px-4 sm:px-5 rounded-xl border transition-all duration-200",
                  isDesktopActive
                    ? "bg-white border-[#0768C7]/30 border-l-4 border-l-[#0768C7] shadow-[0_8px_24px_rgba(13,37,71,0.08)]"
                    : "bg-[#F4F7FB] border-slate-200/70 border-l-4 border-l-transparent hover:bg-[#E8F2FC]/60 hover:border-[#0768C7]/20"
                )}
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <span
                    className={cn(
                      "text-xs font-extrabold px-2 py-1 rounded-md shrink-0 tabular-nums",
                      isDesktopActive
                        ? "bg-[#0768C7] text-white"
                        : "bg-white text-[#0D2547] border border-slate-200"
                    )}
                  >
                    {category.categoryNumber}
                  </span>
                  <Icon
                    className={cn(
                      "w-4 h-4 shrink-0",
                      isDesktopActive ? "text-[#0768C7]" : "text-slate-500"
                    )}
                  />
                  <span
                    className={cn(
                      "text-sm sm:text-base font-bold truncate",
                      isDesktopActive ? "text-[#0D2547]" : "text-[#0D2547]/80"
                    )}
                  >
                    {category.title}
                  </span>
                </div>

                <div className="flex items-center gap-2 shrink-0 ml-2">
                  {category.comingSoon ? (
                    <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#E8F2FC] text-[#0768C7] border border-[#0768C7]/25">
                      <Clock className="w-2.5 h-2.5" />
                      Coming Soon
                    </span>
                  ) : (
                    <span className="hidden sm:inline-block text-[11px] font-semibold text-slate-500">
                      {category.subServices.length} items
                    </span>
                  )}
                  <ArrowRight
                    className={cn(
                      "hidden lg:block w-4 h-4 transition-transform",
                      isDesktopActive ? "text-[#0768C7] translate-x-0.5" : "text-slate-400 opacity-0"
                    )}
                  />
                  <ChevronDown
                    className={cn(
                      "lg:hidden w-4 h-4 text-[#0768C7] transition-transform",
                      isActive && "rotate-180"
                    )}
                  />
                </div>
              </button>

              {/* Mobile Accordion Content */}
              <AnimatePresence>
                {isActive && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    className="overflow-hidden lg:hidden"
                  >
                    <div className="mt-1.5 mb-2 p-4 sm:p-5 bg-white rounded-xl border border-slate-200 shadow-sm">
                      <div className="flex flex-wrap items-center gap-2 mb-2">
                        <span className="text-xs font-bold uppercase tracking-wider text-[#0768C7]">
                          {category.tagline}
                        </span>
                        {category.comingSoon && (
                          <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-[#E8F2FC] text-[#0768C7] border border-[#0768C7]/25">
                            {category.comingSoonNote || "Coming Soon"}
                          </span>
                        )}
                      </div>
                      <p className="text-sm text-slate-600 leading-relaxed mb-4">
                        {category.summary}
                      </p>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-5">
                        {category.subServices.map((sub) => (
                          <div
                            key={sub.id}
                            className="p-3 rounded-lg bg-[#F4F7FB] border border-slate-200/80"
                          >
                            <div className="flex items-start justify-between gap-2">
                              <span className="text-sm font-bold text-[#0D2547]">
                                {sub.title}
                              </span>
                              {sub.comingSoon && (
                                <span className="text-[10px] font-bold uppercase tracking-wide px-2 py-0.5 rounded-full bg-[#E8F2FC] text-[#0768C7] border border-[#0768C7]/25 shrink-0">
                                  Coming Soon
                                </span>
                              )}
                            </div>
                            <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                              {sub.shortDesc}
                            </p>
                          </div>
                        ))}
                      </div>

                      <div className="flex flex-col sm:flex-row gap-2.5">
                        <Link
                          href={`/services/${category.slug}`}
                          className="inline-flex items-center justify-center bg-[#0768C7] hover:bg-[#0553A1] text-white font-bold text-sm py-2.5 px-5 rounded-full transition-colors"
                        >
                          Explore {category.title}
                          <ArrowRight className="w-4 h-4 ml-1.5" />
                        </Link>
                        <Link
                          href="/services"
                          className="inline-flex items-center justify-center bg-[#F4F7FB] hover:bg-[#E8F2FC] text-[#0D2547] font-semibold text-sm py-2.5 px-5 rounded-full border border-slate-200 transition-colors"
                        >
                          All 12 Categories
                        </Link>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>

      {/* Right Content Area (Desktop Only) */}
      <div className="hidden lg:flex w-full lg:w-[62%] bg-[#F4F7FB] rounded-[2rem] p-8 xl:p-10 border border-slate-200/80 shadow-sm relative overflow-hidden flex-col">
        <div className="absolute -top-24 -right-24 w-72 h-72 bg-[#0768C7]/[0.06] rounded-full blur-3xl pointer-events-none" />

        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="relative z-10 flex flex-col w-full"
          >
            {/* Header Row */}
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-xl bg-white border border-slate-200 text-[#0768C7] flex items-center justify-center shadow-xs">
                  <ActiveIcon className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#0768C7]">
                    Category {activeCategory.categoryNumber}
                  </span>
                  <p className="text-xs font-semibold text-slate-500">
                    {activeCategory.subServices.length} Included Capabilities
                  </p>
                </div>
              </div>

              {activeCategory.comingSoon && (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-[#E8F2FC] text-[#0768C7] border border-[#0768C7]/30">
                  <Clock className="w-3.5 h-3.5" />
                  {activeCategory.comingSoonNote || "Coming Soon"}
                </span>
              )}
            </div>

            <h3 className="text-2xl xl:text-3xl font-extrabold text-[#0D2547] tracking-tight mb-2">
              {activeCategory.title}
            </h3>
            <p className="text-sm font-semibold text-[#0768C7] mb-2">
              {activeCategory.tagline}
            </p>
            <p className="text-base text-slate-600 leading-relaxed mb-6">
              {activeCategory.summary}
            </p>

            {/* Nested Sub-Services Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-7">
              {activeCategory.subServices.map((sub) => (
                <div
                  key={sub.id}
                  className="bg-white rounded-xl p-4 border border-slate-200/90 hover:border-[#0768C7]/40 hover:shadow-sm transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2 mb-1.5">
                      <div className="flex items-center gap-2 min-w-0">
                        <span className="w-2 h-2 rounded-xs rotate-45 bg-[#0768C7] shrink-0" />
                        <h4 className="text-sm font-bold text-[#0D2547] leading-snug">
                          {sub.title}
                        </h4>
                      </div>
                      {sub.comingSoon && (
                        <span className="text-[10px] font-bold uppercase tracking-wide px-2 py-0.5 rounded-full bg-[#E8F2FC] text-[#0768C7] border border-[#0768C7]/25 shrink-0">
                          Coming Soon
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed pl-4">
                      {sub.shortDesc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Footer Action Links */}
            <div className="flex flex-wrap items-center justify-between gap-4 pt-5 border-t border-slate-200/80">
              <Link
                href={`/services/${activeCategory.slug}`}
                className="inline-flex items-center justify-center bg-[#0768C7] hover:bg-[#0553A1] text-white font-bold text-sm py-3 px-7 rounded-full transition-all shadow-[0_6px_18px_rgba(7,104,199,0.25)] hover:-translate-y-0.5"
              >
                Explore {activeCategory.title}
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>

              <Link
                href="/services"
                className="inline-flex items-center font-bold text-sm text-[#0D2547] hover:text-[#0768C7] transition-colors"
              >
                View Full Service Directory
                <ArrowRight className="w-4 h-4 ml-1.5" />
              </Link>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

/* --------- CERT BADGE --------- */

function CertBadge({
  name,
  detail,
  delay,
}: {
  name: string;
  detail: string;
  delay: number;
}) {
  return (
    <FadeIn delay={delay}>
      <div className="group flex items-center gap-4 p-5 rounded-2xl bg-[#F4F7FB] hover:bg-white border border-slate-200 hover:border-[#0768C7]/40 shadow-xs hover:shadow-[0_12px_32px_rgba(7,104,199,0.12)] hover:-translate-y-0.5 transition-all duration-300">
        <div className="w-12 h-12 rounded-xl bg-white border border-slate-200 group-hover:bg-[#E8F2FC] group-hover:border-[#0768C7]/30 flex items-center justify-center shrink-0 transition-colors">
          <ShieldCheck className="w-6 h-6 text-[#0768C7]" />
        </div>
        <div className="min-w-0">
          <div className="text-base font-bold text-[#0D2547] group-hover:text-[#0768C7] transition-colors">
            {name}
          </div>
          <div className="text-xs font-medium text-slate-500 mt-0.5">
            {detail}
          </div>
        </div>
      </div>
    </FadeIn>
  );
}

/* --------- COMPARISON SECTION --------- */

function ComparisonSection() {
  return (
    <section className="relative py-24 bg-[#F4F7FB] border-y border-slate-200/80 overflow-hidden">
      <div className="absolute -top-32 right-0 w-[420px] h-[420px] bg-[#0768C7]/[0.05] rounded-full blur-3xl pointer-events-none" />
      <div className="container relative z-10 mx-auto px-4">
        <FadeIn className="text-center max-w-4xl mx-auto mb-14">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-slate-200 text-xs font-bold uppercase tracking-wider text-[#0768C7] mb-4">
            Why Businesses Switch
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight text-[#0D2547] mb-4">
            <span className="text-[#0768C7]">Elite Global</span> vs Traditional IT Support
          </h2>
          <p className="text-lg text-slate-600">
            See why hundreds of organizations have replaced reactive legacy support with our proactive, always-on engineering team.
          </p>
        </FadeIn>

        <FadeIn>
          <div className="max-w-5xl mx-auto overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-[0_14px_40px_rgba(13,37,71,0.06)]">
            <table className="w-full text-left min-w-0">
              <thead>
                <tr className="bg-[#E8F2FC]/80 border-b border-slate-200">
                  <th className="py-4 px-4 md:py-5 md:px-8 text-xs md:text-sm font-bold text-[#0D2547] uppercase tracking-wider">
                    Feature
                  </th>
                  <th className="py-4 px-4 md:py-5 md:px-8 text-xs md:text-sm font-bold text-[#0768C7] uppercase tracking-wider text-center md:text-left">
                    Elite Global
                  </th>
                  <th className="py-4 px-4 md:py-5 md:px-8 text-xs md:text-sm font-bold text-slate-500 uppercase tracking-wider text-center md:text-left">
                    Traditional IT
                  </th>
                </tr>
              </thead>
              <tbody>
                {comparisonRows.map((row, i) => (
                  <motion.tr
                    key={row.feature}
                    initial={{ opacity: 0, x: -16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.06, duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className={cn(
                      "border-t border-slate-100",
                      i % 2 === 0 ? "bg-white" : "bg-[#F4F7FB]/50"
                    )}
                  >
                    <td className="py-4 px-4 md:py-5 md:px-8 text-xs sm:text-sm md:text-base text-[#0D2547] font-semibold">
                      {row.feature}
                    </td>
                    <td className="py-4 px-4 md:py-5 md:px-8 text-xs sm:text-sm md:text-base text-center md:text-left">
                      {typeof row.us === "boolean" ? (
                        <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-[#E8F2FC] text-[#0768C7]">
                          <Check className="w-4 h-4" />
                        </span>
                      ) : (
                        <span className="text-[#0D2547] font-semibold">{row.us}</span>
                      )}
                    </td>
                    <td className="py-4 px-4 md:py-5 md:px-8 text-xs sm:text-sm md:text-base text-center md:text-left">
                      {typeof row.them === "boolean" ? (
                        <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-slate-100 text-slate-400">
                          <XIcon className="w-4 h-4" />
                        </span>
                      ) : (
                        <span className="text-slate-500">{row.them}</span>
                      )}
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

/* =============================== PAGE =============================== */

export default function Home() {
  return (
    <>
      {/* -- HERO (100% White Light Theme) -- */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#FFFFFF] via-[#F4F7FB] to-[#E8F2FC] pt-28 pb-20 lg:pt-36 lg:pb-28 border-b border-slate-200/80">
        {/* Subtle grid & light-blue glow mesh */}
        <div
          className="absolute inset-0 pointer-events-none opacity-60"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(13,37,71,0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(13,37,71,0.035) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />
        <div className="absolute -top-32 -right-32 w-[520px] h-[520px] rounded-full bg-[#0768C7]/[0.08] blur-3xl pointer-events-none" />
        <div className="absolute -bottom-32 -left-24 w-[440px] h-[440px] rounded-full bg-[#0D2547]/[0.05] blur-3xl pointer-events-none" />

        <div className="container relative z-10 mx-auto px-6 md:px-12 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Hero Copy */}
            <div className="lg:col-span-7 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-[#0768C7]/25 text-[#0768C7] text-xs font-bold uppercase tracking-wider shadow-xs mb-6">
                <Sparkles className="w-3.5 h-3.5" />
                24x7 Enterprise IT Support &amp; Managed Services
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#0D2547] mb-6 leading-[1.08]">
                <span className="text-[#0768C7]">Complete</span> IT Support{" "}
                <br className="hidden xl:block" />
                <span className="text-[#0768C7]">Hardware</span> to{" "}
                <span className="text-[#0768C7]">Cloud</span>,
                <br />
                On-site to <span className="text-[#0768C7]">Remote</span>.
              </h1>

              <p className="text-base sm:text-lg text-slate-600 mb-9 max-w-xl mx-auto lg:mx-0 leading-relaxed">
                End-to-end IT support, cybersecurity, infrastructure projects, and cloud management. We keep your technology reliable 24x7 so you can focus on growing your business.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-10">
                <Button
                  size="lg"
                  asChild
                  className="text-base px-8 py-6 bg-[#0768C7] hover:bg-[#0553A1] text-white shadow-[0_10px_28px_rgba(7,104,199,0.28)] hover:shadow-[0_14px_34px_rgba(7,104,199,0.35)] border-0"
                >
                  <Link href="/book">
                    Talk to an Expert <ArrowRight className="ml-2 w-5 h-5" />
                  </Link>
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  asChild
                  className="text-base px-8 py-6 bg-white border-slate-300 text-[#0D2547] hover:bg-[#F4F7FB] hover:border-[#0768C7] hover:text-[#0768C7]"
                >
                  <Link href="/services">Explore Solutions</Link>
                </Button>
              </div>

              {/* Metrics Row */}
              <div className="grid grid-cols-3 gap-3 sm:gap-5 max-w-lg mx-auto lg:mx-0 pt-6 border-t border-slate-200/80">
                {heroHighlights.map((item) => (
                  <div key={item.label}>
                    <div className="text-base sm:text-lg font-extrabold text-[#0D2547]">
                      {item.value}
                    </div>
                    <div className="text-xs font-medium text-slate-500">
                      {item.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Hero Right Visual Frame */}
            <div className="lg:col-span-5">
              <div className="bg-white rounded-[28px] p-4 sm:p-5 border border-slate-200/90 shadow-[0_24px_60px_rgba(13,37,71,0.10)]">
                <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden bg-[#F4F7FB] border border-slate-100 mb-4">
                  <Image
                    src="/images/services/managed_it_services.webp"
                    alt="Elite Global Managed IT Support Team"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0D2547]/55 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2 bg-white/95 backdrop-blur-md px-3.5 py-2.5 rounded-xl border border-slate-200/80 shadow-sm">
                    <div className="flex items-center gap-2.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 shrink-0" />
                      <span className="text-xs font-bold text-[#0D2547]">
                        24x7 Proactive Operations Center
                      </span>
                    </div>
                    <span className="text-[11px] font-bold text-[#0768C7] bg-[#E8F2FC] px-2 py-0.5 rounded-full">
                      Live SLA
                    </span>
                  </div>
                </div>

                <div className="space-y-2.5">
                  {heroServicePreview.map((card) => {
                    const CardIcon = card.icon;
                    return (
                      <div
                        key={card.title}
                        className="flex items-center gap-3.5 p-3 rounded-xl bg-[#F4F7FB] border border-slate-200/70"
                      >
                        <div className="w-9 h-9 rounded-lg bg-[#E8F2FC] text-[#0768C7] flex items-center justify-center shrink-0">
                          <CardIcon className="w-4 h-4" />
                        </div>
                        <div className="min-w-0">
                          <div className="text-sm font-bold text-[#0D2547]">
                            {card.title}
                          </div>
                          <div className="text-xs text-slate-600">{card.detail}</div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* -- FULL-SPECTRUM SERVICES (ALL 12 SHEET 2 CATEGORIES + NESTED SERVICES) -- */}
      <section className="py-20 lg:py-24 bg-white text-[#0D2547] relative z-10 overflow-hidden">
        <div className="container relative z-10 mx-auto px-4 max-w-7xl">
          <FadeIn className="text-center max-w-3xl mx-auto mb-14">
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#E8F2FC] text-[#0768C7] text-xs font-bold uppercase tracking-wider mb-4">
              12 Specialized IT Categories
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight text-[#0D2547] mb-3">
              Full-Spectrum IT Services
            </h2>
            <p className="text-lg sm:text-xl font-bold text-[#0768C7]">
              Everything You Need, Under One Roof
            </p>
          </FadeIn>

          <ServicesTabs />
        </div>
      </section>

      {/* -- WHY CHOOSE US SECTION -- */}
      <section className="relative overflow-hidden bg-white pt-4">
        <div className="container relative z-10 mx-auto px-4 flex justify-center mb-[-70px] md:mb-[-110px]">
          <FadeIn className="w-full max-w-4xl">
            <div className="relative w-full h-[280px] md:h-[460px]">
              <Image
                src="/images/why-choose-us-person.png"
                alt="Why Choose Elite Global IT Services"
                fill
                className="object-contain object-bottom"
              />
            </div>
          </FadeIn>
        </div>

        <div className="bg-gradient-to-b from-[#F4F7FB] to-[#E8F2FC] border-y border-slate-200 relative z-0 pt-24 md:pt-32 pb-20 px-4 text-center">
          <FadeIn delay={0.15} className="max-w-4xl mx-auto flex flex-col items-center">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight text-[#0D2547] mb-6">
              Enterprise-Grade IT. <br className="hidden md:block" />
              <span className="text-[#0768C7]">Human-First Approach.</span>
            </h2>

            <div className="bg-white text-[#0D2547] border border-[#0768C7]/20 font-semibold px-6 py-3 rounded-full text-sm md:text-base mb-8 shadow-sm">
              Unlike cookie-cutter IT providers, we pair smart automation with dedicated human engineers.
            </div>

            <p className="text-slate-600 text-lg md:text-xl leading-relaxed mb-10 max-w-3xl">
              Our proactive monitoring catches 98% of issues before they impact your operations. We understand your business workflows, not just your servers.
            </p>

            <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left w-full max-w-3xl mx-auto mb-10">
              {[
                "Proactive monitoring that resolves issues before you notice",
                "Dedicated account manager for every business client",
                "Flexible monthly engagements with zero lock-in",
                "Remote responsiveness paired with local on-site support",
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 bg-white border border-slate-200/90 rounded-xl p-4 text-[#0D2547] font-semibold shadow-xs"
                >
                  <span className="w-6 h-6 rounded-full bg-[#E8F2FC] text-[#0768C7] flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5" />
                  </span>
                  <span className="text-sm sm:text-base leading-snug">{item}</span>
                </li>
              ))}
            </ul>

            <Button
              asChild
              className="bg-[#0768C7] hover:bg-[#0553A1] text-white rounded-full px-8 py-6 font-bold shadow-[0_8px_24px_rgba(7,104,199,0.25)] transition-all hover:-translate-y-0.5 border-0"
            >
              <Link href="/about">
                Learn More About Us <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
            </Button>
          </FadeIn>
        </div>
      </section>

      {/* -- MULTI-CLOUD SECTION -- */}
      <section className="py-24 relative overflow-hidden bg-white text-[#0D2547] z-10">
        <Image
          src="/images/multi-cloud-bg.png"
          alt="Cloud Background Texture"
          fill
          className="object-cover opacity-[0.06]"
        />

        <div className="container relative z-10 mx-auto px-4 max-w-4xl text-center">
          <FadeIn>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight text-[#0D2547] mb-6">
              <span className="text-[#0768C7]">Multi-Cloud.</span> Managed.
              <br />
              Always Available.
            </h2>
            <p className="text-lg md:text-xl text-slate-600 leading-relaxed mb-10 max-w-3xl mx-auto">
              Whether you are migrating to the cloud, optimizing existing workloads, or building a hybrid architecture, our certified engineers manage every layer from compute and storage to security and compliance.
            </p>

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left mx-auto max-w-3xl mb-12">
              {[
                "Microsoft 365, Google Workspace, Azure & AWS certified engineers",
                "99.9% uptime SLA across cloud and hybrid environments",
                "24x7 cloud monitoring, backup, and automated scaling",
                "License management and cost optimization up to 35% savings",
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-[#0D2547] font-semibold bg-[#F4F7FB] px-5 py-4 rounded-xl border border-slate-200/80 shadow-xs"
                >
                  <Check className="w-5 h-5 text-[#0768C7] shrink-0 mt-0.5" />
                  <span className="text-sm sm:text-base">{item}</span>
                </li>
              ))}
            </ul>

            <Button
              size="lg"
              asChild
              className="bg-[#0768C7] hover:bg-[#0553A1] text-white rounded-full px-8 py-6 text-base font-bold shadow-[0_8px_24px_rgba(7,104,199,0.25)] transition-all hover:-translate-y-0.5 border-0"
            >
              <Link href="/services/cloud-services">
                Explore Cloud Services <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
            </Button>
          </FadeIn>
        </div>
      </section>

      {/* -- COMPARISON TABLE -- */}
      <ComparisonSection />

      {/* -- CERTIFICATIONS & STANDARDS (LIGHT SURFACE) -- */}
      <section className="py-24 bg-white relative z-10">
        <div className="container mx-auto px-4 max-w-5xl">
          <FadeIn className="text-center max-w-3xl mx-auto mb-14">
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#E8F2FC] text-[#0768C7] text-xs font-bold uppercase tracking-wider mb-4">
              Compliance &amp; Reliability
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0D2547] leading-tight mb-4">
              Protected by <span className="text-[#0768C7]">Standards</span>.
              <br />
              Powered by <span className="text-[#0768C7]">Trust</span>.
            </h2>
            <p className="text-lg text-slate-600">
              Every service engagement follows recognized security, availability, and operational governance frameworks.
            </p>
          </FadeIn>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {certifications.map((cert, i) => (
              <CertBadge
                key={cert.name}
                name={cert.name}
                detail={cert.detail}
                delay={i * 0.06}
              />
            ))}
          </div>
        </div>
      </section>

      {/* -- TESTIMONIALS -- */}
      <section className="py-24 bg-[#F4F7FB] border-y border-slate-200/80 relative z-10 overflow-hidden">
        <div className="container relative z-10 mx-auto px-4">
          <FadeIn className="text-center max-w-3xl mx-auto mb-14">
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border border-slate-200 text-[#0768C7] text-xs font-bold uppercase tracking-wider mb-4">
              Client Outcomes
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight text-[#0D2547]">
              What <span className="text-[#0768C7]">Our Clients</span> Say
            </h2>
          </FadeIn>

          <FadeIn>
            <TestimonialSlider />
          </FadeIn>
        </div>
      </section>

      {/* -- WHO WE SERVE -- */}
      <section className="py-24 bg-white text-[#0D2547] relative z-20">
        <div className="container mx-auto px-6 md:px-12 lg:px-16 max-w-7xl">
          <div className="text-center max-w-4xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight text-[#0D2547]">
              <span className="text-[#0768C7]">IT Solutions</span> Designed Around Your{" "}
              <span className="text-[#0768C7]">Business Needs</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {businessTiers.map((tier) => (
              <motion.div
                key={tier.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: tier.delay }}
                className="group relative isolate rounded-2xl p-[1px] overflow-hidden shadow-sm hover:shadow-[0_14px_36px_rgba(7,104,199,0.12)] transition-all duration-300"
              >
                <div
                  className="absolute -inset-[100%] -z-20 animate-border-spin pointer-events-none"
                  style={{
                    background:
                      "conic-gradient(from 0deg, transparent 0%, transparent 15%, #E8F2FC 30%, #0768C7 48%, #0D2547 52%, transparent 65%, transparent 100%)",
                  }}
                />
                <div className="absolute inset-[1px] -z-10 rounded-[15px] bg-white" />
                <div className="p-8 h-full bg-transparent relative z-10 flex flex-col">
                  <h3 className="text-2xl font-bold text-[#0D2547] mb-3">
                    {tier.title}
                  </h3>
                  <p className="text-slate-600 mb-6 leading-relaxed">
                    {tier.description}
                  </p>
                  <ul className="space-y-3 text-sm text-[#0D2547]/85 mt-auto">
                    {tier.items.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <Check className="w-4 h-4 text-[#0768C7] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* -- CTA BANNER -- */}
      <CTASection />
    </>
  );
}
