"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  Wifi,
  HardDrive,
  Cloud,
  ShieldCheck,
  Headphones,
  Settings,
  Code2,
  MapPin,
  Search,
  Stethoscope,
  Wrench,
  ClipboardCheck,
  TrendingUp,
  Server,
  Zap,
  Lock,
  Layers,
  BarChart3,
  Check,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

/* --------- CASE STUDY DATA --------- */

const caseStudies = [
  {
    id: "01",
    category: "Network Management",
    title: "Stabilizing Network Performance for a Growing Business",
    icon: Wifi,
    challenge:
      "A growing organization was experiencing inconsistent network performance, intermittent connectivity, and slow access to business applications. As the number of employees and connected devices increased, the existing network was struggling to keep up.",
    approach:
      "We assessed the existing network infrastructure, reviewed device configurations, analyzed connectivity and performance issues, and identified areas causing network instability.\n\nWe then optimized network configurations, addressed equipment and connectivity issues, improved monitoring, and introduced a more proactive approach to network maintenance.",
    outcomes: [
      "More consistent network connectivity",
      "Improved access to business applications",
      "Faster identification of network issues",
      "Better visibility into network performance",
      "A network environment prepared for future growth",
    ],
    services: ["Network Management", "IT Support", "Infrastructure Support"],
  },
  {
    id: "02",
    category: "Hardware Support",
    title: "Reducing Workplace Disruptions Caused by Hardware Failures",
    icon: HardDrive,
    challenge:
      "Employees were frequently experiencing problems with aging computers, slow workstations, faulty peripherals, and unexpected hardware failures. These issues were creating interruptions and reducing employee productivity.",
    approach:
      "We inspected affected devices, diagnosed hardware problems, identified failing components, and evaluated whether each device should be repaired, upgraded, or replaced.\n\nWhere practical, we upgraded existing equipment rather than recommending unnecessary replacements.",
    outcomes: [
      "Reduced hardware-related interruptions",
      "Improved workstation performance",
      "Extended the useful life of suitable devices",
      "Faster resolution of equipment problems",
      "Better control over hardware replacement costs",
    ],
    services: ["Hardware Solutions", "On-site Support", "Device Upgrades"],
  },
  {
    id: "03",
    category: "Cloud Services",
    title: "Creating a More Flexible Cloud Environment",
    icon: Cloud,
    challenge:
      "A business wanted to move more of its applications and resources to the cloud but needed a structured approach to migration, security, access, and ongoing management.",
    approach:
      "We reviewed the organization's existing infrastructure and business requirements, identified suitable workloads for cloud migration, and developed a practical implementation plan.\n\nThe environment was configured with appropriate access controls, backup considerations, and ongoing management practices.",
    outcomes: [
      "Greater flexibility for employees",
      "Easier access to business resources",
      "Reduced dependence on traditional infrastructure",
      "Improved scalability",
      "A more structured cloud environment",
    ],
    services: ["Cloud Services", "Cloud Migration", "Cloud Management"],
  },
  {
    id: "04",
    category: "Cybersecurity",
    title: "Strengthening Security Across a Business IT Environment",
    icon: ShieldCheck,
    challenge:
      "A business wanted to improve its overall security posture after identifying weaknesses in user access, device security, software updates, and existing security practices.",
    approach:
      "We assessed the IT environment to identify potential vulnerabilities and areas requiring attention. We then strengthened access controls, improved security configurations, reviewed endpoint protection, and recommended better security and backup practices.",
    outcomes: [
      "Stronger security controls",
      "Better management of user access",
      "Improved endpoint protection",
      "Reduced avoidable security risks",
      "Greater awareness of security requirements",
    ],
    services: ["Cybersecurity", "Endpoint Security", "Access Management"],
  },
  {
    id: "05",
    category: "Remote Support",
    title: "Helping Distributed Teams Resolve IT Issues Faster",
    icon: Headphones,
    challenge:
      "Employees working from different locations were experiencing software, application, and connectivity issues. Waiting for on-site assistance was creating unnecessary delays.",
    approach:
      "We established a structured remote-support process that allowed technicians to securely connect with affected systems, investigate issues, troubleshoot problems, and verify solutions remotely.",
    outcomes: [
      "Faster technical assistance",
      "Reduced waiting time",
      "Less dependence on on-site visits",
      "Improved support for remote employees",
      "Reduced disruption to daily work",
    ],
    services: ["Remote IT Support", "Software Troubleshooting", "Technical Assistance"],
  },
  {
    id: "06",
    category: "Managed IT Support",
    title: "Moving From Reactive IT Support to Proactive Management",
    icon: Settings,
    challenge:
      "A business was relying on reactive IT support, addressing problems only after they affected employees. This resulted in recurring issues, inconsistent maintenance, and limited visibility into the overall IT environment.",
    approach:
      "We introduced a more proactive support model covering routine maintenance, monitoring, troubleshooting, security considerations, hardware support, and ongoing technical assistance.",
    outcomes: [
      "Fewer recurring IT problems",
      "Better visibility into technology",
      "More consistent maintenance",
      "Faster response to technical issues",
      "A more predictable IT support environment",
    ],
    services: ["Managed IT Support", "Monitoring", "Asset Management"],
  },
  {
    id: "07",
    category: "Software Support",
    title: "Resolving Recurring Application Problems",
    icon: Code2,
    challenge:
      "Employees were experiencing application crashes, software configuration issues, update problems, and compatibility errors that were repeatedly interrupting their workflow.",
    approach:
      "We investigated the affected applications and systems, reviewed configurations and software versions, identified recurring causes, and applied appropriate fixes and updates.",
    outcomes: [
      "More stable applications",
      "Reduced recurring software issues",
      "Improved employee productivity",
      "Faster troubleshooting",
      "Better software configuration",
    ],
    services: ["Software Troubleshooting", "Patch Management", "System Support"],
  },
  {
    id: "08",
    category: "On-site Support",
    title: "Providing Hands-On IT Support for a Busy Workplace",
    icon: MapPin,
    challenge:
      "A business needed physical technical assistance for hardware failures, workstation setup, network equipment, peripherals, and other issues that could not be effectively resolved remotely.",
    approach:
      "Our technicians visited the workplace, inspected the affected equipment and infrastructure, diagnosed the issues, performed repairs and configurations, and tested the systems before completing the service.",
    outcomes: [
      "Faster hands-on problem resolution",
      "Reduced equipment downtime",
      "Properly configured workstations",
      "Improved workplace IT reliability",
      "Less disruption to employees",
    ],
    services: ["On-site IT Support", "Hardware Solutions", "Network Setup"],
  },
];

const approachSteps = [
  {
    id: "01",
    title: "Understand",
    desc: "We learn about the business, technology environment, and impact of the problem.",
    icon: Search,
  },
  {
    id: "02",
    title: "Diagnose",
    desc: "We investigate the underlying cause rather than focusing only on visible symptoms.",
    icon: Stethoscope,
  },
  {
    id: "03",
    title: "Solve",
    desc: "We implement the appropriate repair, configuration, upgrade, or technical solution.",
    icon: Wrench,
  },
  {
    id: "04",
    title: "Verify",
    desc: "We test the solution and confirm that the affected systems are working as expected.",
    icon: ClipboardCheck,
  },
  {
    id: "05",
    title: "Improve",
    desc: "Where possible, we recommend improvements that can reduce recurring problems and strengthen the IT environment.",
    icon: TrendingUp,
  },
];

const demonstrateItems = [
  {
    title: "Reliable Infrastructure",
    desc: "Keep essential technology available and performing consistently.",
    icon: Server,
  },
  {
    title: "Better Productivity",
    desc: "Reduce technical interruptions so employees can focus on their work.",
    icon: Zap,
  },
  {
    title: "Stronger Security",
    desc: "Address vulnerabilities and strengthen protection across your IT environment.",
    icon: Lock,
  },
  {
    title: "Greater Flexibility",
    desc: "Build IT environments that can adapt as business requirements change.",
    icon: Layers,
  },
  {
    title: "Practical IT Decisions",
    desc: "Choose solutions based on actual business requirements, not unnecessary complexity.",
    icon: BarChart3,
  },
];

/* --------- CASE STUDIES TABS --------- */

function CaseStudyDetails({ study }: { study: (typeof caseStudies)[number] }) {
  const StudyIcon = study.icon;
  return (
    <div className="w-full flex flex-col">
      <div className="flex items-center gap-2 mb-3">
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider px-2.5 py-1 rounded-md bg-[#E8F2FC] text-[#0768C7]">
          <StudyIcon className="w-3.5 h-3.5" />
          {study.category}
        </span>
      </div>

      <h3 className="text-lg sm:text-2xl lg:text-3xl font-extrabold text-[#0D2547] mb-5 tracking-tight leading-tight">
        {study.title}
      </h3>

      <div className="space-y-4 mb-6">
        <div>
          <h4 className="text-xs font-bold uppercase tracking-[0.15em] text-[#0D2547] mb-2">
            The Challenge
          </h4>
          <p className="text-slate-600 text-sm md:text-base leading-relaxed bg-[#F4F7FB] p-4 rounded-xl border border-slate-200">
            {study.challenge}
          </p>
        </div>

        <div>
          <h4 className="text-xs font-bold uppercase tracking-[0.15em] text-[#0768C7] mb-2 flex items-center gap-2">
            <Search className="w-3.5 h-3.5" />
            Our Approach
          </h4>
          <p className="text-slate-600 text-sm md:text-base leading-relaxed bg-[#F4F7FB] p-4 rounded-xl border border-slate-200">
            {study.approach.split("\n\n")[0]}
          </p>
        </div>

        <div>
          <h4 className="text-xs font-bold uppercase tracking-[0.15em] text-[#0768C7] mb-2 flex items-center gap-2">
            <TrendingUp className="w-3.5 h-3.5" />
            The Outcome
          </h4>
          <ul className="space-y-2.5 mt-3">
            {study.outcomes.map((outcome, i) => (
              <li key={i} className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-[#0768C7] shrink-0 mt-1" />
                <span className="text-[#0D2547] font-medium text-sm md:text-base leading-relaxed">
                  {outcome}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="flex flex-wrap gap-2 pt-4 border-t border-slate-100">
        {study.services.map((srv) => (
          <span
            key={srv}
            className="text-xs font-semibold px-3 py-1 rounded-md bg-[#F4F7FB] text-[#0D2547] border border-slate-200"
          >
            {srv}
          </span>
        ))}
      </div>
    </div>
  );
}

function CaseStudiesTabs() {
  const [activeTab, setActiveTab] = useState(0);
  const currentStudy = caseStudies[activeTab >= 0 ? activeTab : 0];

  return (
    <div className="flex flex-col lg:flex-row gap-6 md:gap-10 lg:gap-12 items-start w-full max-w-[1400px] mx-auto">
      {/* Left Sidebar Menu (acts as accordion on mobile/tablet) */}
      <div className="w-full lg:w-[40%] flex flex-col gap-2.5">
        {caseStudies.map((study, index) => {
          const isActive = index === activeTab;
          return (
            <div key={study.id} className="flex flex-col">
              <button
                type="button"
                aria-expanded={isActive}
                onClick={() => setActiveTab((prev) => (prev === index ? -1 : index))}
                className={cn(
                  "group flex items-center justify-between w-full min-h-[44px] text-left py-3.5 px-4 sm:px-5 md:py-4 md:px-6 rounded-xl transition-colors duration-200 border cursor-pointer",
                  isActive
                    ? "bg-white border-[#0768C7] ring-1 ring-[#0768C7]/20 shadow-xs"
                    : "bg-white/90 border-slate-200 hover:bg-white hover:border-[#0768C7]/40"
                )}
              >
                <div className="flex items-center gap-3 sm:gap-4 min-w-0">
                  <span
                    className={cn(
                      "text-xs md:text-sm font-black px-2.5 py-1 rounded-lg transition-colors shrink-0",
                      isActive
                        ? "bg-[#0768C7] text-white"
                        : "bg-[#E8F2FC] text-[#0768C7] group-hover:bg-[#0768C7]/15"
                    )}
                  >
                    {study.id}
                  </span>
                  <span
                    className={cn(
                      "text-sm md:text-base font-bold transition-colors line-clamp-2 leading-snug",
                      isActive
                        ? "text-[#0D2547] font-extrabold"
                        : "text-[#0D2547]/80 group-hover:text-[#0D2547]"
                    )}
                  >
                    {study.title}
                  </span>
                </div>
                <ArrowRight
                  className={cn(
                    "w-5 h-5 text-[#0768C7] flex-shrink-0 ml-3 transition-all duration-300",
                    isActive
                      ? "rotate-90 lg:rotate-0 opacity-100 translate-x-0"
                      : "opacity-40 lg:opacity-0 lg:-translate-x-2 group-hover:opacity-70 group-hover:translate-x-0"
                  )}
                />
              </button>

              {/* Mobile Accordion Content (< lg) */}
              {isActive && (
                <div className="lg:hidden mt-2 bg-white rounded-2xl p-5 sm:p-6 border border-slate-200">
                  <CaseStudyDetails study={study} />
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Right Content Area (Desktop >= lg) */}
      <div className="hidden lg:flex w-full lg:w-[60%] lg:min-h-[540px] bg-white rounded-2xl p-8 lg:p-10 relative flex-col border border-slate-200">
        <div className="relative flex-grow flex flex-col w-full">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStudy.id}
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 16 }}
              transition={{ duration: 0.22 }}
              className="w-full flex flex-col"
            >
              <CaseStudyDetails study={currentStudy} />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

/* --------- PAGE --------- */

export default function CaseStudiesPage() {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      {/* =========== HERO (WHITE LIGHT THEME) =========== */}
      <section className="bg-gradient-to-b from-[#FFFFFF] to-[#F4F7FB] pt-24 pb-12 sm:pt-28 sm:pb-16 lg:pt-36 lg:pb-24 border-b border-slate-200">
        <div className="container mx-auto px-4 sm:px-6 md:px-12 lg:px-16 text-left sm:text-center max-w-4xl">
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.08] text-[#0D2547] mb-5 sm:mb-6">
            Real IT Challenges.{" "}
            <br className="hidden md:block" />
            <span className="text-[#0768C7]">Practical Solutions.</span>{" "}
            <br className="hidden md:block" />
            Better Business Outcomes.
          </h1>

          <p className="text-base sm:text-lg md:text-xl text-slate-600 leading-relaxed max-w-3xl sm:mx-auto mb-8 sm:mb-9">
            See how structured diagnostics, proactive management, and hands-on engineering turn recurring IT disruptions into dependable operations.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
            <Button
              size="lg"
              asChild
              className="w-full sm:w-auto min-h-[48px] text-base px-8 py-3.5 bg-[#0768C7] hover:bg-[#0553A1] text-white border-0 shadow-xs"
            >
              <Link href="/book">
                Discuss Your IT Challenge <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              asChild
              className="w-full sm:w-auto min-h-[48px] text-base px-8 py-3.5 bg-white border-slate-300 text-[#0D2547] hover:bg-[#F4F7FB] hover:border-[#0768C7] hover:text-[#0768C7]"
            >
              <Link href="/services">Explore Our Services</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* =========== INTRO SECTION (WHITE LIGHT THEME) =========== */}
      <section className="bg-white py-12 md:py-20 border-b border-slate-200">
        <div className="container mx-auto px-4 sm:px-6 max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="bg-[#F4F7FB] border border-slate-200 rounded-2xl p-6 sm:p-8 md:p-10 text-left sm:text-center"
          >
            <p className="text-base sm:text-lg md:text-xl text-[#0D2547] font-medium leading-relaxed mb-4 sm:mb-5">
              Every business depends on technology differently. From unreliable hardware and network interruptions to cloud challenges and security risks, the right IT solution starts with understanding the actual problem.
            </p>
            <p className="text-base md:text-lg text-slate-600 leading-relaxed">
              Explore how our IT services help businesses improve reliability, resolve technical challenges, strengthen their infrastructure, and create a more dependable technology environment.
            </p>
          </motion.div>
        </div>
      </section>

      {/* =========== FEATURED CASE STUDIES =========== */}
      <section className="py-12 md:py-24 bg-[#F4F7FB] border-b border-slate-200">
        <div className="container mx-auto px-4 md:px-6 max-w-[1400px]">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-left sm:text-center mb-10 md:mb-14 max-w-3xl sm:mx-auto"
          >
            <h2 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#0D2547] leading-tight mb-3">
              How We Help Businesses{" "}
              <span className="text-[#0768C7]">Solve Real IT Problems</span>
            </h2>
            <p className="text-base sm:text-lg text-slate-600">
              Select an engagement below to review the challenge, technical approach, and operational outcomes.
            </p>
          </motion.div>

          <CaseStudiesTabs />
        </div>
      </section>

      {/* =========== OUR APPROACH TO EVERY CHALLENGE =========== */}
      <section className="py-12 md:py-24 bg-white">
        <div className="container mx-auto px-4 md:px-6 max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-left sm:text-center mb-10 md:mb-14"
          >
            <h2 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#0D2547] leading-tight mb-4">
              Understand. Diagnose.{" "}
              <span className="text-[#0768C7]">Solve.</span> Improve.
            </h2>
            <p className="text-base sm:text-lg text-slate-600 max-w-2xl sm:mx-auto">
              Every case is different, but our approach remains focused on understanding the real problem and delivering a practical solution.
            </p>
          </motion.div>

          {/* Steps Timeline */}
          <div className="relative">
            <div className="hidden md:block absolute top-8 left-[10%] right-[10%] h-px bg-slate-200 z-0" />

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-8 md:gap-4 relative z-10">
              {approachSteps.map((step, idx) => {
                const StepIcon = step.icon;
                return (
                  <motion.div
                    key={step.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.45, delay: idx * 0.06 }}
                    className="flex flex-col items-center text-center group"
                  >
                    <div className="relative mb-5">
                      <div className="w-16 h-16 rounded-2xl bg-[#0768C7] group-hover:bg-[#0553A1] text-white flex items-center justify-center relative z-10 transition-colors duration-200">
                        <StepIcon className="w-7 h-7 stroke-[2]" />
                      </div>
                      <div className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-[#0D2547] text-white flex items-center justify-center z-20">
                        <span className="text-[10px] font-bold">
                          {step.id}
                        </span>
                      </div>
                    </div>

                    <h3 className="text-lg font-bold text-[#0D2547] mb-1.5 tracking-tight group-hover:text-[#0768C7] transition-colors">
                      {step.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed max-w-[200px]">
                      {step.desc}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* =========== WHAT OUR CASE STUDIES DEMONSTRATE (LIGHT THEME) =========== */}
      <section className="py-12 md:py-24 bg-[#F4F7FB] border-t border-slate-200">
        <div className="container mx-auto px-4 md:px-6 max-w-[1400px]">
          <div className="flex flex-col lg:flex-row gap-8 sm:gap-12 xl:gap-16 items-start">
            {/* Left Side: Title & Description */}
            <div className="lg:w-1/3 flex flex-col justify-center lg:sticky lg:top-32">
              <h2 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#0D2547] leading-tight mb-4 sm:mb-6">
                Technology That <br className="hidden sm:block" />
                <span className="text-[#0768C7]">Supports the Business</span>
              </h2>
              <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
                Our work is ultimately about more than fixing individual IT problems. The goal is to create technology environments that are reliable, secure, manageable, and ready to support business growth.
              </p>
            </div>

            {/* Right Side: Cards Container */}
            <div className="lg:w-2/3 bg-white rounded-2xl p-5 sm:p-8 md:p-10 border border-slate-200 w-full">
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-5">
                {demonstrateItems.map((item, idx) => {
                  const DemoIcon = item.icon;
                  const numStr = String(idx + 1).padStart(2, "0");

                  return (
                    <motion.div
                      key={item.title}
                      initial={{ opacity: 0, y: 16 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: idx * 0.06 }}
                      className="bg-[#F4F7FB] hover:bg-white rounded-xl p-5 sm:p-6 border border-slate-200 hover:border-[#0768C7]/40 transition-colors flex flex-col h-full"
                    >
                      <div className="flex justify-between items-center mb-4 sm:mb-5">
                        <span className="text-xs font-bold tabular-nums text-[#0768C7] bg-white border border-slate-200 px-2.5 py-1 rounded-md">
                          {numStr}
                        </span>
                        <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-white border border-slate-200 text-[#0768C7]">
                          <DemoIcon className="w-5 h-5" />
                        </div>
                      </div>

                      <h3 className="text-lg font-bold text-[#0D2547] mb-2 leading-tight">
                        {item.title}
                      </h3>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        {item.desc}
                      </p>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========== FINAL CTA (WHITE LIGHT THEME) =========== */}
      <section className="py-12 md:py-20 bg-white border-t border-slate-200">
        <div className="container mx-auto px-4 sm:px-6 md:px-12 lg:px-16 max-w-5xl">
          <div className="rounded-2xl bg-[#F4F7FB] border border-slate-200 p-6 sm:p-10 md:p-14 text-center">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight text-[#0D2547] mb-5 sm:mb-6">
                Let&apos;s Build a More Reliable{" "}
                <span className="text-[#0768C7]">IT Environment.</span>
              </h2>
              <p className="text-base sm:text-xl text-slate-600 max-w-3xl mx-auto mb-8 sm:mb-10 leading-relaxed">
                Whether you are dealing with an immediate technical problem or planning a larger IT improvement, our team can help you identify the right approach.
              </p>
            </motion.div>

            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-stretch sm:items-center">
              <Button
                size="lg"
                className="w-full sm:w-auto min-h-[48px] rounded-full font-bold px-8 py-3.5 bg-[#0768C7] hover:bg-[#0553A1] text-white border-0 shadow-xs"
                asChild
              >
                <Link href="/book" className="flex items-center justify-center gap-2">
                  Get Support Now <ArrowRight className="w-4 h-4" />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="w-full sm:w-auto min-h-[48px] rounded-full font-bold px-8 py-3.5 bg-white border-slate-300 text-[#0D2547] hover:border-[#0768C7] hover:text-[#0768C7] hover:bg-white"
                asChild
              >
                <Link href="/services">Explore Our Services</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
