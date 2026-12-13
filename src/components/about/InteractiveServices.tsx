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
    image: "/images/hardware-support.webp",
  },
  {
    id: "software",
    icon: Code2,
    title: "Software Support",
    desc: "Resolve application problems, installation issues, configuration errors, compatibility problems, updates, and everyday software challenges.",
    image: "/images/software-support.webp",
  },
  {
    id: "network",
    icon: Server,
    title: "Network Management",
    desc: "Monitor, troubleshoot, maintain, and optimize networks to provide reliable connectivity and better performance.",
    image: "/images/network-management.webp",
  },
  {
    id: "cloud",
    icon: Cloud,
    title: "Cloud Services",
    desc: "Support cloud migration, setup, management, backup, security, and optimization as businesses move toward more flexible IT environments.",
    image: "/images/cloud-services.webp",
  },
  {
    id: "cyber",
    icon: Shield,
    title: "Cybersecurity",
    desc: "Help protect systems, devices, networks, accounts, and business data from common security risks and evolving cyber threats.",
    image: "/images/cybersecurity.webp",
  },
  {
    id: "managed",
    icon: Building2,
    title: "Managed IT Services",
    desc: "Provide ongoing IT management and support to help businesses maintain a reliable technology environment.",
    image: "/images/managed-it.webp",
  },
  {
    id: "remote",
    icon: HeadphonesIcon,
    title: "Remote Support",
    desc: "Deliver fast technical assistance remotely, helping resolve suitable IT issues without waiting for an engineer to arrive.",
    image: "/images/remote-support.webp",
  },
  {
    id: "onsite",
    icon: Target,
    title: "On-Site Support",
    desc: "Provide hands-on technical assistance at your location when problems require physical access to devices, infrastructure, or equipment.",
    image: "/images/onsite-support.webp",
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
    <div className="relative w-full bg-[#F4F7FB] text-[#0D2547] z-20 py-12 md:py-20 lg:py-28">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="text-left sm:text-center mb-10 md:mb-14 max-w-2xl sm:mx-auto">
          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight text-[#0D2547] mb-3">
            Comprehensive IT Support{" "}
            <span className="text-[#0768C7]">for Your Business</span>
          </h2>
          <p className="text-base sm:text-lg text-slate-600">
            End-to-end technical coverage across workstations, networks, cloud platforms, and security.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8 lg:gap-16 items-start relative">
          {/* Left Side: Services List (Sticky on desktop only) */}
          <div className="w-full lg:w-[30%] grid grid-cols-1 sm:grid-cols-2 lg:flex lg:flex-col gap-2 lg:gap-0 lg:space-y-2 lg:sticky lg:top-24 z-30">
            {services.map((service, index) => {
              const isActive = index === activeIndex;
              const Icon = service.icon;
              return (
                <button
                  key={service.id}
                  type="button"
                  onClick={() => scrollToService(index)}
                  className={cn(
                    "w-full min-h-[44px] flex items-center gap-3 px-4 py-2.5 rounded-xl text-left transition-colors duration-200 border cursor-pointer",
                    isActive
                      ? "bg-[#0768C7] border-[#0768C7] text-white"
                      : "bg-white border-slate-200 text-[#0D2547] hover:border-[#0768C7]/40"
                  )}
                >
                  <div
                    className={cn(
                      "p-1.5 rounded-lg shrink-0",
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
                  <span className="font-semibold text-sm sm:text-base">{service.title}</span>
                </button>
              );
            })}
          </div>

          {/* Right Side: Scrollable Content List */}
          <div className="w-full lg:w-[70%] flex flex-col gap-8 sm:gap-12 lg:gap-24">
            {services.map((service, index) => (
              <div
                key={service.id}
                ref={(el) => {
                  itemRefs.current[index] = el;
                }}
                className="flex flex-col bg-white rounded-2xl p-4 sm:p-6 lg:p-7 border border-slate-200"
              >
                <div className="relative w-full h-[210px] sm:h-[280px] lg:h-[420px] bg-[#F4F7FB] rounded-2xl overflow-hidden border border-slate-200/70">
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
