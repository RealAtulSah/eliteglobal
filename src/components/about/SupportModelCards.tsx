"use client";

import { useState } from "react";
import Image from "next/image";
import { HeadphonesIcon, Target, ArrowRight } from "lucide-react";

export function SupportModelCards() {
  const [hoveredCard, setHoveredCard] = useState<"remote" | "onsite" | null>(null);

  const isRemoteImageRight = hoveredCard === "remote" || hoveredCard === "onsite";
  const isOnsiteImageLeft = hoveredCard === "onsite" || hoveredCard === "remote";

  return (
    <div className="w-full flex flex-col gap-0 border-y border-slate-200 select-none">
      {/* Card 1: Remote Support */}
      <div 
        onMouseEnter={() => setHoveredCard("remote")}
        onMouseLeave={() => setHoveredCard(null)}
        className="w-full relative h-[260px] sm:h-[290px] lg:h-[320px] bg-white border-b border-slate-200 overflow-hidden group cursor-pointer"
      >
        {/* Sliding Image: Stays on Left by default; Moves to Right when either card is hovered */}
        <div 
          className={`absolute top-0 left-0 w-full md:w-1/2 h-full z-20 transition-transform duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] ${
            isRemoteImageRight ? "md:translate-x-full shadow-[-15px_0_35px_rgba(0,0,0,0.15)]" : "md:translate-x-0 shadow-[15px_0_35px_rgba(0,0,0,0.15)]"
          }`}
        >
          <Image 
            src="/images/remote-support-model.png" 
            alt="Remote Support" 
            fill 
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
            priority
          />
        </div>

        {/* Left Side Content: STRICTLY WHITE background for description when Remote is hovered; Orange for title when Onsite is hovered */}
        <div 
          className={`absolute top-0 left-0 w-full md:w-1/2 h-full z-10 flex flex-col justify-center px-6 md:px-12 lg:px-16 ${
            hoveredCard === "remote" 
              ? "bg-white text-gray-900" 
              : "bg-gradient-to-r from-[#FF7A00] via-[#FF6D00] to-[#E65100] text-white"
          }`}
        >
          {hoveredCard === "remote" ? (
            /* Active Reveal on Hover: Detailed Description strictly on WHITE background */
            <div className="transition-all duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] translate-x-0 opacity-100">
              <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-[#E86C14] mb-2">
                <HeadphonesIcon className="w-3.5 h-3.5 text-[#E86C14]" /> Fast & Reliable Resolution
              </div>
              <h4 className="text-xl sm:text-2xl font-bold text-[#0B1120] tracking-tight mb-2.5">
                Remote Support
              </h4>
              <p className="text-xs sm:text-sm lg:text-base text-gray-700 font-medium leading-relaxed max-w-lg text-justify">
                Get technical assistance quickly for software issues, system troubleshooting, configuration problems, connectivity issues, and other problems that can be handled remotely.
              </p>
            </div>
          ) : (
            /* When Onsite is hovered, Remote image moves right and this title appears smoothly on ORANGE background */
            <div 
              className={`transition-all duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] ${
                isRemoteImageRight 
                  ? "translate-x-0 opacity-100" 
                  : "-translate-x-12 opacity-0 pointer-events-none"
              }`}
            >
              <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-white/80 mb-2">
                <HeadphonesIcon className="w-3.5 h-3.5 text-white" /> 01 / Instant Digital Assistance
              </div>
              <h3 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight mb-2.5 drop-shadow-sm">
                Remote Support
              </h3>
              <div className="flex items-center gap-2 text-xs font-semibold text-white/80">
                <ArrowRight className="w-3.5 h-3.5 text-white rotate-180" />
                <span>Available Worldwide</span>
                <span className="w-6 h-[2px] bg-white/70"></span>
              </div>
            </div>
          )}
        </div>

        {/* Right Side Content: Always ORANGE background with white title */}
        <div 
          className={`absolute top-0 right-0 w-full md:w-1/2 h-full z-10 flex flex-col justify-center px-6 md:px-12 lg:px-16 bg-gradient-to-r from-[#FF7A00] via-[#FF6D00] to-[#E65100] text-white transition-all duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] ${
            isRemoteImageRight ? "translate-x-full opacity-0 pointer-events-none" : "translate-x-0 opacity-100"
          }`}
        >
          <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-white/80 mb-2">
            <HeadphonesIcon className="w-3.5 h-3.5 text-white" /> 01 / Instant Digital Assistance
          </div>
          <h3 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight mb-2.5 drop-shadow-sm">
            Remote Support
          </h3>
          <div className="flex items-center gap-2 text-xs font-semibold text-white/80 group-hover:text-white transition-colors">
            <span className="w-6 h-[2px] bg-white/70"></span> 
            Hover to explore details 
            <ArrowRight className="w-3.5 h-3.5 text-white transform group-hover:translate-x-1 transition-transform" />
          </div>
        </div>
      </div>

      {/* Card 2: On-Site Support */}
      <div 
        onMouseEnter={() => setHoveredCard("onsite")}
        onMouseLeave={() => setHoveredCard(null)}
        className="w-full relative h-[260px] sm:h-[290px] lg:h-[320px] bg-white overflow-hidden group cursor-pointer"
      >
        {/* Sliding Image: Stays on Right by default; Moves to Left when either card is hovered */}
        <div 
          className={`absolute top-0 right-0 w-full md:w-1/2 h-full z-20 transition-transform duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] ${
            isOnsiteImageLeft ? "md:-translate-x-full shadow-[15px_0_35px_rgba(0,0,0,0.15)]" : "md:translate-x-0 shadow-[-15px_0_35px_rgba(0,0,0,0.15)]"
          }`}
        >
          <Image 
            src="/images/onsite-support-model.png" 
            alt="On-Site Support" 
            fill 
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
            priority
          />
        </div>

        {/* Left Side Content: Always ORANGE background with white title */}
        <div 
          className={`absolute top-0 left-0 w-full md:w-1/2 h-full z-10 flex flex-col justify-center px-6 md:px-12 lg:px-16 bg-gradient-to-r from-[#FF7A00] via-[#FF6D00] to-[#E65100] text-white transition-all duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] ${
            isOnsiteImageLeft ? "-translate-x-full opacity-0 pointer-events-none" : "translate-x-0 opacity-100"
          }`}
        >
          <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-white/80 mb-2">
            <Target className="w-3.5 h-3.5 text-white" /> 02 / Direct Physical Infrastructure
          </div>
          <h3 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight mb-2.5 drop-shadow-sm">
            On-Site Support
          </h3>
          <div className="flex items-center gap-2 text-xs font-semibold text-white/80 group-hover:text-white transition-colors">
            <ArrowRight className="w-3.5 h-3.5 text-white rotate-180 transform group-hover:-translate-x-1 transition-transform" />
            Hover to explore details 
            <span className="w-6 h-[2px] bg-white/70"></span>
          </div>
        </div>

        {/* Right Side Content: STRICTLY WHITE background for description when Onsite is hovered; Orange for title when Remote is hovered */}
        <div 
          className={`absolute top-0 right-0 w-full md:w-1/2 h-full z-10 flex flex-col justify-center px-6 md:px-12 lg:px-16 ${
            hoveredCard === "onsite" 
              ? "bg-white text-gray-900" 
              : "bg-gradient-to-r from-[#FF7A00] via-[#FF6D00] to-[#E65100] text-white"
          }`}
        >
          {hoveredCard === "onsite" ? (
            /* Active Reveal on Hover: Detailed Description strictly on WHITE background */
            <div className="transition-all duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] translate-x-0 opacity-100">
              <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-[#E86C14] mb-2">
                <Target className="w-3.5 h-3.5 text-[#E86C14]" /> Hands-On Technical Assistance
              </div>
              <h4 className="text-xl sm:text-2xl font-bold text-[#0B1120] tracking-tight mb-2.5">
                On-Site Support
              </h4>
              <p className="text-xs sm:text-sm lg:text-base text-gray-700 font-medium leading-relaxed max-w-lg text-justify">
                When an issue requires hands-on attention, physical hardware access, equipment installation, infrastructure work, or on-location troubleshooting, our technicians can provide support at your site.
              </p>
            </div>
          ) : (
            /* When Remote is hovered, Onsite image moves left and this title appears smoothly on ORANGE background */
            <div 
              className={`transition-all duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] ${
                isOnsiteImageLeft 
                  ? "translate-x-0 opacity-100" 
                  : "translate-x-12 opacity-0 pointer-events-none"
              }`}
            >
              <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-white/80 mb-2">
                <Target className="w-3.5 h-3.5 text-white" /> 02 / Direct Physical Infrastructure
              </div>
              <h3 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight mb-2.5 drop-shadow-sm">
                On-Site Support
              </h3>
              <div className="flex items-center gap-2 text-xs font-semibold text-white/80">
                <span className="w-6 h-[2px] bg-white/70"></span>
                <span>Hands-on Engineering</span>
                <ArrowRight className="w-3.5 h-3.5 text-white" />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
