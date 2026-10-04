"use client";

import { useRef, useEffect, useState, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useInView, useScroll, useTransform, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  Server, Shield, Cloud, MonitorSmartphone, Cpu, Code2, HeadphonesIcon, Building2,
  Check, X as XIcon, Quote, ChevronLeft, ChevronRight, Diamond,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { CTASection } from "@/components/layout/CTASection";
import { ParticleNetwork } from "@/components/ui/ParticleNetwork";
import { LazyBackgroundVideo } from "@/components/ui/LazyBackgroundVideo";
import { cn } from "@/lib/utils";

/* ───────── DATA ───────── */

const services = [
  { 
    icon: <Cpu className="w-7 h-7" />, 
    title: "Hardware Support", 
    href: "/services/hardware-support", 
    img: "/images/services/hardware.jpg", 
    desc: "Comprehensive maintenance, repair, and lifecycle management for servers, workstations, and endpoints across your entire fleet.",
    bullets: [
      "Comprehensive maintenance and lifecycle management for servers and workstations.",
      "Rapid hardware replacement and repair to minimize downtime.",
      "Deployment and configuration of enterprise-grade networking equipment."
    ],
    ctaText: "Get Hardware Support"
  },
  { 
    icon: <Code2 className="w-7 h-7" />, 
    title: "Software Support", 
    href: "/services/software-support", 
    img: "/images/services/software.jpg", 
    desc: "Expert assistance for operating systems, enterprise applications, licensing, and bespoke software troubleshooting.",
    bullets: [
      "Expert assistance for operating systems and enterprise applications.",
      "License management and software deployment automation.",
      "Bespoke troubleshooting for custom or legacy software systems."
    ],
    ctaText: "Explore Software Services"
  },
  { 
    icon: <Server className="w-7 h-7" />, 
    title: "Network Management", 
    href: "/services/network-management", 
    img: "/images/services/network.jpg", 
    desc: "Proactive 24x7 monitoring, configuration, and optimization to keep your LAN, WAN, and Wi-Fi fast and secure.",
    bullets: [
      "Proactive 24x7 monitoring and incident resolution.",
      "Configuration and optimization for LAN, WAN, and Wi-Fi.",
      "Network segmentation and zero-trust architecture implementations."
    ],
    ctaText: "Optimize Your Network"
  },
  { 
    icon: <Cloud className="w-7 h-7" />, 
    title: "Cloud Services", 
    href: "/services/cloud-services", 
    img: "/images/services/cloud.jpg", 
    desc: "Seamless migration, hosting, and multi-cloud management across AWS, Azure, and Google Cloud Platform.",
    bullets: [
      "Seamless migration and hosting for critical workloads.",
      "Multi-cloud management across AWS, Azure, and Google Cloud Platform.",
      "Cost optimization and scalable infrastructure-as-code deployments."
    ],
    ctaText: "Migrate to the Cloud"
  },
  { 
    icon: <Shield className="w-7 h-7" />, 
    title: "Cybersecurity", 
    href: "/services/cybersecurity", 
    img: "/images/services/cybersecurity.jpg", 
    desc: "Advanced threat detection, vulnerability assessments, SIEM, and compliance-ready security operations.",
    bullets: [
      "Advanced threat detection and continuous vulnerability assessments.",
      "SIEM implementation and compliance-ready security operations.",
      "Rapid incident response and digital forensics services."
    ],
    ctaText: "Secure Your Business"
  },
  { 
    icon: <Building2 className="w-7 h-7" />, 
    title: "Managed IT Services", 
    href: "/services/managed-it-services", 
    img: "/images/services/managed-it.jpg", 
    desc: "End-to-end IT management — from helpdesk to infrastructure — so you can focus on growing your core business.",
    bullets: [
      "End-to-end IT management from helpdesk to infrastructure.",
      "Virtual CIO (vCIO) consulting for strategic technology alignment.",
      "Predictable monthly billing with transparent SLAs."
    ],
    ctaText: "Partner With Us"
  },
  { 
    icon: <HeadphonesIcon className="w-7 h-7" />, 
    title: "Remote Support", 
    href: "/services/remote-support", 
    img: "/images/services/remote.jpg", 
    desc: "24x7x365 remote helpdesk staffed by certified engineers, resolving issues in minutes from anywhere in the world.",
    bullets: [
      "24x7x365 remote helpdesk staffed by certified engineers.",
      "Resolving critical issues in minutes from anywhere in the world.",
      "Secure remote access tools enabling frictionless support sessions."
    ],
    ctaText: "Get Remote Support"
  },
  { 
    icon: <MonitorSmartphone className="w-7 h-7" />, 
    title: "On-site Support", 
    href: "/services/on-site-support", 
    img: "/images/services/onsite.jpg", 
    desc: "Dedicated local technicians available for hands-on deployment, cabling, troubleshooting, and hardware installs.",
    bullets: [
      "Dedicated local technicians available for hands-on deployments.",
      "Structured cabling and physical infrastructure installations.",
      "Scheduled maintenance visits and emergency hardware swaps."
    ],
    ctaText: "Request On-Site Tech"
  },
];

const stats = [
  { value: 500, suffix: "+", label: "Clients Worldwide" },
  { value: 24, suffix: "x7", label: "Support Available" },
  { value: 99.9, suffix: "%", label: "Uptime Guaranteed" },
  { value: 15, suffix: "+", label: "Years Experience" },
];

const comparisonRows = [
  { feature: "Response Time", us: "Under 15 minutes", them: "24–72 hours" },
  { feature: "Coverage", us: "24x7x365, Global", them: "Business hours only" },
  { feature: "Pricing Model", us: "Transparent flat-rate plans", them: "Hourly billing, hidden fees" },
  { feature: "Contract Flexibility", us: "Month-to-month, no lock-in", them: "12-24 month contracts" },
  { feature: "Security Monitoring", us: "Real-time SOC + AI-driven", them: "Periodic manual scans" },
  { feature: "Dedicated Account Manager", us: true, them: false },
];

const certifications = [
  { name: "ISO 27001", color: "#00A3FF" },
  { name: "SOC 2 Type II", color: "#2F6FED" },
  { name: "GDPR", color: "#00A3FF" },
  { name: "99.9% SLA", color: "#2F6FED" },
  { name: "PCI DSS", color: "#00A3FF" },
  { name: "Microsoft Gold", color: "#2F6FED" },
];

const clientLogos = [
  "Nexus Corp", "Skyline Digital", "Quantum Labs", "Pinnacle Systems",
  "Vertex Solutions", "Prism Analytics", "AeroNet", "Catalyst Inc",
  "BlueVault", "TerraCloud",
];

const testimonials = [
  { quote: "Elite Global Technology transformed our entire IT infrastructure in under 90 days. Their 24x7 remote team feels like an in-house department. Response times went from hours to minutes.", name: "Sarah Chen", role: "CTO", company: "Nexus Corp", avatar: "/images/avatars/sarah.jpg" },
  { quote: "We cut our IT spend by 40% while getting better uptime, faster support, and enterprise-grade cybersecurity. The ROI was visible within the first quarter.", name: "James Okafor", role: "VP of Operations", company: "Pinnacle Systems", avatar: "/images/avatars/james.jpg" },
  { quote: "Their on-site team deployed 200+ workstations across three offices in a single weekend — zero downtime, zero data loss. Absolutely world-class execution.", name: "Maria Rodriguez", role: "IT Director", company: "Skyline Digital", avatar: "/images/avatars/maria.jpg" },
  { quote: "As a small business, we needed a partner who could scale with us. Elite Global gave us enterprise-level support at a price point that actually made sense.", name: "David Kim", role: "Founder", company: "Prism Analytics", avatar: "/images/avatars/david.jpg" },
];

/* ───────── ANIMATED COUNTER ───────── */

function AnimatedCounter({ value, suffix, label }: { value: number; suffix: string; label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    const duration = 2000;
    const steps = 60;
    const increment = value / steps;
    let step = 0;
    const timer = setInterval(() => {
      step++;
      const current = Math.min(value, increment * step);
      setDisplay(Number(current.toFixed(value % 1 === 0 ? 0 : 1)));
      if (step >= steps) clearInterval(timer);
    }, duration / steps);
    return () => clearInterval(timer);
  }, [isInView, value]);

  return (
    <div ref={ref} className="text-center px-4">
      <div className="text-4xl md:text-5xl font-bold text-white mb-1 tabular-nums">
        {display}{suffix}
      </div>
      <div className="text-xs font-semibold text-white/50 uppercase tracking-widest">{label}</div>
    </div>
  );
}

/* ───────── SCROLL FADE-IN WRAPPER ───────── */

function FadeIn({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ───────── TESTIMONIAL SLIDER ───────── */

function TestimonialSlider() {
  const [current, setCurrent] = useState(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const startAutoplay = useCallback(() => {
    timerRef.current = setInterval(() => {
      setCurrent((p) => (p + 1) % testimonials.length);
    }, 5000);
  }, []);

  useEffect(() => {
    startAutoplay();
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, [startAutoplay]);

  const go = (dir: number) => {
    if (timerRef.current) clearInterval(timerRef.current);
    setCurrent((p) => (p + dir + testimonials.length) % testimonials.length);
    startAutoplay();
  };

  const t = testimonials[current];

  return (
    <div className="relative max-w-6xl mx-auto rounded-[32px] overflow-hidden shadow-2xl bg-[#FCFAF6] flex flex-col md:flex-row min-h-[400px]">
      {/* Left Content */}
      <div className="w-full md:w-[55%] p-10 md:p-16 flex flex-col justify-center relative">
        <motion.div
          key={current}
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <blockquote className="text-2xl md:text-3xl font-bold text-gray-900 mb-6 leading-snug">
            "{t.quote}"
          </blockquote>
          <p className="text-gray-800 text-lg font-medium">
            {t.name}, {t.role} at {t.company}
          </p>
        </motion.div>
      </div>

      {/* Right Image */}
      <div className="w-full md:w-[45%] h-[300px] md:h-auto relative bg-gray-200">
        <motion.div
          key={`img-${current}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="absolute inset-0"
        >
          <Image src={t.avatar} alt={t.name} fill className="object-cover" />
        </motion.div>
      </div>

      {/* Edge Navigation Arrows */}
      <button onClick={() => go(-1)} className="absolute left-0 top-1/2 -translate-y-1/2 w-10 h-16 bg-[#D95F12]/30 hover:bg-[#D95F12]/50 backdrop-blur-md flex items-center justify-center text-white transition-colors rounded-r-lg z-10" aria-label="Previous testimonial">
        <ChevronLeft className="w-6 h-6" />
      </button>
      <button onClick={() => go(1)} className="absolute right-0 top-1/2 -translate-y-1/2 w-10 h-16 bg-[#D95F12]/30 hover:bg-[#D95F12]/50 backdrop-blur-md flex items-center justify-center text-white transition-colors rounded-l-lg z-10" aria-label="Next testimonial">
        <ChevronRight className="w-6 h-6" />
      </button>
      
    </div>
  );
}

/* ───────── SERVICES TABS ───────── */
function ServicesTabs() {
  const [activeTab, setActiveTab] = useState<number | null>(1); // Set to 1 (Software Support) to match screenshot exactly, but user can change it.

  return (
    <div className="flex flex-col lg:flex-row gap-6 md:gap-12 lg:gap-16 items-stretch w-full">
      {/* Left Sidebar Menu */}
      <div className="w-full lg:w-[40%] flex flex-col gap-3">
        {services.map((service, index) => {
          const isActive = index === activeTab;
          return (
            <div key={index} className="flex flex-col">
              <button
                onClick={() => setActiveTab(isActive ? null : index)}
                className={cn(
                  "flex items-center justify-between w-full text-left py-5 px-8 md:py-6 md:px-10 rounded-r-3xl transition-all duration-300 relative z-10",
                  isActive 
                    ? "bg-white border-l-[4px] border-[#FF7A00] shadow-[0_4px_30px_rgba(0,0,0,0.06)]" 
                    : "bg-[#FCFAF7] border-l-[4px] border-transparent hover:bg-[#F5F2EA]"
                )}
              >
                <div className="flex items-center gap-6 md:gap-8">
                  <span className={cn(
                    "text-lg md:text-xl font-bold transition-colors",
                    isActive ? "text-[#FF7A00]" : "text-gray-600"
                  )}>
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className={cn(
                    "text-lg md:text-xl font-bold transition-colors",
                    isActive ? "text-[#1E3A8A]" : "text-gray-700"
                  )}>
                    {service.title}
                  </span>
                </div>
                {isActive && (
                  <ArrowRight className="w-6 h-6 text-[#FF7A00]" />
                )}
              </button>

              <AnimatePresence>
                {isActive && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden lg:hidden"
                  >
                    <div className="p-6 bg-white/60 rounded-br-3xl border-l-[4px] border-[#FF7A00] mb-2 shadow-sm">
                      <ul className="space-y-4 mb-6">
                        {service.bullets?.map((bullet, i) => (
                          <li key={i} className="flex items-start gap-4">
                            <div className="flex-shrink-0 mt-1.5 w-2.5 h-2.5 bg-[#FF7A00] rotate-45 rounded-[2px]" />
                            <span className="text-gray-700 text-base leading-relaxed">
                              {bullet}
                            </span>
                          </li>
                        ))}
                      </ul>
                      <Link 
                        href={service.href}
                        className="inline-flex items-center justify-center bg-[#FF7A00] hover:bg-[#E66A00] text-white font-bold text-base py-3 px-6 rounded-full transition-all duration-300 w-full shadow-md"
                      >
                        {service.ctaText || `Explore ${service.title}`}
                      </Link>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>

      {/* Right Content Area (Desktop Only) */}
      <div className="hidden lg:flex w-full lg:w-[60%] bg-[#FCFAF7] rounded-[2.5rem] p-8 md:p-14 lg:p-20 relative overflow-hidden flex-col min-h-[550px]">
        {/* Decorative background blur (bottom right) */}
        <div className="absolute -bottom-32 -right-32 w-[400px] h-[400px] bg-black/[0.03] rounded-full blur-3xl pointer-events-none" />

        <div className="relative flex-grow flex items-center h-full w-full">
          {services.map((service, index) => (
            <div 
              key={index}
              className={cn(
                "transition-all duration-500 absolute w-full left-0 top-1/2 -translate-y-1/2 flex flex-col",
                index === activeTab ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none invisible"
              )}
            >
              <h3 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#111827] mb-8 tracking-tight leading-tight">
                {service.title}
              </h3>
              
              <ul className="space-y-8 mb-14">
                {service.bullets?.map((bullet, i) => (
                  <li key={i} className="flex items-start gap-5">
                    {/* Diamond shape bullet */}
                    <div className="flex-shrink-0 mt-2.5 w-3.5 h-3.5 bg-[#FF7A00] rotate-45 rounded-[2px]" />
                    <span className="text-gray-600 text-lg md:text-xl leading-relaxed">
                      {bullet}
                    </span>
                  </li>
                ))}
              </ul>

              <div>
                <Link 
                  href={service.href}
                  className="inline-flex items-center justify-center bg-[#FF7A00] hover:bg-[#E66A00] text-white font-bold text-lg py-4 px-10 rounded-full transition-all duration-300 shadow-[0_8px_20px_rgba(255,122,0,0.2)] hover:shadow-[0_8px_25px_rgba(255,122,0,0.3)] hover:-translate-y-0.5"
                >
                  {service.ctaText || `Explore ${service.title}`}
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ───────── CERT BADGE SVG ───────── */
function CertBadge({ name, color, delay }: { name: string; color: string; delay: number }) {
  return (
    <FadeIn delay={delay}>
      <div className="group flex items-center gap-4 px-6 py-4 md:px-8 md:py-5 rounded-[24px] bg-gradient-to-b from-white/20 to-white/5 backdrop-blur-xl border-[2px] border-white/20 shadow-[inset_0_0_20px_rgba(255,255,255,0.15),0_8px_32px_rgba(0,0,0,0.3)] hover:from-white/30 hover:to-white/10 hover:border-white/30 hover:-translate-y-1 hover:shadow-[inset_0_0_30px_rgba(255,255,255,0.2),0_12px_40px_rgba(0,0,0,0.5)] transition-all duration-300 cursor-pointer">
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none" className="shrink-0 w-8 h-8 md:w-10 md:h-10">
          <circle cx="14" cy="14" r="13" stroke={color} strokeWidth="1.5" opacity="0.6" className="group-hover:opacity-100 transition-opacity" />
          <path d="M10 14.5L13 17L18 11" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <span className="text-base md:text-lg font-bold text-white/90 group-hover:text-white transition-colors whitespace-nowrap tracking-wide">{name}</span>
      </div>
    </FadeIn>
  );
}

/* ───────── CLIENT LOGO SVG ───────── */
function LogoPlaceholder({ name }: { name: string }) {
  return (
    <div className="flex-shrink-0 mx-6 flex items-center justify-center h-14 px-8 rounded-lg border border-white/[0.04] bg-white/[0.015] text-white/20 hover:text-white/50 hover:border-white/10 hover:bg-white/[0.03] transition-all duration-300 select-none group">
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="mr-2 opacity-30 group-hover:opacity-60 transition-opacity">
        <rect x="2" y="4" width="20" height="16" rx="2" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M8 12H16M12 8V16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
      <span className="text-sm font-bold tracking-wider whitespace-nowrap">{name}</span>
    </div>
  );
}

/* ───────── COMPARISON SECTION ───────── */
function ComparisonSection() {
  return (
    <section className="relative w-full z-0 bg-transparent">
      {/* Pure CSS Sticky Background - Restored Scroll Animation */}
      <div className="absolute top-[-100vh] bottom-[-100vh] left-0 w-full -z-10">
        <div className="sticky top-0 w-full h-screen overflow-hidden bg-white">
          <div className="relative w-full max-h-[70vh] overflow-hidden">
            <Image
              src="/comparison-bg.webp"
              alt="Comparison Background"
              width={1920}
              height={1080}
              priority
              className="w-full h-auto object-top"
            />
            {/* Blend gradient to fade out bottom edge */}
            <div className="absolute bottom-0 left-0 w-full h-48 bg-gradient-to-t from-white to-transparent" />
          </div>
        </div>
      </div>

      <div className="container relative z-20 mx-auto px-4 pt-24 pb-8 md:pb-32">
        <FadeIn className="text-center max-w-5xl mx-auto mb-14">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight text-gray-900 mb-4">
            <span className="bg-gradient-to-r from-amber-300 to-orange-500 bg-clip-text text-transparent">Elite Global</span> vs Traditional IT Support
          </h2>
          <p className="text-lg md:text-xl text-gray-600">See why hundreds of businesses have replaced their legacy IT support with our proactive, always-on approach.</p>
        </FadeIn>

        <FadeIn>
          <div className="max-w-5xl mx-auto overflow-x-auto rounded-2xl border border-gray-200/60 bg-white shadow-[0_8px_32px_rgba(0,0,0,0.08)]">
            <table className="w-full text-left min-w-0">
              <thead>
                <tr className="bg-[#f0f4f8]">
                  <th className="py-3 px-2 md:pt-6 md:pb-10 md:px-8 text-[10px] md:text-base font-semibold text-gray-500 uppercase tracking-wider">Feature</th>
                  <th className="py-3 px-2 md:pt-6 md:pb-10 md:px-8 text-[10px] md:text-base font-semibold text-primary uppercase tracking-wider text-center md:text-left">Elite Global</th>
                  <th className="py-3 px-2 md:pt-6 md:pb-10 md:px-8 text-[10px] md:text-base font-semibold text-gray-400 uppercase tracking-wider text-center md:text-left">Traditional IT</th>
                </tr>
              </thead>
              <tbody>
                {comparisonRows.map((row, i) => (
                  <motion.tr key={i}
                    initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }} transition={{ delay: i * 0.08, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    className={`border-t border-gray-100 ${i % 2 === 0 ? "bg-white/40" : "bg-white/20"}`}
                  >
                    <td className="py-3 px-2 md:pt-6 md:pb-10 md:px-8 text-[11px] md:text-base text-gray-700 font-medium leading-tight">{row.feature}</td>
                    <td className="py-3 px-2 md:pt-6 md:pb-10 md:px-8 text-[11px] md:text-base text-center md:text-left">
                      {typeof row.us === "boolean"
                        ? <Check className="w-4 h-4 md:w-6 md:h-6 text-green-500 mx-auto md:mx-0" />
                        : <span className="text-[#0B1120] font-semibold">{row.us}</span>}
                    </td>
                    <td className="py-3 px-2 md:pt-6 md:pb-10 md:px-8 text-[11px] md:text-base text-center md:text-left">
                      {typeof row.them === "boolean"
                        ? <XIcon className="w-4 h-4 md:w-6 md:h-6 text-red-400 mx-auto md:mx-0" />
                        : <span className="text-gray-400">{row.them}</span>}
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </FadeIn>
      </div>

      {/* ── EMPTY SPACER SECTION (dark bg) moved here for stacking context ── */}
      <div className="relative z-10 -mt-32">
        {/* Top gradient blur - covers background but table overlays on top */}
        <div className="absolute -top-64 left-0 w-full h-64 bg-[#0B1120]/50 backdrop-blur-xl [mask-image:linear-gradient(to_bottom,transparent,black)] pointer-events-none" />
        <div className="absolute -top-64 left-0 w-full h-64 bg-gradient-to-b from-transparent via-[#0B1120]/50 to-[#0B1120] pointer-events-none" />
        <div className="min-h-[40vh] bg-[#0B1120] relative z-20" />
        {/* Bottom gradient blur - fades out from spacer to below with blurness */}
        <div className="absolute -bottom-64 left-0 w-full h-64 bg-[#0B1120]/50 backdrop-blur-xl [mask-image:linear-gradient(to_top,transparent,black)] pointer-events-none z-10" />
        <div className="absolute -bottom-64 left-0 w-full h-64 bg-gradient-to-t from-transparent via-[#0B1120]/50 to-[#0B1120] pointer-events-none z-10" />
      </div>
    </section>
  );
}

/* ═══════════════════════════════ PAGE ═══════════════════════════════ */

export default function Home() {
  return (
    <>
      {/* ── HERO ── */}
      <section className="relative flex items-center justify-center min-h-screen overflow-hidden">
        {/* Animated gradient mesh */}
        <div className="hero-gradient-mesh" />
        <div className="hero-blob-1" />
        <div className="hero-blob-2" />

        {/* Mobile First-Paint Background (35KB Instant Sub-Second LCP) */}
        <div className="md:hidden absolute inset-0 z-[1] overflow-hidden">
          <Image
            src="/posters/Ribbons_forming_glowing_text_1080p_202609091807.webp"
            alt="Elite Global IT Technology"
            fill
            priority
            sizes="100vw"
            className="object-cover scale-[1.3]"
          />
        </div>

        {/* Desktop High-Definition Video Background (1080p 60fps) */}
        <video 
          autoPlay 
          loop 
          muted 
          playsInline 
          preload="metadata"
          poster="/posters/Ribbons_forming_glowing_text_1080p_202609091807.webp"
          className="hidden md:block absolute inset-0 w-full h-full object-cover z-[1] scale-[1.3]"
          aria-hidden="true"
        >
          <source src="/videos/Ribbons_forming_glowing_text_1080p_202609091807.mp4" type="video/mp4" />
          <track kind="captions" />
        </video>

        {/* Cinematic overlays tuned for 70% background brightness */}
        <div className="absolute inset-0 z-[3] bg-gradient-to-b from-[#040914]/50 via-[#071326]/25 to-[#040914]/50 pointer-events-none" />
        <div className="absolute inset-0 z-[3] bg-gradient-to-r from-[#040914]/40 via-transparent to-[#040914]/25 pointer-events-none" />

        <div className="container relative z-10 mx-auto px-6 md:px-12 lg:px-24 pt-24 pb-20 flex flex-col lg:flex-row items-center gap-12">
          {/* Hero text */}
          <div className="flex-1 text-center lg:text-left">
            <motion.h1 initial={{ opacity: 1, y: 0 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white mb-6 leading-[1.1]"
            >
              <span className="bg-gradient-to-r from-amber-300 to-orange-500 bg-clip-text text-transparent">Complete</span> IT Support <br className="hidden lg:block" />
              <span className="bg-gradient-to-r from-amber-300 to-orange-500 bg-clip-text text-transparent">Hardware</span> to <span className="bg-gradient-to-r from-amber-300 to-orange-500 bg-clip-text text-transparent">Cloud</span>, <br />
              On-site to <span className="bg-gradient-to-r from-amber-300 to-orange-500 bg-clip-text text-transparent">Remote</span>.
            </motion.h1>

            <motion.p initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }}
              className="text-base md:text-lg text-white/60 mb-10 max-w-xl leading-relaxed"
            >
              End-to-end IT support, cybersecurity, and cloud services. We manage your tech 24/7 so you can focus on what matters most.
            </motion.p>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.35 }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
            >
              <Button size="lg" asChild className="text-lg px-8 py-6 shadow-[0_0_25px_rgba(232,108,20,0.35)] hover:shadow-[0_0_40px_rgba(232,108,20,0.55)] hover:scale-[1.03] transition-all duration-300">
                <Link href="/book">Talk to an Expert <ArrowRight className="ml-2 w-5 h-5" /></Link>
              </Button>
              <Button size="lg" variant="outline" asChild className="text-lg px-8 py-6 bg-white/5 border-white/10 hover:bg-white/10 hover:text-white backdrop-blur-sm transition-all duration-300">
                <Link href="/services">Explore Solutions</Link>
              </Button>
            </motion.div>
          </div>
        </div>
      </section>


      {/* ── SERVICES (charcoal bg, alternating) ── */}
      <section className="py-20 bg-white text-gray-900 relative z-10 overflow-hidden">
        <div className="glow-accent w-[500px] h-[500px] bg-primary/8 -top-40 -right-40" />

        <div className="container relative z-10 mx-auto px-4">
          <FadeIn className="text-center max-w-full mx-auto mb-14 px-2 lg:px-0">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight text-gray-900 mb-3">
              Full-Spectrum IT Services
            </h2>
            <p className="text-xl sm:text-2xl font-bold text-[#FF7A00]">
              Everything You Need, Under One Roof
            </p>
          </FadeIn>

          <ServicesTabs />
        </div>
      </section>

      {/* ── WHY CHOOSE US SECTION (Digital SWARAJ Theme) ── */}
      <section className="relative overflow-hidden bg-white pt-0">
        {/* Top White Section for the Image */}
        <div className="container relative z-10 mx-auto px-4 flex justify-center mb-[-80px] md:mb-[-120px]">
          <FadeIn className="w-full max-w-4xl">
            <div className="relative w-full h-[300px] md:h-[500px]">
              <Image 
                src="/images/why-choose-us-person.png" 
                alt="Why Choose Us" 
                fill 
                className="object-contain object-bottom" 
              />
            </div>
          </FadeIn>
        </div>

        {/* Bottom Orange Section */}
        <div className="bg-[#E86C14] relative z-0 pt-28 md:pt-36 pb-20 px-4 text-center">
          <FadeIn delay={0.2} className="max-w-4xl mx-auto flex flex-col items-center">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight text-white mb-6">
              Enterprise-Grade IT. <br className="hidden md:block" />
              <span className="text-white">Human-First Approach.</span>
            </h2>
            
            <div className="bg-white text-[#1E3A8A] font-semibold px-6 py-3 rounded-full text-sm md:text-base mb-8 shadow-md">
              Unlike cookie-cutter IT providers, we pair cutting-edge automation with real human engineers.
            </div>

            <p className="text-white/95 text-lg md:text-xl leading-relaxed mb-10 max-w-3xl">
              Our proactive monitoring catches 98% of issues before they impact your operations. We understand your business, not just your servers.
            </p>

            <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left mx-auto mb-8">
              {["Proactive monitoring — we fix it before you notice", "Dedicated account manager for every client", "No long-term contracts — earn your trust monthly", "Global coverage with local on-site capability"].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-white font-medium">
                  <Check className="w-5 h-5 text-[#1E3A8A] shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </FadeIn>

          {/* Learn More Button at bottom right */}
          <div className="absolute bottom-6 right-6 md:bottom-10 md:right-10 hidden sm:block">
            <Button asChild className="bg-[#D95F12] hover:bg-[#C2520E] text-white rounded-full px-8 py-6 font-bold shadow-lg transition-all hover:scale-105 border border-white/20">
              <Link href="/about">Learn More About Us <ArrowRight className="ml-2 w-4 h-4" /></Link>
            </Button>
          </div>
          
          {/* Mobile centered button */}
          <div className="mt-8 sm:hidden">
            <Button asChild className="bg-[#D95F12] hover:bg-[#C2520E] text-white rounded-full px-8 py-6 font-bold shadow-lg transition-all border border-white/20">
              <Link href="/about">Learn More About Us <ArrowRight className="ml-2 w-4 h-4" /></Link>
            </Button>
          </div>
        </div>
      </section>

      {/* ── MULTI-CLOUD SECTION (Light Theme) ── */}
      <section className="py-28 relative overflow-hidden bg-white text-gray-900 z-10">
        {/* Light Grey Cloud Texture Background */}
        <Image 
          src="/images/multi-cloud-bg.png" 
          alt="Cloud Background Texture" 
          fill 
          className="object-cover opacity-[0.08]" 
        />
        
        <div className="container relative z-10 mx-auto px-4 max-w-4xl text-center">
          <FadeIn>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight text-gray-900 mb-6">
              <span className="bg-gradient-to-r from-amber-300 to-orange-500 bg-clip-text text-transparent">Multi-Cloud.</span> Managed.<br/>Always Available.
            </h2>
            <p className="text-lg md:text-xl text-gray-600 leading-relaxed mb-10 max-w-3xl mx-auto">
              Whether you&apos;re migrating to the cloud, optimizing existing infrastructure, or building a hybrid architecture, our certified cloud engineers manage every layer — from compute and storage to security and compliance.
            </p>
            
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left mx-auto max-w-3xl mb-12">
              {["AWS, Azure & GCP certified engineers", "99.9% uptime SLA across all platforms", "24x7 cloud monitoring and auto-scaling", "Cost optimization — average 35% savings"].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-[#0B1120] font-semibold bg-white/60 backdrop-blur-md px-6 py-4 rounded-xl shadow-[0_4px_20px_rgba(0,0,0,0.03)] border border-white/50">
                  <Check className="w-5 h-5 text-[#0091FF] shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            
            <Button size="lg" asChild className="bg-[#D95F12] hover:bg-[#C2520E] text-white rounded-full px-8 py-6 text-lg font-bold shadow-lg transition-all hover:scale-105 border border-white/20">
              <Link href="/services/cloud">Explore Cloud Services <ArrowRight className="ml-2 w-5 h-5" /></Link>
            </Button>
          </FadeIn>
        </div>
      </section>

      {/* ── COMPARISON TABLE (Curtain Reveal Parallax Background) ── */}
      <ComparisonSection />


      {/* ── CERTIFICATIONS (Video Background) ── */}
      <section className="relative min-h-[100vh] flex flex-col justify-center py-14 z-10 bg-[#0B1120]">
        {/* Background Video (Lazy Loaded to prevent 7.7MB initial download) */}
        <LazyBackgroundVideo
          src="/Digital_security_shield_glowing_1080p_20260910230635.mp4"
          poster="/posters/Digital_security_shield_glowing_1080p_20260910230635.webp"
          className="absolute inset-0 w-full h-full object-cover -z-20"
        />
        {/* Blend video top edge with the solid spacer above it */}
        <div className="absolute inset-0 w-full h-32 bg-gradient-to-b from-[#0B1120] to-transparent z-0 pointer-events-none" />

        {/* Text absolutely positioned to overlap the top boundary without affecting flex layout */}
        <div className="absolute top-[0vh] md:top-[-15vh] left-0 right-0 z-20 w-full px-4 pointer-events-none pt-4 md:pt-0">
          <FadeIn className="text-center">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-tight">
              Protected by <span className="bg-gradient-to-r from-amber-300 to-orange-500 bg-clip-text text-transparent">Standards</span>.<br />Powered by <span className="bg-gradient-to-r from-amber-300 to-orange-500 bg-clip-text text-transparent">Trust</span>.
            </h2>
          </FadeIn>
        </div>

        <div className="container relative z-10 mx-auto px-4 w-full">

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 max-w-4xl mx-auto">
            {certifications.map((cert, i) => (
              <CertBadge key={i} name={cert.name} color={cert.color} delay={i * 0.08} />
            ))}
          </div>
        </div>
      </section>


      {/* ── TESTIMONIALS (orange/white split bg) ── */}
      <section className="py-20 bg-gradient-to-b from-[#D95F12] from-65% to-white to-65% relative z-10 overflow-hidden">
        <div className="glow-accent w-[500px] h-[500px] bg-white/10 top-0 right-0" />

        <div className="container relative z-10 mx-auto px-4">
          <FadeIn className="text-center max-w-3xl mx-auto mb-14">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight text-white">What <span className="text-black">Our Clients</span> Say</h2>
          </FadeIn>

          <FadeIn>
            <TestimonialSlider />
          </FadeIn>
        </div>
      </section>

      {/* ── WHO WE SERVE ── */}
      <section className="py-24 bg-white text-gray-900 relative z-20">
        <div className="container mx-auto px-6 md:px-12 lg:px-24">
          <div className="text-center max-w-4xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight text-gray-900">
              <span className="bg-gradient-to-r from-amber-400 to-orange-500 bg-clip-text text-transparent">IT Solutions</span> Designed Around Your <span className="bg-gradient-to-r from-amber-400 to-orange-500 bg-clip-text text-transparent">Business Needs</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Small Business */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }} 
              whileInView={{ opacity: 1, y: 0 }} 
              viewport={{ once: true, margin: "-50px" }} 
              transition={{ duration: 0.6, delay: 0.1 }}
              className="group relative isolate rounded-2xl p-[1px] overflow-hidden shadow-sm hover:shadow-md transition-all duration-300"
            >
              <div 
                className="absolute -inset-[100%] -z-20 animate-border-spin pointer-events-none" 
                style={{ 
                  background: 'conic-gradient(from 0deg, transparent 0%, transparent 10%, #ffedd5 25%, #fb923c 45%, #ea580c 50%, transparent 55%, transparent 100%)'
                }} 
              />
              <div className="absolute inset-[1px] -z-10 rounded-[15px] bg-white" />
              <div className="p-8 h-full bg-transparent relative z-10">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Small Businesses</h3>
                <p className="text-gray-600 mb-6">Get reliable IT expertise without the cost and complexity of building a large internal IT department.</p>
                <ul className="space-y-3 text-sm text-gray-500">
                  <li>• Everyday IT support</li>
                  <li>• Network management</li>
                  <li>• Hardware & software setup</li>
                </ul>
              </div>
            </motion.div>

            {/* Mid-size */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }} 
              whileInView={{ opacity: 1, y: 0 }} 
              viewport={{ once: true, margin: "-50px" }} 
              transition={{ duration: 0.6, delay: 0.2 }}
              className="group relative isolate rounded-2xl p-[1px] overflow-hidden shadow-sm hover:shadow-md transition-all duration-300"
            >
              <div 
                className="absolute -inset-[100%] -z-20 animate-border-spin pointer-events-none" 
                style={{ 
                  background: 'conic-gradient(from 0deg, transparent 0%, transparent 10%, #ffedd5 25%, #fb923c 45%, #ea580c 50%, transparent 55%, transparent 100%)'
                }} 
              />
              <div className="absolute inset-[1px] -z-10 rounded-[15px] bg-white" />
              <div className="absolute top-0 right-0 w-32 h-32 bg-orange-500/10 blur-[50px] -z-10" />
              <div className="p-8 h-full bg-transparent relative z-10">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Mid-size Companies</h3>
                <p className="text-gray-600 mb-6">As you grow, your IT environment becomes complex. We build scalable and secure technology infrastructure.</p>
                <ul className="space-y-3 text-sm text-gray-500">
                  <li>• IT infrastructure management</li>
                  <li>• Security & Cloud adoption</li>
                  <li>• Employee support</li>
                </ul>
              </div>
            </motion.div>

            {/* Enterprise */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }} 
              whileInView={{ opacity: 1, y: 0 }} 
              viewport={{ once: true, margin: "-50px" }} 
              transition={{ duration: 0.6, delay: 0.3 }}
              className="group relative isolate rounded-2xl p-[1px] overflow-hidden shadow-sm hover:shadow-md transition-all duration-300"
            >
              <div 
                className="absolute -inset-[100%] -z-20 animate-border-spin pointer-events-none" 
                style={{ 
                  background: 'conic-gradient(from 0deg, transparent 0%, transparent 10%, #ffedd5 25%, #fb923c 45%, #ea580c 50%, transparent 55%, transparent 100%)'
                }} 
              />
              <div className="absolute inset-[1px] -z-10 rounded-[15px] bg-white" />
              <div className="p-8 h-full bg-transparent relative z-10">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Enterprises</h3>
                <p className="text-gray-600 mb-6">Enterprise environments require robust infrastructure, security, scalability, and reliable support operations.</p>
                <ul className="space-y-3 text-sm text-gray-500">
                  <li>• Multi-location infrastructure</li>
                  <li>• Advanced Cybersecurity</li>
                  <li>• Managed IT operations</li>
                </ul>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── CTA BANNER ── */}
      <CTASection />
    </>
  );
}
