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
  ChevronDown,
  CheckCircle2,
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
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { ParticleNetwork } from "@/components/ui/ParticleNetwork";
import { cn } from "@/lib/utils";

/* ───────── CASE STUDY DATA ───────── */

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
    services: ["Hardware Support", "On-site Support", "Device Upgrades"],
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
    services: ["Remote Support", "Software Support", "Technical Assistance"],
  },
  {
    id: "06",
    category: "Managed IT Services",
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
    services: ["Managed IT Services", "Monitoring", "IT Support"],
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
    services: ["Software Support", "Application Support", "System Support"],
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
    services: ["On-site Support", "Hardware Support", "Network Support"],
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
    desc: "Choose solutions based on actual business requirements—not unnecessary complexity.",
    icon: BarChart3,
  },
];

/* ───────── CASE STUDIES TABS ───────── */

function CaseStudiesTabs() {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <div className="flex flex-col lg:flex-row gap-6 md:gap-12 lg:gap-16 items-stretch w-full max-w-[1400px] mx-auto">
      {/* Left Sidebar Menu */}
      <div className="w-full lg:w-[40%] flex flex-col gap-2.5">
        {caseStudies.map((study, index) => {
          const isActive = index === activeTab;
          return (
            <button
              key={study.id}
              onClick={() => setActiveTab(index)}
              className={cn(
                "group flex items-center justify-between w-full text-left py-3.5 px-5 md:py-4 md:px-6 rounded-2xl transition-all duration-300 relative border",
                isActive 
                  ? "bg-white border-[#FF7A00] border-l-[6px] shadow-[0_12px_32px_-4px_rgba(255,122,0,0.22),0_4px_12px_rgba(0,0,0,0.08)] z-10 ring-1 ring-[#FF7A00]/20 scale-[1.01]" 
                  : "bg-white/95 backdrop-blur-xl border-white/80 hover:bg-white hover:border-[#FF7A00]/40 hover:shadow-lg hover:translate-x-1 shadow-sm"
              )}
            >
              <div className="flex items-center gap-4 md:gap-5">
                <span className={cn(
                  "text-xs md:text-sm font-black px-2.5 py-1 rounded-lg transition-colors shrink-0",
                  isActive 
                    ? "bg-[#FF7A00]/15 text-[#FF7A00]" 
                    : "bg-slate-100 text-slate-700 group-hover:bg-[#FF7A00]/10 group-hover:text-[#FF7A00]"
                )}>
                  {study.id}
                </span>
                <span className={cn(
                  "text-sm md:text-base font-bold transition-colors line-clamp-2 leading-snug",
                  isActive ? "text-[#172554] font-extrabold" : "text-gray-800 group-hover:text-[#172554]"
                )}>
                  {study.title}
                </span>
              </div>
              <ArrowRight 
                className={cn(
                  "w-5 h-5 text-[#FF7A00] flex-shrink-0 ml-3 transition-all duration-300",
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
      <div className="w-full lg:w-[60%] bg-[#F8FAFC] rounded-[2.5rem] p-6 md:p-8 lg:p-10 relative overflow-hidden flex flex-col min-h-[600px] border border-gray-100">
        {/* Decorative background blur */}
        <div className="absolute -bottom-32 -right-32 w-[400px] h-[400px] bg-[#FF7A00]/5 rounded-full blur-3xl pointer-events-none" />

        <div className="relative flex-grow flex items-center h-full w-full">
          <AnimatePresence mode="wait">
            <motion.div 
              key={caseStudies[activeTab].id}
              initial={{ opacity: 0, x: -48 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 48 }}
              transition={{ duration: 0.3 }}
              className="absolute w-full left-0 top-1/2 -translate-y-1/2 flex flex-col"
            >
              
              <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold text-[#172554] mb-4 tracking-tight leading-tight">
                {caseStudies[activeTab].title}
              </h3>
              
              <div className="space-y-4 mb-6">
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-[0.15em] text-red-500 mb-2 flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
                    The Challenge
                  </h4>
                  <p className="text-gray-600 text-sm md:text-base leading-relaxed bg-white p-4 rounded-2xl border border-gray-100 shadow-sm">
                    {caseStudies[activeTab].challenge}
                  </p>
                </div>

                <div>
                  <h4 className="text-xs font-bold uppercase tracking-[0.15em] text-[#FFA800] mb-2 flex items-center gap-2">
                    <Search className="w-3.5 h-3.5" />
                    Our Approach
                  </h4>
                  <p className="text-gray-600 text-sm md:text-base leading-relaxed bg-white p-4 rounded-2xl border border-gray-100 shadow-sm">
                    {caseStudies[activeTab].approach.split("\n\n")[0]}
                  </p>
                </div>

                <div>
                  <h4 className="text-xs font-bold uppercase tracking-[0.15em] text-emerald-500 mb-2 flex items-center gap-2">
                    <TrendingUp className="w-3.5 h-3.5" />
                    The Outcome
                  </h4>
                  <ul className="space-y-2 mt-3">
                    {caseStudies[activeTab].outcomes.slice(0, 3).map((outcome, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <div className="flex-shrink-0 mt-1.5 w-2 h-2 bg-[#FF7A00] rotate-45 rounded-[1px]" />
                        <span className="text-gray-700 font-medium text-sm md:text-base leading-relaxed">
                          {outcome}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

/* ───────── PAGE ───────── */

export default function CaseStudiesPage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* ═══════════ HERO ═══════════ */}
      <section className="relative flex flex-col items-center justify-start md:justify-center min-h-0 md:min-h-screen pt-16 pb-12 md:pt-0 md:pb-0 overflow-hidden">
        {/* Background Video */}
        <video 
          autoPlay 
          loop 
          muted 
          playsInline 
          preload="auto"
          poster="/posters/11851036-hd_1920_1080_24fps.webp"
          className="absolute inset-0 w-full h-full object-cover z-0"
        >
          <source src="/videos/11851036-hd_1920_1080_24fps.mp4" type="video/mp4" />
        </video>

        {/* Cinematic overlays tuned for 70% background brightness */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#040914]/50 via-[#071326]/25 to-[#040914]/50 z-[1] pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#040914]/40 via-transparent to-[#040914]/25 z-[1] pointer-events-none" />

        {/* Gradient Orbs */}
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#FF7A00]/8 rounded-full blur-[150px] -translate-y-1/2 translate-x-1/4 pointer-events-none z-[1]" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-primary/8 rounded-full blur-[120px] translate-y-1/3 -translate-x-1/4 pointer-events-none z-[1]" />

        <div className="container relative z-10 mx-auto px-6 md:px-12 lg:px-24 text-left">
          <motion.div
            initial={{ opacity: 1, y: 0 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.1] text-white mb-6">
              Real IT Challenges.{" "}
              <br className="hidden md:block" />
              <span className="bg-gradient-to-r from-[#FFA800] to-[#FF7A00] bg-clip-text text-transparent">
                Practical Solutions.
              </span>{" "}
              <br className="hidden md:block" />
              <span className="whitespace-nowrap">Better Business Outcomes.</span>
            </h1>
          </motion.div>
        </div>

        {/* Fade to black to blend with the intro section below */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black to-transparent z-[2] pointer-events-none" />
      </section>

      {/* ═══════════ INTRO SECTION ═══════════ */}
      <section className="bg-black py-16 md:py-24">
        <div className="container mx-auto px-6 max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-lg md:text-xl text-white/70 leading-relaxed mb-6 text-justify">
              Every business depends on technology differently. From unreliable
              hardware and network interruptions to cloud challenges and
              security risks, the right IT solution starts with understanding
              the actual problem.
            </p>
            <p className="text-lg md:text-xl text-white/70 leading-relaxed text-justify">
              Explore how our IT services help businesses improve reliability,
              resolve technical challenges, strengthen their infrastructure,
              and create a more dependable technology environment.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ═══════════ FEATURED CASE STUDIES ═══════════ */}
      <section className="py-20 md:py-28 relative bg-[url('/images/pexels-mahmoudramadan-34268918.jpg')] bg-cover bg-center bg-fixed bg-no-repeat">
        
        {/* Dark overlay to darken the background image */}
        <div className="absolute inset-0 bg-black/60 z-0 pointer-events-none" />

        {/* Fade to black to blend with the intro section above */}
        <div className="absolute top-0 left-0 right-0 h-40 bg-gradient-to-b from-black to-transparent z-[1] pointer-events-none" />
        {/* Subtle side glows */}
        <div className="absolute top-1/4 left-0 w-[300px] h-[400px] bg-[#FF7A00]/5 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-1/4 right-0 w-[300px] h-[400px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />

        <div className="container relative z-10 mx-auto px-4 md:px-6 max-w-[1400px]">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight">
              How We Help Businesses{" "}
              <span className="bg-gradient-to-r from-[#FFA800] to-[#FF7A00] bg-clip-text text-transparent">
                Solve Real IT Problems
              </span>
            </h2>
          </motion.div>

          {/* Case Studies Tabs */}
          <div className="w-full">
            <CaseStudiesTabs />
          </div>
        </div>

        {/* Fade to gray-50 to blend with the approach section below */}
        <div className="absolute bottom-0 left-0 right-0 h-80 bg-gradient-to-t from-gray-50 via-gray-50/80 to-transparent z-[1] pointer-events-none" />
      </section>

      {/* ═══════════ OUR APPROACH TO EVERY CHALLENGE ═══════════ */}
      <section className="py-20 md:py-28 relative bg-gray-50 overflow-hidden">
        <div className="container mx-auto px-4 md:px-6 max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-gray-900 leading-tight mb-4">
              Understand. Diagnose.{" "}
              <span className="text-[#E86C14]">Solve.</span> Improve.
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto text-justify">
              Every case is different, but our approach remains focused on
              understanding the real problem and delivering a practical
              solution.
            </p>
          </motion.div>

          {/* Steps Timeline */}
          <div className="relative">
            {/* Connecting Line */}
            <div className="hidden md:block absolute top-[52px] left-[10%] right-[10%] h-[2px] bg-gradient-to-r from-transparent via-slate-200 to-transparent z-0" />

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-10 md:gap-4 relative z-10">
              {approachSteps.map((step, idx) => {
                const StepIcon = step.icon;
                return (
                  <motion.div
                    key={step.id}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: idx * 0.1 }}
                    className="flex flex-col items-center text-center group cursor-pointer"
                  >
                    {/* Squircle Badge */}
                    <div className="relative mb-5">
                      <div className="absolute inset-0 rounded-[22px] bg-gradient-to-b from-[#FFA126] to-[#E85B0A] blur-xl opacity-30 group-hover:opacity-70 group-hover:scale-125 transition-all duration-500 -z-10 pointer-events-none" />
                      <div className="w-[76px] h-[76px] rounded-[22px] bg-gradient-to-b from-[#FFA126] via-[#FF7B00] to-[#E8590C] border-t border-white/30 flex items-center justify-center relative z-10 shadow-[inset_0_1.5px_1px_rgba(255,255,255,0.4),0_10px_24px_-6px_rgba(242,107,15,0.4)] group-hover:-translate-y-1.5 group-hover:scale-105 transition-all duration-300">
                        <StepIcon className="w-8 h-8 text-white stroke-[2.2] drop-shadow-[0_2px_4px_rgba(0,0,0,0.15)]" />
                      </div>
                      <div className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-white border-2 border-[#FF7A00] flex items-center justify-center shadow-md z-20">
                        <span className="text-[10px] font-extrabold text-[#FF7A00]">
                          {step.id}
                        </span>
                      </div>
                    </div>

                    <h4 className="text-lg font-bold text-gray-900 mb-1.5 tracking-tight group-hover:text-[#E86C14] transition-colors duration-300">
                      {step.title}
                    </h4>
                    <p className="text-sm text-gray-500 leading-relaxed max-w-[200px]">
                      {step.desc}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════ WHAT OUR CASE STUDIES DEMONSTRATE (LIGHT THEME) ═══════════ */}
      <section className="py-20 md:py-28 relative bg-[#F4F6F9] overflow-hidden">
        <div className="container relative z-10 mx-auto px-4 md:px-6 max-w-[1400px]">
          <div className="flex flex-col lg:flex-row gap-12 xl:gap-20 items-start">
            
            {/* Left Side: Title & Description */}
            <div className="lg:w-1/3 flex flex-col justify-center sticky top-32">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#172554] leading-tight mb-6">
                Technology That <br />
                <span className="text-[#F97316]">Supports the Business</span>
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed text-justify">
                Our work is ultimately about more than fixing individual IT
                problems. The goal is to create technology environments that are
                reliable, secure, manageable, and ready to support business growth.
              </p>
            </div>

            {/* Right Side: Cards Container */}
            <div className="lg:w-2/3 bg-white rounded-[40px] p-8 md:p-12 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.05)] border border-gray-100/50 relative w-full">
              
              {/* Grid of Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 md:gap-8">
                {demonstrateItems.map((item, idx) => {
                  const DemoIcon = item.icon;
                  const numStr = String(idx + 1).padStart(2, '0');
                  
                  // Color cycling for numbers and icons (Orange, Green, Dark Blue)
                  const colors = [
                    { 
                      text: "text-[#F97316]", 
                      iconText: "text-[#F97316]", 
                      blobBg: "bg-orange-100", 
                      circleBorder: "border-orange-100" 
                    },
                    { 
                      text: "text-[#10B981]", 
                      iconText: "text-[#10B981]", 
                      blobBg: "bg-emerald-100", 
                      circleBorder: "border-emerald-100" 
                    },
                    { 
                      text: "text-[#172554]", 
                      iconText: "text-[#172554]", 
                      blobBg: "bg-slate-200", 
                      circleBorder: "border-slate-200" 
                    },
                  ];
                  const color = colors[idx % colors.length];
                  
                  return (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: idx * 0.1 }}
                      className="relative overflow-hidden bg-white rounded-[32px] p-6 md:p-8 border border-gray-100 hover:border-gray-200 transition-all hover:shadow-[0_8px_30px_rgba(0,0,0,0.04)] flex flex-col h-full"
                    >
                      {/* Decorative Background Blob (Top Right) */}
                      <div className={`absolute -top-10 -right-10 w-36 h-36 rounded-[2rem] rotate-12 ${color.blobBg} opacity-60 pointer-events-none`} />
                      
                      {/* Decorative Background Circle Outline (Bottom Right) */}
                      <div className={`absolute -bottom-6 -right-6 w-24 h-24 rounded-full border-[1.5px] ${color.circleBorder} bg-transparent pointer-events-none`} />
                      
                      <div className="flex justify-between items-start mb-6 relative z-10">
                        <span className={`text-6xl font-black tracking-tighter ${color.text}`}>
                          {numStr}
                        </span>
                        <div className={`w-12 h-12 rounded-full flex items-center justify-center bg-white shadow-[0_4px_12px_rgba(0,0,0,0.05)] border border-gray-50 mt-1 mr-1`}>
                          <DemoIcon className={`w-5 h-5 ${color.iconText}`} />
                        </div>
                      </div>
                      
                      <h3 className="text-lg sm:text-xl font-bold text-[#172554] mb-3 leading-tight relative z-10">
                        {item.title}
                      </h3>
                      <p className="text-[15px] text-gray-500 leading-relaxed font-medium relative z-10">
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

      {/* ═══════════ FINAL CTA ═══════════ */}
      <section className="py-24 relative overflow-hidden bg-gradient-to-br from-orange-600 via-[#D95F12] to-orange-900">
        <div className="absolute inset-0 bg-[url('/images/noise.png')] opacity-10 mix-blend-overlay" />

        {/* Decorative elements */}
        <div className="absolute top-0 left-0 w-[400px] h-[400px] bg-white/5 rounded-full blur-[100px] -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-black/10 rounded-full blur-[100px] translate-x-1/2 translate-y-1/2 pointer-events-none" />

        <div className="container relative z-10 mx-auto px-6 md:px-12 lg:px-24 text-center max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight text-white mb-6">
              Let&apos;s Build a More Reliable{" "}
              <span className="text-white/90">IT Environment.</span>
            </h2>
            <p className="text-xl text-white/85 max-w-3xl mx-auto mb-10 leading-relaxed text-justify">
              Whether you&apos;re dealing with an immediate technical problem or
              planning a larger IT improvement, our team can help you identify
              the right approach.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <Button
              size="lg"
              className="rounded-full font-semibold px-8 bg-white text-orange-600 hover:bg-gray-100 shadow-xl"
              asChild
            >
              <Link href="/book" className="flex items-center gap-2">
                Get Support Now <ArrowRight className="w-4 h-4" />
              </Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="rounded-full font-semibold px-8 border-2 border-white text-white hover:bg-white/10 hover:text-white"
              asChild
            >
              <Link href="/book">Talk to Our IT Team</Link>
            </Button>
          </motion.div>

          <p className="mt-8 text-white/70 font-medium text-lg">
            Reliable Technology. Responsive Support. Better Business.
          </p>
        </div>
      </section>
    </div>
  );
}
