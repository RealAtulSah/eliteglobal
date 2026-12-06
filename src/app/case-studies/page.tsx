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
  Sparkles,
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

function CaseStudiesTabs() {
  const [activeTab, setActiveTab] = useState(0);
  const currentStudy = caseStudies[activeTab];

  return (
    <div className="flex flex-col lg:flex-row gap-6 md:gap-10 lg:gap-12 items-start w-full max-w-[1400px] mx-auto">
      {/* Left Sidebar Menu */}
      <div className="w-full lg:w-[40%] flex flex-col gap-2.5">
        {caseStudies.map((study, index) => {
          const isActive = index === activeTab;
          return (
            <button
              key={study.id}
              type="button"
              onClick={() => setActiveTab(index)}
              className={cn(
                "group flex items-center justify-between w-full text-left py-3.5 px-5 md:py-4 md:px-6 rounded-2xl transition-all duration-300 relative border",
                isActive
                  ? "bg-white border-[#0768C7]/40 border-l-[6px] border-l-[#0768C7] shadow-[0_12px_32px_-4px_rgba(7,104,199,0.16),0_4px_12px_rgba(13,37,71,0.06)] z-10 ring-1 ring-[#0768C7]/15"
                  : "bg-white/85 border-slate-200/80 hover:bg-white hover:border-[#0768C7]/30 hover:shadow-md hover:translate-x-0.5 shadow-xs"
              )}
            >
              <div className="flex items-center gap-4 min-w-0">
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
                    ? "opacity-100 translate-x-0"
                    : "opacity-0 -translate-x-2 group-hover:opacity-70 group-hover:translate-x-0"
                )}
              />
            </button>
          );
        })}
      </div>

      {/* Right Content Area */}
      <div className="w-full lg:w-[60%] bg-white rounded-[2rem] p-6 md:p-8 lg:p-10 relative overflow-hidden flex flex-col border border-slate-200/90 shadow-[0_18px_48px_rgba(13,37,71,0.06)]">
        <div className="absolute -bottom-32 -right-32 w-[360px] h-[360px] bg-[#0768C7]/[0.05] rounded-full blur-3xl pointer-events-none" />

        <div className="relative flex-grow flex flex-col w-full">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStudy.id}
              initial={{ opacity: 0, x: -24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 24 }}
              transition={{ duration: 0.25 }}
              className="w-full flex flex-col"
            >
              <div className="flex items-center gap-2 mb-3">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-[#E8F2FC] text-[#0768C7]">
                  <currentStudy.icon className="w-3.5 h-3.5" />
                  {currentStudy.category}
                </span>
              </div>

              <h3 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-[#0D2547] mb-5 tracking-tight leading-tight">
                {currentStudy.title}
              </h3>

              <div className="space-y-4 mb-6">
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-[0.15em] text-[#0D2547] mb-2 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#0D2547]" />
                    The Challenge
                  </h4>
                  <p className="text-slate-600 text-sm md:text-base leading-relaxed bg-[#F4F7FB] p-4 rounded-2xl border border-slate-200/70">
                    {currentStudy.challenge}
                  </p>
                </div>

                <div>
                  <h4 className="text-xs font-bold uppercase tracking-[0.15em] text-[#0768C7] mb-2 flex items-center gap-2">
                    <Search className="w-3.5 h-3.5" />
                    Our Approach
                  </h4>
                  <p className="text-slate-600 text-sm md:text-base leading-relaxed bg-[#F4F7FB] p-4 rounded-2xl border border-slate-200/70">
                    {currentStudy.approach.split("\n\n")[0]}
                  </p>
                </div>

                <div>
                  <h4 className="text-xs font-bold uppercase tracking-[0.15em] text-[#0768C7] mb-2 flex items-center gap-2">
                    <TrendingUp className="w-3.5 h-3.5" />
                    The Outcome
                  </h4>
                  <ul className="space-y-2.5 mt-3">
                    {currentStudy.outcomes.map((outcome, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <div className="flex-shrink-0 mt-2 w-2 h-2 bg-[#0768C7] rotate-45 rounded-[1px]" />
                        <span className="text-[#0D2547] font-medium text-sm md:text-base leading-relaxed">
                          {outcome}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 pt-4 border-t border-slate-100">
                {currentStudy.services.map((srv) => (
                  <span
                    key={srv}
                    className="text-xs font-semibold px-3 py-1 rounded-full bg-[#F4F7FB] text-[#0D2547] border border-slate-200"
                  >
                    {srv}
                  </span>
                ))}
              </div>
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
      {/* =========== HERO (100% White Light Theme) =========== */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#FFFFFF] via-[#F4F7FB] to-[#E8F2FC] pt-28 pb-20 lg:pt-36 lg:pb-24 border-b border-slate-200/80">
        <div
          className="absolute inset-0 pointer-events-none opacity-60"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(13,37,71,0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(13,37,71,0.035) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />
        <div className="absolute -top-24 right-0 w-[460px] h-[460px] bg-[#0768C7]/[0.08] rounded-full blur-3xl pointer-events-none" />

        <div className="container relative z-10 mx-auto px-6 md:px-12 lg:px-16 text-center max-w-4xl">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-[#0768C7]/25 text-[#0768C7] text-xs font-bold uppercase tracking-wider shadow-xs mb-6">
            <Sparkles className="w-3.5 h-3.5" />
            Client Case Studies
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.08] text-[#0D2547] mb-6">
            Real IT Challenges.{" "}
            <br className="hidden md:block" />
            <span className="text-[#0768C7]">Practical Solutions.</span>{" "}
            <br className="hidden md:block" />
            Better Business Outcomes.
          </h1>

          <p className="text-base sm:text-lg md:text-xl text-slate-600 leading-relaxed max-w-3xl mx-auto mb-9">
            See how structured diagnostics, proactive management, and hands-on engineering turn recurring IT disruptions into dependable operations.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              asChild
              className="text-base px-8 py-6 bg-[#0768C7] hover:bg-[#0553A1] text-white shadow-[0_10px_28px_rgba(7,104,199,0.28)] border-0"
            >
              <Link href="/book">
                Discuss Your IT Challenge <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              asChild
              className="text-base px-8 py-6 bg-white border-slate-300 text-[#0D2547] hover:bg-[#F4F7FB] hover:border-[#0768C7] hover:text-[#0768C7]"
            >
              <Link href="/services">Explore Our Services</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* =========== INTRO SECTION (WHITE LIGHT THEME) =========== */}
      <section className="bg-white py-16 md:py-20 border-b border-slate-200/70">
        <div className="container mx-auto px-6 max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-[#F4F7FB] border border-slate-200/80 rounded-3xl p-8 md:p-10 text-center"
          >
            <p className="text-lg md:text-xl text-[#0D2547] font-medium leading-relaxed mb-5">
              Every business depends on technology differently. From unreliable hardware and network interruptions to cloud challenges and security risks, the right IT solution starts with understanding the actual problem.
            </p>
            <p className="text-base md:text-lg text-slate-600 leading-relaxed">
              Explore how our IT services help businesses improve reliability, resolve technical challenges, strengthen their infrastructure, and create a more dependable technology environment.
            </p>
          </motion.div>
        </div>
      </section>

      {/* =========== FEATURED CASE STUDIES =========== */}
      <section className="py-20 md:py-28 relative bg-[#F4F7FB] border-b border-slate-200/80">
        <div className="container relative z-10 mx-auto px-4 md:px-6 max-w-[1400px]">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-14"
          >
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border border-slate-200 text-[#0768C7] text-xs font-bold uppercase tracking-wider mb-4">
              Selected Engagements
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#0D2547] leading-tight">
              How We Help Businesses{" "}
              <span className="text-[#0768C7]">Solve Real IT Problems</span>
            </h2>
          </motion.div>

          <CaseStudiesTabs />
        </div>
      </section>

      {/* =========== OUR APPROACH TO EVERY CHALLENGE =========== */}
      <section className="py-20 md:py-28 relative bg-white overflow-hidden">
        <div className="container mx-auto px-4 md:px-6 max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#0D2547] leading-tight mb-4">
              Understand. Diagnose.{" "}
              <span className="text-[#0768C7]">Solve.</span> Improve.
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Every case is different, but our approach remains focused on understanding the real problem and delivering a practical solution.
            </p>
          </motion.div>

          {/* Steps Timeline */}
          <div className="relative">
            <div className="hidden md:block absolute top-[52px] left-[10%] right-[10%] h-[2px] bg-gradient-to-r from-transparent via-slate-200 to-transparent z-0" />

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-10 md:gap-4 relative z-10">
              {approachSteps.map((step, idx) => {
                const StepIcon = step.icon;
                return (
                  <motion.div
                    key={step.id}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: idx * 0.08 }}
                    className="flex flex-col items-center text-center group"
                  >
                    <div className="relative mb-5">
                      <div className="absolute inset-0 rounded-[22px] bg-gradient-to-b from-[#3B95F2] to-[#0768C7] blur-xl opacity-25 group-hover:opacity-60 group-hover:scale-125 transition-all duration-500 -z-10 pointer-events-none" />
                      <div className="w-[76px] h-[76px] rounded-[22px] bg-gradient-to-b from-[#2B8AF0] via-[#0768C7] to-[#0D2547] border-t border-white/30 flex items-center justify-center relative z-10 shadow-[inset_0_1.5px_1px_rgba(255,255,255,0.4),0_10px_24px_-6px_rgba(7,104,199,0.4)] group-hover:-translate-y-1.5 group-hover:scale-105 transition-all duration-300">
                        <StepIcon className="w-8 h-8 text-white stroke-[2.2]" />
                      </div>
                      <div className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-white border-2 border-[#0768C7] flex items-center justify-center shadow-md z-20">
                        <span className="text-[10px] font-extrabold text-[#0768C7]">
                          {step.id}
                        </span>
                      </div>
                    </div>

                    <h3 className="text-lg font-bold text-[#0D2547] mb-1.5 tracking-tight group-hover:text-[#0768C7] transition-colors duration-300">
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
      <section className="py-20 md:py-28 relative bg-[#F4F7FB] border-t border-slate-200/80 overflow-hidden">
        <div className="container relative z-10 mx-auto px-4 md:px-6 max-w-[1400px]">
          <div className="flex flex-col lg:flex-row gap-12 xl:gap-16 items-start">
            {/* Left Side: Title & Description */}
            <div className="lg:w-1/3 flex flex-col justify-center lg:sticky lg:top-32">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#0D2547] leading-tight mb-6">
                Technology That <br />
                <span className="text-[#0768C7]">Supports the Business</span>
              </h2>
              <p className="text-lg text-slate-600 leading-relaxed">
                Our work is ultimately about more than fixing individual IT problems. The goal is to create technology environments that are reliable, secure, manageable, and ready to support business growth.
              </p>
            </div>

            {/* Right Side: Cards Container */}
            <div className="lg:w-2/3 bg-white rounded-[32px] p-6 sm:p-8 md:p-12 shadow-[0_20px_50px_rgba(13,37,71,0.05)] border border-slate-200/80 relative w-full">
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {demonstrateItems.map((item, idx) => {
                  const DemoIcon = item.icon;
                  const numStr = String(idx + 1).padStart(2, "0");

                  const colors = [
                    {
                      text: "text-[#0768C7]",
                      iconText: "text-[#0768C7]",
                      blobBg: "bg-[#E8F2FC]",
                      circleBorder: "border-[#0768C7]/20",
                    },
                    {
                      text: "text-[#0D2547]",
                      iconText: "text-[#0D2547]",
                      blobBg: "bg-slate-100",
                      circleBorder: "border-slate-200",
                    },
                    {
                      text: "text-[#0553A1]",
                      iconText: "text-[#0553A1]",
                      blobBg: "bg-sky-50",
                      circleBorder: "border-sky-200",
                    },
                  ];
                  const color = colors[idx % colors.length];

                  return (
                    <motion.div
                      key={item.title}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.45, delay: idx * 0.08 }}
                      className="relative overflow-hidden bg-white rounded-[24px] p-6 border border-slate-200/90 hover:border-[#0768C7]/40 transition-all hover:shadow-[0_12px_30px_rgba(7,104,199,0.08)] flex flex-col h-full"
                    >
                      <div
                        className={`absolute -top-10 -right-10 w-32 h-32 rounded-[2rem] rotate-12 ${color.blobBg} opacity-80 pointer-events-none`}
                      />
                      <div
                        className={`absolute -bottom-6 -right-6 w-20 h-20 rounded-full border-[1.5px] ${color.circleBorder} bg-transparent pointer-events-none`}
                      />

                      <div className="flex justify-between items-start mb-6 relative z-10">
                        <span
                          className={`text-5xl font-black tracking-tighter ${color.text}`}
                        >
                          {numStr}
                        </span>
                        <div className="w-11 h-11 rounded-full flex items-center justify-center bg-white shadow-sm border border-slate-200 mt-1 mr-1">
                          <DemoIcon className={`w-5 h-5 ${color.iconText}`} />
                        </div>
                      </div>

                      <h3 className="text-lg sm:text-xl font-bold text-[#0D2547] mb-2.5 leading-tight relative z-10">
                        {item.title}
                      </h3>
                      <p className="text-sm text-slate-600 leading-relaxed font-medium relative z-10">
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
      <section className="py-20 bg-white border-t border-slate-200/80">
        <div className="container mx-auto px-6 md:px-12 lg:px-16 max-w-5xl">
          <div className="rounded-[32px] bg-gradient-to-br from-[#FFFFFF] via-[#F4F7FB] to-[#E8F2FC] border border-slate-200 p-10 md:p-16 text-center shadow-[0_20px_50px_rgba(13,37,71,0.06)]">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight text-[#0D2547] mb-6">
                Let&apos;s Build a More Reliable{" "}
                <span className="text-[#0768C7]">IT Environment.</span>
              </h2>
              <p className="text-lg sm:text-xl text-slate-600 max-w-3xl mx-auto mb-10 leading-relaxed">
                Whether you are dealing with an immediate technical problem or planning a larger IT improvement, our team can help you identify the right approach.
              </p>
            </motion.div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button
                size="lg"
                className="rounded-full font-bold px-8 py-6 bg-[#0768C7] hover:bg-[#0553A1] text-white shadow-[0_8px_24px_rgba(7,104,199,0.25)] border-0"
                asChild
              >
                <Link href="/book" className="flex items-center gap-2">
                  Get Support Now <ArrowRight className="w-4 h-4" />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="rounded-full font-bold px-8 py-6 bg-white border-slate-300 text-[#0D2547] hover:border-[#0768C7] hover:text-[#0768C7] hover:bg-white"
                asChild
              >
                <Link href="/services">Explore Our Services</Link>
              </Button>
            </div>

            <p className="mt-8 text-[#0768C7] font-semibold text-base sm:text-lg">
              Reliable Technology. Responsive Support. Better Business.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
