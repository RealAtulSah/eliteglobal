"use client";

import { useState } from "react";
import Image from "next/image";
import { HeadphonesIcon, Target, ArrowRight } from "lucide-react";

export function SupportModelCards() {
  const [activeCard, setActiveCard] = useState<"remote" | "onsite" | null>(null);

  const isRemoteImageRight = activeCard === "remote" || activeCard === "onsite";
  const isOnsiteImageLeft = activeCard === "onsite" || activeCard === "remote";

  return (
    <div className="w-full flex flex-col gap-0 border-y border-slate-200 select-none">
      {/* Card 1: Remote Support */}
      <div
        role="button"
        tabIndex={0}
        onMouseEnter={() => setActiveCard("remote")}
        onMouseLeave={() => setActiveCard(null)}
        onFocus={() => setActiveCard("remote")}
        onBlur={() => setActiveCard(null)}
        onClick={() => setActiveCard((prev) => (prev === "remote" ? null : "remote"))}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            setActiveCard((prev) => (prev === "remote" ? null : "remote"));
          }
        }}
        className="w-full relative h-[260px] sm:h-[290px] lg:h-[320px] bg-white border-b border-slate-200 overflow-hidden group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0768C7]"
      >
        {/* Sliding Image */}
        <div
          className={`absolute top-0 left-0 w-full md:w-1/2 h-full z-20 transition-transform duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] ${
            isRemoteImageRight
              ? "md:translate-x-full shadow-[-15px_0_35px_rgba(13,37,71,0.16)]"
              : "md:translate-x-0 shadow-[15px_0_35px_rgba(13,37,71,0.16)]"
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

        {/* Left Side Content */}
        <div
          className={`absolute top-0 left-0 w-full md:w-1/2 h-full z-10 flex flex-col justify-center px-6 md:px-12 lg:px-16 ${
            activeCard === "remote"
              ? "bg-white text-[#0D2547]"
              : "bg-gradient-to-r from-[#0D2547] via-[#0B396E] to-[#0768C7] text-white"
          }`}
        >
          {activeCard === "remote" ? (
            <div className="transition-all duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] translate-x-0 opacity-100">
              <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-[#0768C7] mb-2">
                <HeadphonesIcon className="w-3.5 h-3.5 text-[#0768C7]" /> Fast &amp; Reliable Resolution
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-[#0D2547] tracking-tight mb-2.5">
                Remote Support
              </h3>
              <p className="text-xs sm:text-sm lg:text-base text-slate-600 font-medium leading-relaxed max-w-lg">
                Get technical assistance quickly for software issues, system troubleshooting, configuration problems, connectivity issues, and other problems that can be handled remotely.
              </p>
            </div>
          ) : (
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
              <h3 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight mb-2.5">
                Remote Support
              </h3>
              <div className="flex items-center gap-2 text-xs font-semibold text-white/85">
                <ArrowRight className="w-3.5 h-3.5 text-white rotate-180" />
                <span>Available Worldwide</span>
                <span className="w-6 h-[2px] bg-white/70" />
              </div>
            </div>
          )}
        </div>

        {/* Right Side Content */}
        <div
          className={`absolute top-0 right-0 w-full md:w-1/2 h-full z-10 flex flex-col justify-center px-6 md:px-12 lg:px-16 bg-gradient-to-r from-[#0D2547] via-[#0B396E] to-[#0768C7] text-white transition-all duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] ${
            isRemoteImageRight
              ? "translate-x-full opacity-0 pointer-events-none"
              : "translate-x-0 opacity-100"
          }`}
        >
          <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-white/80 mb-2">
            <HeadphonesIcon className="w-3.5 h-3.5 text-white" /> 01 / Instant Digital Assistance
          </div>
          <h3 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight mb-2.5">
            Remote Support
          </h3>
          <div className="flex items-center gap-2 text-xs font-semibold text-white/85 group-hover:text-white transition-colors">
            <span className="w-6 h-[2px] bg-white/70" />
            Hover or select to explore details
            <ArrowRight className="w-3.5 h-3.5 text-white transform group-hover:translate-x-1 transition-transform" />
          </div>
        </div>
      </div>

      {/* Card 2: On-Site Support */}
      <div
        role="button"
        tabIndex={0}
        onMouseEnter={() => setActiveCard("onsite")}
        onMouseLeave={() => setActiveCard(null)}
        onFocus={() => setActiveCard("onsite")}
        onBlur={() => setActiveCard(null)}
        onClick={() => setActiveCard((prev) => (prev === "onsite" ? null : "onsite"))}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            setActiveCard((prev) => (prev === "onsite" ? null : "onsite"));
          }
        }}
        className="w-full relative h-[260px] sm:h-[290px] lg:h-[320px] bg-white overflow-hidden group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0768C7]"
      >
        {/* Sliding Image */}
        <div
          className={`absolute top-0 right-0 w-full md:w-1/2 h-full z-20 transition-transform duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] ${
            isOnsiteImageLeft
              ? "md:-translate-x-full shadow-[15px_0_35px_rgba(13,37,71,0.16)]"
              : "md:translate-x-0 shadow-[-15px_0_35px_rgba(13,37,71,0.16)]"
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

        {/* Left Side Content */}
        <div
          className={`absolute top-0 left-0 w-full md:w-1/2 h-full z-10 flex flex-col justify-center px-6 md:px-12 lg:px-16 bg-gradient-to-r from-[#0D2547] via-[#0B396E] to-[#0768C7] text-white transition-all duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] ${
            isOnsiteImageLeft
              ? "-translate-x-full opacity-0 pointer-events-none"
              : "translate-x-0 opacity-100"
          }`}
        >
          <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-white/80 mb-2">
            <Target className="w-3.5 h-3.5 text-white" /> 02 / Direct Physical Infrastructure
          </div>
          <h3 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight mb-2.5">
            On-Site Support
          </h3>
          <div className="flex items-center gap-2 text-xs font-semibold text-white/85 group-hover:text-white transition-colors">
            <ArrowRight className="w-3.5 h-3.5 text-white rotate-180 transform group-hover:-translate-x-1 transition-transform" />
            Hover or select to explore details
            <span className="w-6 h-[2px] bg-white/70" />
          </div>
        </div>

        {/* Right Side Content */}
        <div
          className={`absolute top-0 right-0 w-full md:w-1/2 h-full z-10 flex flex-col justify-center px-6 md:px-12 lg:px-16 ${
            activeCard === "onsite"
              ? "bg-white text-[#0D2547]"
              : "bg-gradient-to-r from-[#0D2547] via-[#0B396E] to-[#0768C7] text-white"
          }`}
        >
          {activeCard === "onsite" ? (
            <div className="transition-all duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] translate-x-0 opacity-100">
              <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-[#0768C7] mb-2">
                <Target className="w-3.5 h-3.5 text-[#0768C7]" /> Hands-On Technical Assistance
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-[#0D2547] tracking-tight mb-2.5">
                On-Site Support
              </h3>
              <p className="text-xs sm:text-sm lg:text-base text-slate-600 font-medium leading-relaxed max-w-lg">
                When an issue requires hands-on attention, physical hardware access, equipment installation, infrastructure work, or on-location troubleshooting, our technicians provide support at your site.
              </p>
            </div>
          ) : (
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
              <h3 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight mb-2.5">
                On-Site Support
              </h3>
              <div className="flex items-center gap-2 text-xs font-semibold text-white/85">
                <span className="w-6 h-[2px] bg-white/70" />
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
