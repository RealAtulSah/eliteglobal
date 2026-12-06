"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import {
  Cpu,
  Code2,
  Server,
  Cloud,
  Shield,
  Building2,
  HeadphonesIcon,
  Target,
} from "lucide-react";
import { cn } from "@/lib/utils";

const services = [
  {
    id: "hardware",
    icon: Cpu,
    title: "Hardware Support",
    desc: "Keep desktops, laptops, servers, printers, and other physical equipment reliable through diagnosis, repair, replacement, upgrades, and maintenance.",
    image: "/images/hardware-support.png",
  },
  {
    id: "software",
    icon: Code2,
    title: "Software Support",
    desc: "Resolve application problems, installation issues, configuration errors, compatibility problems, updates, and everyday software challenges.",
    image: "/images/software-support.png",
  },
  {
    id: "network",
    icon: Server,
    title: "Network Management",
    desc: "Monitor, troubleshoot, maintain, and optimize networks to provide reliable connectivity and better performance.",
    image: "/images/network-management.png",
  },
  {
    id: "cloud",
    icon: Cloud,
    title: "Cloud Services",
    desc: "Support cloud migration, setup, management, backup, security, and optimization as businesses move toward more flexible IT environments.",
    image: "/images/cloud-services.png",
  },
  {
    id: "cyber",
    icon: Shield,
    title: "Cybersecurity",
    desc: "Help protect systems, devices, networks, accounts, and business data from common security risks and evolving cyber threats.",
    image: "/images/cybersecurity.png",
  },
  {
    id: "managed",
    icon: Building2,
    title: "Managed IT Services",
    desc: "Provide ongoing IT management and support to help businesses maintain a reliable technology environment.",
    image: "/images/managed-it.png",
  },
  {
    id: "remote",
    icon: HeadphonesIcon,
    title: "Remote Support",
    desc: "Deliver fast technical assistance remotely, helping resolve suitable IT issues without waiting for an engineer to arrive.",
    image: "/images/remote-support.png",
  },
  {
    id: "onsite",
    icon: Target,
    title: "On-Site Support",
    desc: "Provide hands-on technical assistance at your location when problems require physical access to devices, infrastructure, or equipment.",
    image: "/images/onsite-support.png",
  },
];

export function InteractiveServices() {
  const [activeIndex, setActiveIndex] = useState(0);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = itemRefs.current.findIndex((ref) => ref === entry.target);
            if (index !== -1) {
              setActiveIndex(index);
            }
          }
        });
      },
      {
        rootMargin: "-40% 0px -40% 0px",
        threshold: 0,
      }
    );

    itemRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, []);

  const scrollToService = (index: number) => {
    setActiveIndex(index);
    const element = itemRefs.current[index];
    if (element) {
      const yOffset = -120;
      const y = element.getBoundingClientRect().top + window.scrollY + yOffset;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  return (
    <div className="relative w-full bg-[#F4F7FB] text-[#0D2547] z-20 py-20 md:py-28">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="text-center mb-16">
          <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border border-slate-200 text-[#0768C7] text-xs font-bold uppercase tracking-wider mb-4">
            What We Do
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight text-[#0D2547]">
            Comprehensive IT Support{" "}
            <br className="hidden md:block" />
            <span className="text-[#0768C7]">for Your Business</span>
          </h2>
        </div>

        <div className="flex flex-col lg:flex-row gap-8 lg:gap-16 items-start relative">
          {/* Left Side: Services List (Sticky) */}
          <div className="w-full lg:w-[30%] flex flex-col space-y-2 sticky top-24 z-30 bg-[#F4F7FB]/95 backdrop-blur-sm py-4 lg:py-0 lg:bg-transparent lg:backdrop-blur-none">
            {services.map((service, index) => {
              const isActive = index === activeIndex;
              const Icon = service.icon;
              return (
                <button
                  key={service.id}
                  type="button"
                  onClick={() => scrollToService(index)}
                  className={cn(
                    "w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left transition-all duration-300 border",
                    isActive
                      ? "bg-[#0768C7] border-[#0768C7] text-white shadow-[0_8px_24px_rgba(7,104,199,0.22)] transform lg:scale-[1.02]"
                      : "bg-white border-slate-200 text-[#0D2547] hover:bg-[#E8F2FC]/60 hover:border-[#0768C7]/30 shadow-xs opacity-80 hover:opacity-100"
                  )}
                >
                  <div
                    className={cn(
                      "p-1.5 rounded-lg",
                      isActive ? "bg-white/20" : "bg-[#E8F2FC]"
                    )}
                  >
                    <Icon
                      className={cn(
                        "w-5 h-5",
                        isActive ? "text-white" : "text-[#0768C7]"
                      )}
                    />
                  </div>
                  <span className="font-semibold text-base">{service.title}</span>
                </button>
              );
            })}
          </div>

          {/* Right Side: Scrollable Content List */}
          <div className="w-full lg:w-[70%] flex flex-col gap-16 lg:gap-28">
            {services.map((service, index) => (
              <div
                key={service.id}
                ref={(el) => {
                  itemRefs.current[index] = el;
                }}
                className="flex flex-col bg-white rounded-3xl p-5 sm:p-7 border border-slate-200/80 shadow-sm"
              >
                <div className="relative w-full h-[250px] lg:h-[420px] bg-[#F4F7FB] rounded-2xl overflow-hidden border border-slate-200/70">
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-slate-400 font-medium">
                    <span className="mb-2">{service.title}</span>
                  </div>
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    className="object-cover relative z-10"
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                    }}
                  />
                </div>
                <div className="pt-6">
                  <h3 className="text-xl font-bold text-[#0D2547] mb-2">
                    {service.title}
                  </h3>
                  <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
                    {service.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
