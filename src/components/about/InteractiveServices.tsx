"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { Cpu, Code2, Server, Cloud, Shield, Building2, HeadphonesIcon, Target } from "lucide-react";
import { cn } from "@/lib/utils";

const services = [
  { id: "hardware", icon: Cpu, title: "Hardware Support", desc: "Keep desktops, laptops, servers, printers, and other physical equipment reliable through diagnosis, repair, replacement, upgrades, and maintenance.", image: "/images/hardware-support.png" },
  { id: "software", icon: Code2, title: "Software Support", desc: "Resolve application problems, installation issues, configuration errors, compatibility problems, updates, and everyday software challenges.", image: "/images/software-support.png" },
  { id: "network", icon: Server, title: "Network Management", desc: "Monitor, troubleshoot, maintain, and optimize networks to provide reliable connectivity and better performance.", image: "/images/network-management.png" },
  { id: "cloud", icon: Cloud, title: "Cloud Services", desc: "Support cloud migration, setup, management, backup, security, and optimization as businesses move toward more flexible IT environments.", image: "/images/cloud-services.png" },
  { id: "cyber", icon: Shield, title: "Cybersecurity", desc: "Help protect systems, devices, networks, accounts, and business data from common security risks and evolving cyber threats.", image: "/images/cybersecurity.png" },
  { id: "managed", icon: Building2, title: "Managed IT Services", desc: "Provide ongoing IT management and support to help businesses maintain a reliable technology environment.", image: "/images/managed-it.png" },
  { id: "remote", icon: HeadphonesIcon, title: "Remote Support", desc: "Deliver fast technical assistance remotely, helping resolve suitable IT issues without waiting for an engineer to arrive.", image: "/images/remote-support.png" },
  { id: "onsite", icon: Target, title: "On-Site Support", desc: "Provide hands-on technical assistance at your location when problems require physical access to devices, infrastructure, or equipment.", image: "/images/onsite-support.png" },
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
        rootMargin: "-40% 0px -40% 0px", // Trigger when the element crosses the middle 20% of the screen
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
      const yOffset = -120; // Offset for the fixed header and spacing
      const y = element.getBoundingClientRect().top + window.scrollY + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <div className="relative w-full bg-gray-50 text-gray-900 z-20 py-20 md:py-32">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="text-center mb-16">

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight text-gray-900">
            Comprehensive IT Support <br className="hidden md:block"/> for Your Business
          </h2>
        </div>

        <div className="flex flex-col lg:flex-row gap-8 lg:gap-16 items-start relative">
          {/* Left Side: Services List (Sticky) */}
          <div className="w-full lg:w-[30%] flex flex-col space-y-2 sticky top-24 z-30 bg-gray-50/95 backdrop-blur-sm py-4 lg:py-0 lg:bg-transparent lg:backdrop-blur-none">
            {services.map((service, index) => {
              const isActive = index === activeIndex;
              const Icon = service.icon;
              return (
                <button
                  key={service.id}
                  onClick={() => scrollToService(index)}
                  className={cn(
                    "w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left transition-all duration-300 border",
                    isActive 
                      ? "bg-[#E86C14] border-[#E86C14] text-white shadow-md shadow-orange-500/20 transform lg:scale-[1.02]" 
                      : "bg-white border-gray-100 text-gray-700 hover:bg-gray-50 hover:border-gray-200 shadow-sm opacity-60 hover:opacity-100"
                  )}
                >
                  <div className={cn("p-1.5 rounded-lg", isActive ? "bg-white/20" : "bg-[#E86C14]/10")}>
                    <Icon className={cn("w-5 h-5", isActive ? "text-white" : "text-[#E86C14]")} />
                  </div>
                  <span className="font-semibold text-base">{service.title}</span>
                </button>
              );
            })}
          </div>

          {/* Right Side: Scrollable Content List */}
          <div className="w-full lg:w-[70%] flex flex-col gap-16 lg:gap-32">
            {services.map((service, index) => (
              <div 
                key={service.id}
                ref={(el) => { itemRefs.current[index] = el; }}
                className="flex flex-col"
              >
                <div className="relative w-full h-[250px] lg:h-[450px] bg-gray-100 rounded-2xl overflow-hidden shadow-xl shadow-gray-200/50 border border-gray-100">
                  {/* Text Placeholder (visible if image is missing) */}
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-gray-400 font-medium">
                    <span className="mb-2">Image for {service.title}</span>
                    <span className="text-sm font-normal">Add image to /public{service.image}</span>
                  </div>
                  <Image 
                    src={service.image} 
                    alt={service.title} 
                    fill 
                    className="object-cover relative z-10"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                    }}
                  />
                </div>
                <div className="pt-8 lg:pt-10">
                  <p className="text-lg text-gray-700 leading-relaxed text-justify">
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

