"use client";

import { useState } from "react";
import Image from "next/image";
import { HeadphonesIcon, Target, ArrowRight } from "lucide-react";

export function SupportModelCards() {
  const [hoveredCard, setHoveredCard] = useState<"remote" | "onsite" | null>(null);

  const isRemoteImageRight = hoveredCard === "remote" || hoveredCard === "onsite";
  const isOnsiteImageLeft = hoveredCard === "onsite" || hoveredCard === "remote";

  const toggleCard = (card: "remote" | "onsite") => {
    setHoveredCard((prev) => (prev === card ? null : card));
  };

  return (
    <div className="w-full flex flex-col gap-0 border-y border-slate-200 select-none">
      {/* Card 1: Remote Support */}
      <div
        role="button"
        tabIndex={0}
        aria-expanded={hoveredCard === "remote"}
        onPointerEnter={(e) => {
          if (e.pointerType === "mouse") setHoveredCard("remote");
        }}
        onPointerLeave={(e) => {
          if (e.pointerType === "mouse") setHoveredCard(null);
        }}
        onClick={() => toggleCard("remote")}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            toggleCard("remote");
          }
        }}
        className="w-full relative h-auto min-h-[260px] md:h-[320px] bg-white border-b border-slate-200 overflow-hidden group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0768C7] flex flex-col md:block"
      >
        {/* Image (stacked on mobile, sliding on md+) */}
        <div
          className={`relative w-full h-48 sm:h-56 shrink-0 md:absolute md:top-0 md:left-0 md:w-1/2 md:h-full z-20 transition-transform duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] border-slate-200 ${
            isRemoteImageRight
              ? "md:translate-x-full md:border-l shadow-md"
              : "md:translate-x-0 md:border-r shadow-md"
          }`}
        >
          <Image
            src="/images/remote-support-model.webp"
            alt="Remote Support"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
            priority
          />
        </div>

        {/* Mobile Stacked Content (< md) */}
        <div
          className={`md:hidden w-full p-5 sm:p-6 flex flex-col justify-center transition-colors duration-300 ${
            hoveredCard === "remote"
              ? "bg-white text-[#0D2547]"
              : "bg-[#0D2547] text-white"
          }`}
        >
          {hoveredCard === "remote" ? (
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#0768C7] mb-2">
                <HeadphonesIcon className="w-4 h-4 text-[#0768C7]" />
                <span>Fast Remote Resolution</span>
              </div>
              <h3 className="text-xl font-bold text-[#0D2547] tracking-tight mb-2">
                Remote Support
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed mb-3">
                Get technical assistance quickly for software issues, system troubleshooting, configuration problems, connectivity issues, and other problems that can be handled remotely.
              </p>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0768C7]">
                Tap to show summary
              </span>
            </div>
          ) : (
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#3B95F2] mb-2">
                <HeadphonesIcon className="w-4 h-4" />
                <span>Remote Engineering</span>
              </div>
              <h3 className="text-xl font-extrabold text-white tracking-tight mb-2">
                Remote Support
              </h3>
              <p className="text-sm text-slate-300 mb-3 leading-relaxed">
                Rapid assistance for software errors, access controls, and system troubleshooting without waiting for a site visit.
              </p>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-white/90">
                Tap for details
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </div>
          )}
        </div>

        {/* Desktop Left Side Content */}
        <div
          className={`hidden md:flex absolute top-0 left-0 w-1/2 h-full z-10 flex-col justify-center px-12 lg:px-16 ${
            hoveredCard === "remote"
              ? "bg-white text-[#0D2547]"
              : "bg-[#0D2547] text-white"
          }`}
        >
          {hoveredCard === "remote" ? (
            <div className="transition-all duration-500 ease-[cubic-bezier(0.25,1,0.5,1)] translate-x-0 opacity-100">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#0768C7] mb-2">
                <HeadphonesIcon className="w-4 h-4 text-[#0768C7]" />
                <span>Fast Remote Resolution</span>
              </div>
              <h3 className="text-2xl font-bold text-[#0D2547] tracking-tight mb-2.5">
                Remote Support
              </h3>
              <p className="text-sm lg:text-base text-slate-600 leading-relaxed max-w-lg">
                Get technical assistance quickly for software issues, system troubleshooting, configuration problems, connectivity issues, and other problems that can be handled remotely.
              </p>
            </div>
          ) : (
            <div
              className={`transition-all duration-500 ease-[cubic-bezier(0.25,1,0.5,1)] ${
                isRemoteImageRight
                  ? "translate-x-0 opacity-100"
                  : "-translate-x-8 opacity-0 pointer-events-none"
              }`}
            >
              <h3 className="text-3xl font-extrabold text-white tracking-tight mb-2">
                Remote Support
              </h3>
              <p className="text-sm text-slate-300 max-w-md">
                Software diagnostics, configuration fixes, and connectivity troubleshooting worldwide.
              </p>
            </div>
          )}
        </div>

        {/* Desktop Right Side Content */}
        <div
          className={`hidden md:flex absolute top-0 right-0 w-1/2 h-full z-10 flex-col justify-center px-12 lg:px-16 bg-[#0D2547] text-white transition-all duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] ${
            isRemoteImageRight
              ? "translate-x-full opacity-0 pointer-events-none"
              : "translate-x-0 opacity-100"
          }`}
        >
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#3B95F2] mb-2">
            <HeadphonesIcon className="w-4 h-4" />
            <span>Remote Engineering</span>
          </div>
          <h3 className="text-3xl font-extrabold text-white tracking-tight mb-2.5">
            Remote Support
          </h3>
          <p className="text-sm text-slate-300 max-w-md mb-4 leading-relaxed">
            Rapid assistance for software errors, access controls, and system troubleshooting without waiting for a site visit.
          </p>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-white/90">
            View details
            <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
          </span>
        </div>
      </div>

      {/* Card 2: On-Site Support */}
      <div
        role="button"
        tabIndex={0}
        aria-expanded={hoveredCard === "onsite"}
        onPointerEnter={(e) => {
          if (e.pointerType === "mouse") setHoveredCard("onsite");
        }}
        onPointerLeave={(e) => {
          if (e.pointerType === "mouse") setHoveredCard(null);
        }}
        onClick={() => toggleCard("onsite")}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            toggleCard("onsite");
          }
        }}
        className="w-full relative h-auto min-h-[260px] md:h-[320px] bg-white overflow-hidden group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0768C7] flex flex-col md:block"
      >
        {/* Image (stacked on mobile, sliding on md+) */}
        <div
          className={`relative w-full h-48 sm:h-56 shrink-0 md:absolute md:top-0 md:right-0 md:w-1/2 md:h-full z-20 transition-transform duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] border-slate-200 ${
            isOnsiteImageLeft
              ? "md:-translate-x-full md:border-r shadow-md"
              : "md:translate-x-0 md:border-l shadow-md"
          }`}
        >
          <Image
            src="/images/onsite-support-model.webp"
            alt="On-Site Support"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
            priority
          />
        </div>

        {/* Mobile Stacked Content (< md) */}
        <div
          className={`md:hidden w-full p-5 sm:p-6 flex flex-col justify-center transition-colors duration-300 ${
            hoveredCard === "onsite"
              ? "bg-white text-[#0D2547]"
              : "bg-[#0D2547] text-white"
          }`}
        >
          {hoveredCard === "onsite" ? (
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#0768C7] mb-2">
                <Target className="w-4 h-4 text-[#0768C7]" />
                <span>Hands-On Technical Assistance</span>
              </div>
              <h3 className="text-xl font-bold text-[#0D2547] tracking-tight mb-2">
                On-Site Support
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed mb-3">
                When an issue requires hands-on attention, physical hardware access, equipment installation, infrastructure work, or on-location troubleshooting, our technicians provide support at your site.
              </p>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0768C7]">
                Tap to show summary
              </span>
            </div>
          ) : (
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#3B95F2] mb-2">
                <Target className="w-4 h-4" />
                <span>Field Engineering</span>
              </div>
              <h3 className="text-xl font-extrabold text-white tracking-tight mb-2">
                On-Site Support
              </h3>
              <p className="text-sm text-slate-300 mb-3 leading-relaxed">
                Hands-on installation, structured cabling, hardware repair, and physical infrastructure support at your location.
              </p>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-white/90">
                Tap for details
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </div>
          )}
        </div>

        {/* Desktop Left Side Content */}
        <div
          className={`hidden md:flex absolute top-0 left-0 w-1/2 h-full z-10 flex-col justify-center px-12 lg:px-16 bg-[#0D2547] text-white transition-all duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] ${
            isOnsiteImageLeft
              ? "-translate-x-full opacity-0 pointer-events-none"
              : "translate-x-0 opacity-100"
          }`}
        >
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#3B95F2] mb-2">
            <Target className="w-4 h-4" />
            <span>Field Engineering</span>
          </div>
          <h3 className="text-3xl font-extrabold text-white tracking-tight mb-2.5">
            On-Site Support
          </h3>
          <p className="text-sm text-slate-300 max-w-md mb-4 leading-relaxed">
            Hands-on installation, structured cabling, hardware repair, and physical infrastructure support at your location.
          </p>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-white/90">
            View details
            <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
          </span>
        </div>

        {/* Desktop Right Side Content */}
        <div
          className={`hidden md:flex absolute top-0 right-0 w-1/2 h-full z-10 flex-col justify-center px-12 lg:px-16 ${
            hoveredCard === "onsite"
              ? "bg-white text-[#0D2547]"
              : "bg-[#0D2547] text-white"
          }`}
        >
          {hoveredCard === "onsite" ? (
            <div className="transition-all duration-500 ease-[cubic-bezier(0.25,1,0.5,1)] translate-x-0 opacity-100">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#0768C7] mb-2">
                <Target className="w-4 h-4 text-[#0768C7]" />
                <span>Hands-On Technical Assistance</span>
              </div>
              <h3 className="text-2xl font-bold text-[#0D2547] tracking-tight mb-2.5">
                On-Site Support
              </h3>
              <p className="text-sm lg:text-base text-slate-600 leading-relaxed max-w-lg">
                When an issue requires hands-on attention, physical hardware access, equipment installation, infrastructure work, or on-location troubleshooting, our technicians provide support at your site.
              </p>
            </div>
          ) : (
            <div
              className={`transition-all duration-500 ease-[cubic-bezier(0.25,1,0.5,1)] ${
                isOnsiteImageLeft
                  ? "translate-x-0 opacity-100"
                  : "translate-x-8 opacity-0 pointer-events-none"
              }`}
            >
              <h3 className="text-3xl font-extrabold text-white tracking-tight mb-2">
                On-Site Support
              </h3>
              <p className="text-sm text-slate-300 max-w-md">
                Physical hardware commissioning, rack troubleshooting, and on-location engineering.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
