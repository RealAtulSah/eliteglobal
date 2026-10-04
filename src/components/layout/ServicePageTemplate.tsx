"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { 
  CheckCircle2, 
  ArrowRight, 
  ShieldCheck, 
  Zap, 
  Settings, 
  MonitorSmartphone, 
  Server, 
  Cloud,
  Network,
  Lock,
  HeadphonesIcon,
  HelpCircle,
  Search,
  Activity,
  Wrench,
  Shield
} from "lucide-react";
import type { ServiceData, ServiceFeature } from "@/data/services";

const IconMap: Record<string, React.ElementType> = {
  Search, Activity, Tool: Wrench, Zap, Shield
};
import { Button } from "@/components/ui/Button";

// Helper to assign icons to feature cards based on index
const getFeatureIcon = (index: number) => {
  return (
    <div 
      className="w-16 h-16 mb-6 group-hover:scale-110 transition-transform duration-300"
      style={{
        backgroundImage: `url('/images/custom-icons.png')`,
        backgroundSize: '400% auto',
        backgroundPosition: `${(index % 4) * 33.333333}% center`,
        backgroundRepeat: 'no-repeat'
      }}
    />
  );
};

export function ServicePageTemplate({ data }: { data: ServiceData }) {
  const [activeStep, setActiveStep] = React.useState(0);
  const [activeFeature2Tab, setActiveFeature2Tab] = React.useState(0);

  // If no specific video is available yet, we use the generic hardware one or a placeholder.
  // We can default to hardware-hero for now since it looks techy, or just use a dark gradient
  const videoSrc = data.heroVideo || (data.slug === "hardware-support" ? "/videos/hardware-hero.mp4" : "");
  return (
    <>
      
      {/* ── HERO SECTION ── */}
      <section className="relative pt-20 pb-12 md:pt-48 md:pb-40 min-h-0 md:min-h-screen flex flex-col items-center justify-start md:justify-center overflow-hidden bg-white text-gray-900">
        {videoSrc ? (
          <>
            {/* Desktop Video only - removed mobile fallback image to eliminate black space */}
            <video autoPlay loop muted playsInline preload="auto" className="hidden md:block absolute inset-0 w-full h-full object-cover z-0">
              <source src={videoSrc} type="video/mp4" />
            </video>
          </>
        ) : (
          <div className="hidden md:block absolute inset-0 bg-gray-50 z-0" />
        )}
        
        {/* Smooth full-width bottom gradient, made taller and more solid to hide video artifacts */}
        <div className="hidden md:block absolute bottom-0 left-0 w-full h-[60%] bg-gradient-to-t from-white via-white/80 to-transparent z-0 pointer-events-none" />

        <div className="container relative z-10 mx-auto px-6 md:px-12 lg:px-24">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl text-center lg:text-left"
          >
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.1] text-gray-900 mb-6 md:mb-8">
              {data.heroHeading.start}
              <span className="bg-gradient-to-r from-orange-500 to-orange-700 bg-clip-text text-transparent">
                {data.heroHeading.highlight}
              </span>
              {data.heroHeading.end && data.heroHeading.end.split('\n').map((line, i, arr) => (
                <React.Fragment key={i}>
                  {line}
                  {i < arr.length - 1 && <br />}
                </React.Fragment>
              ))}
              {data.heroHeading.highlight2 && (
                <span className="bg-gradient-to-r from-orange-500 to-orange-700 bg-clip-text text-transparent">
                  {data.heroHeading.highlight2}
                </span>
              )}
            </h1>
            <p className="text-lg md:text-xl text-black max-w-2xl leading-relaxed mx-auto lg:mx-0 mb-10 font-medium text-justify">
              {data.heroDescription}
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <Button size="lg" className="rounded-full font-semibold px-8" asChild>
                <Link href="/contact">Talk to an IT Expert</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── OVERVIEW / PROBLEM SECTION (Digital SWARAJ Theme) ── */}
      <section className="relative overflow-hidden bg-white pt-24 mt-0 z-20">
        {/* Top White Section for the Image */}
        <div className="container relative z-10 mx-auto px-4 flex justify-center mb-[-80px] md:mb-[-120px]">
          <div className="w-full max-w-4xl">
            <div className="relative w-full h-[300px] md:h-[500px]">
              <Image 
                src={data.overviewImage || "/images/chatgpt_service_overview.png"} 
                alt={`${data.heroHeading.highlight} Overview`}
                fill 
                className="object-contain object-bottom" 
              />
            </div>
          </div>
        </div>

        {/* Bottom Orange Section */}
        <div className="bg-[#E86C14] relative z-0 pt-28 md:pt-36 pb-20 px-6 text-center">
          <div className="max-w-4xl mx-auto flex flex-col items-center">
            <h3 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.1] text-white">
              {data.overviewHeading ? (
                data.overviewHeading.split('*').map((part, i) => (
                  i % 2 === 1 ? (
                    <span key={i} className="text-white">{part}</span>
                  ) : (
                    <React.Fragment key={i}>{part}</React.Fragment>
                  )
                ))
              ) : (
                <>
                  Technology problems shouldn't <br className="hidden md:block" />
                  <span className="text-white">become business problems.</span>
                </>
              )}
            </h3>
            
            <div className="bg-white text-[#1E3A8A] font-semibold px-6 py-3 rounded-full text-sm md:text-base mt-6 mb-10 shadow-md">
              {data.overviewSubtitle || "Reliable support for your most critical business systems."}
            </div>

            <div className="space-y-6 text-white/95 text-lg md:text-xl leading-relaxed mb-10 max-w-4xl mx-auto text-justify">
              {data.overviewText.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── WHAT WE PROVIDE SECTION ── */}
      <section className="py-24 bg-white text-gray-900 relative z-20">
        <style>{`
          @property --gradient-angle {
            syntax: "<angle>";
            initial-value: 0deg;
            inherits: false;
          }
          @keyframes border-spin {
            from { --gradient-angle: 0deg; }
            to { --gradient-angle: 360deg; }
          }
          .animate-border-spin {
            animation: border-spin 3s linear infinite;
          }
        `}</style>
        
        <div className="container mx-auto px-6 md:px-12 lg:px-24">
          <div className="text-center max-w-4xl mx-auto mb-16">
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.1] text-gray-900">
              {data.whatWeProvideHeading ? (
                data.whatWeProvideHeading.split('*').map((part, i) => (
                  i % 2 === 1 ? (
                    <span key={i} className="bg-gradient-to-r from-amber-300 to-orange-500 bg-clip-text text-transparent">{part}</span>
                  ) : (
                    <React.Fragment key={i}>{part}</React.Fragment>
                  )
                ))
              ) : (
                "What We Provide"
              )}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {data.whatWeProvide.map((feature, idx) => (
              <motion.div 
                key={idx}
                whileHover={{ y: -5 }}
                className="group relative isolate overflow-hidden rounded-2xl p-[1px] shadow-sm hover:shadow-[0_0_20px_-5px_rgba(249,115,22,0.3)] transition-all duration-300"
              >
                {/* Rotating Gradient Border */}
                <div 
                  className="absolute inset-0 -z-20 animate-border-spin" 
                  style={{ 
                    '--gradient-angle': '0deg',
                    background: 'conic-gradient(from var(--gradient-angle), transparent 0%, transparent 10%, #ffedd5 25%, #fb923c 45%, #ea580c 50%, transparent 55%, transparent 100%)'
                  } as React.CSSProperties} 
                />
                
                {/* Inner Background to mask the center */}
                <div className="absolute inset-[1px] -z-10 rounded-[15px] bg-gray-50" />
                
                {/* Content */}
                <div className="p-8 h-full bg-transparent">
                  {getFeatureIcon(idx)}
                  <h3 className="text-xl font-bold text-gray-900 mb-6">{feature.title}</h3>
                  <ul className="space-y-3">
                    {feature.items.map((item, i) => (
                      <li key={i} className="flex items-start gap-3 text-sm text-gray-600">
                        <CheckCircle2 className="w-4 h-4 text-orange-500 mt-1 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURE LIST SECTION ── */}
      {data.featureListSection && (
        <section className="py-24 bg-white text-gray-900 border-t border-gray-100 relative z-20">
          <div className="container mx-auto px-6 md:px-12 lg:px-24">
            <div className="text-center mb-16">
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.1] text-gray-900">
                {data.featureListSection.title.split('*').map((part, i) => (
                  i % 2 === 1 ? (
                    <span key={i} className="bg-gradient-to-r from-[#FFB000] to-[#F97316] bg-clip-text text-transparent inline-block">{part}</span>
                  ) : (
                    <React.Fragment key={i}>{part}</React.Fragment>
                  )
                ))}
              </h2>
              {data.featureListSection.subtitle && (
                <div className="text-lg md:text-xl text-gray-700 font-medium leading-relaxed space-y-4 text-justify mt-6 md:mt-8">
                  {data.featureListSection.subtitle.split('\n\n').map((para, i) => (
                    <p key={i} className={i === 0 ? "mb-6 text-center text-black" : ""}>{para}</p>
                  ))}
                </div>
              )}
            </div>
            
            <div className="flex flex-col">
              <div className="w-full h-px bg-gray-200" /> {/* Top border for first item */}
              {data.featureListSection.features.map((feature, idx) => (
                <div key={idx} className="flex flex-col md:flex-row items-start md:items-center py-10 border-b border-gray-200 gap-8 md:gap-12">
                  {/* Big Number */}
                  <div className="shrink-0 w-24 flex justify-center">
                    <span 
                      className="text-5xl md:text-[4.5rem] font-light italic select-none"
                      style={{ WebkitTextStroke: "1px #1e293b", color: "transparent" }}
                    >
                      {feature.number}
                    </span>
                  </div>
                  
                  {/* Content */}
                  <div className="flex-1">
                    <h3 className="text-lg md:text-xl font-bold text-[#1e293b] mb-2">{feature.title}</h3>
                    <div className="text-sm text-gray-600 font-medium leading-relaxed space-y-2 text-justify">
                      {feature.description.split('\n\n').map((para, i) => (
                        <p key={i}>{para}</p>
                      ))}
                    </div>
                  </div>
                  
                  {/* Icon */}
                  <div className="shrink-0 hidden md:flex items-center justify-center w-10 h-10 rounded-xl bg-gray-50 border border-gray-200 shadow-sm">
                    <ShieldCheck className="w-5 h-5 text-[#1e293b]" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── FEATURE LIST SECTION 2 ── */}
      {data.featureListSection2 && (
        <section className="py-24 bg-white text-gray-900 border-t border-gray-100 relative z-20">
          <div className="container mx-auto px-6 md:px-12 lg:px-24">
            <div className="text-center mb-16">
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.1] text-gray-900">
                {data.featureListSection2.title.split('*').map((part, i) => (
                  i % 2 === 1 ? (
                    <span key={i} className="bg-gradient-to-r from-[#FFB000] to-[#F97316] bg-clip-text text-transparent inline-block">{part}</span>
                  ) : (
                    <React.Fragment key={i}>{part}</React.Fragment>
                  )
                ))}
              </h2>
              {data.featureListSection2.subtitle && (
                <div className="text-lg md:text-xl text-gray-700 font-medium leading-relaxed space-y-4 text-justify mt-6 md:mt-8">
                  {data.featureListSection2.subtitle.split('\n\n').map((para, i) => (
                    <p key={i} className={i === 0 ? "mb-6 text-center text-black" : ""}>{para}</p>
                  ))}
                </div>
              )}
            </div>
            
            <div className="flex flex-col lg:flex-row gap-8 lg:gap-16 items-start relative w-full">
              {/* Left Side: Services List (Sticky Pill Style) */}
              <div className="w-full lg:w-[30%] flex flex-col space-y-2 sticky top-24 z-30 bg-white/95 backdrop-blur-sm py-4 lg:py-0 lg:bg-transparent lg:backdrop-blur-none">
                {data.featureListSection2.features.map((feature, idx) => {
                  const isActive = idx === activeFeature2Tab;
                  return (
                    <button 
                      key={idx} 
                      onClick={() => {
                        const el = document.getElementById(`feature2-step-${idx}`);
                        if (el) {
                          const yOffset = -120;
                          const y = el.getBoundingClientRect().top + window.scrollY + yOffset;
                          window.scrollTo({ top: y, behavior: 'smooth' });
                        }
                      }}
                      className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left transition-all duration-300 border ${isActive ? "bg-[#E86C14] border-[#E86C14] text-white shadow-md shadow-orange-500/20 transform lg:scale-[1.02]" : "bg-white border-gray-100 text-gray-700 hover:bg-gray-50 hover:border-gray-200 shadow-sm opacity-60 hover:opacity-100"}`}
                    >
                      <div className={`px-2 py-1 rounded-lg text-sm font-black italic tracking-wide flex items-center justify-center ${isActive ? "bg-white/20 text-white" : "bg-[#E86C14]/10 text-[#E86C14]"}`}>
                        {feature.number}
                      </div>
                      <span className="font-semibold text-base">{feature.title}</span>
                    </button>
                  );
                })}
              </div>

              {/* Right Side: Scrollable Cards */}
              <div className="w-full lg:w-[70%] flex flex-col pt-12 lg:pt-0 gap-16 lg:gap-32 pb-24">
                {data.featureListSection2.features.map((feature, idx) => (
                  <motion.div 
                    key={idx}
                    id={`feature2-step-${idx}`}
                    onViewportEnter={() => setActiveFeature2Tab(idx)}
                    viewport={{ margin: "-40% 0px -40% 0px", amount: "some" }}
                    className="flex flex-col"
                  >
                    <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6 leading-snug">
                      {feature.title}
                    </h3>
                    <div className="text-lg text-gray-700 leading-relaxed font-normal space-y-6">
                      {feature.description.split('\n\n').map((para, i) => (
                        <p key={i}>{para}</p>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}


      {/* ── DETAILED BENEFITS SECTION (Conditional) ── */}
      {data.detailedBenefits && (
        <section className="py-24 bg-gray-50 text-gray-900 border-t border-gray-100 relative z-20">
          <div className="container mx-auto px-6 md:px-12 lg:px-24">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.1] text-gray-900">
                {data.detailedBenefits.title}
              </h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {data.detailedBenefits.items.map((item, idx) => (
                <div key={idx} className="bg-[#F8F6F1] p-8 rounded-2xl shadow-sm border border-[#EBE6DD] hover:shadow-md transition-shadow h-full">
                  <h3 className="text-2xl font-medium text-[#1e293b] mb-4">{item.title}</h3>
                  <div className="w-[85%] h-[2px] bg-[#1e293b]/30 mb-5 rounded-full" />
                  <p className="text-[#1e293b] font-bold leading-relaxed">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── BLANK SECTION (with optional content) ── */}
      {data.midSectionContent && (
      <section className="min-h-screen w-full flex items-center justify-center relative px-6 bg-transparent z-0 text-gray-900">
        
        {/* Top white blur that blends with the previous white section and scrolls naturally */}
        <div className="absolute top-0 left-0 w-full h-64 bg-gradient-to-b from-white via-white/80 to-transparent z-10 pointer-events-none" />

        {/* Pure CSS Sticky Background with Scroll Animation */}
        <div className="absolute top-[-100vh] bottom-[-100vh] left-0 w-full -z-10">
          <div className="sticky top-0 w-full h-screen overflow-hidden bg-transparent">
            <div className="relative w-full h-full overflow-hidden">
              <Image
                src="/images/midsection-bg.png"
                alt="Section Background"
                fill
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

          <div className="container relative z-20 mx-auto w-full max-w-[95vw] text-center py-24">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.1] text-gray-900">
                {data.midSectionContent.title.split('\n').map((line, lineIdx, linesArray) => (
                  <React.Fragment key={lineIdx}>
                    {line.split('*').map((part, i) => (
                      i % 2 === 1 ? (
                        <span key={i} className="bg-gradient-to-r from-amber-500 to-orange-600 bg-clip-text text-transparent">{part}</span>
                      ) : (
                        <React.Fragment key={i}>{part}</React.Fragment>
                      )
                    ))}
                    {lineIdx < linesArray.length - 1 && <br />}
                  </React.Fragment>
                ))}
              </h2>
              <p className="text-xl md:text-2xl font-semibold text-orange-600 mb-8 leading-relaxed">
                {data.midSectionContent.subtitle}
              </p>
              <p className="text-lg md:text-xl text-gray-700 leading-relaxed mb-10 max-w-3xl mx-auto">
                {data.midSectionContent.description}
              </p>
              <div className="inline-block px-8 py-4 bg-white/80 border border-gray-200 rounded-2xl backdrop-blur-md shadow-[0_8px_32px_rgba(0,0,0,0.1)]">
                <p className="text-lg font-medium text-gray-900">
                  {data.midSectionContent.footer}
                </p>
              </div>
            </motion.div>
          </div>
      </section>
      )}

      {/* ── BENEFITS SECTION ── */}
      <section className="relative w-full z-0 bg-transparent text-white">
        <div className="absolute top-[-100vh] bottom-[-100vh] left-0 w-full -z-10">
          <div className={`sticky top-0 w-full h-screen overflow-hidden ${!data.benefitsVideo ? 'bg-gradient-to-b from-[#050914] to-[#0a101a]' : 'bg-black'}`}>
            <div className="relative w-full h-full overflow-hidden">
              {data.benefitsVideo && (
                <video
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="auto"
                  className="w-full h-full object-cover opacity-60 pointer-events-none"
                >
                  <source src={data.benefitsVideo} type="video/mp4" />
                </video>
              )}
            </div>
          </div>
        </div>

        <div className="container relative z-20 mx-auto px-6 md:px-12 lg:px-24 py-24 pb-32">
          <div className="text-center max-w-4xl mx-auto mb-16">
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.1] text-white">
              {data.benefitsHeading ? (
                data.benefitsHeading.split('*').map((part, i) => (
                  i % 2 === 1 ? (
                    <span key={i} className="bg-gradient-to-r from-amber-300 to-orange-500 bg-clip-text text-transparent">{part}</span>
                  ) : (
                    <React.Fragment key={i}>{part}</React.Fragment>
                  )
                ))
              ) : (
                "How We Help Your Business Stay Productive"
              )}
            </h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {data.benefits.map((benefit, idx) => (
              <motion.div 
                key={idx} 
                initial={{ opacity: 0, x: -20 }} 
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }} 
                transition={{ delay: idx * 0.08, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="flex items-center gap-4 bg-white/5 p-6 rounded-xl border border-white/20 shadow-[inset_0_0_30px_rgba(255,255,255,0.15)] hover:bg-white/10 hover:border-white/40 hover:-translate-y-1 hover:shadow-[inset_0_0_40px_rgba(255,255,255,0.3)] transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-full bg-orange-500/10 flex items-center justify-center shrink-0 border border-orange-500/20">
                  <Zap className="w-5 h-5 text-orange-400" />
                </div>
                <span className="font-medium text-gray-200 text-lg">{benefit}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── NEW FULL SCREEN BOTTOM SECTION (APPROACH) ── */}
      {data.bottomSectionContent?.enabled && (
        <section className="relative w-full bg-white text-gray-900 z-10 py-24 md:py-40 border-t border-gray-100">
          <div className="container mx-auto px-6 md:px-12 lg:px-24">
            {data.bottomSectionContent.title && (
              <div className="mb-20 md:mb-32 text-center flex flex-col items-center">
                  <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.1] text-gray-900">
                    {data.bottomSectionContent.title.split('*').map((part, i) => (
                      i % 2 === 1 ? (
                        <span key={i} className="text-[#E86C14]">{part}</span>
                      ) : (
                        part
                      )
                    ))}
                  </h2>
                {data.bottomSectionContent.subtitle && (
                  <div className="mt-6 text-xl text-gray-600 max-w-6xl leading-relaxed text-justify mx-auto space-y-4">
                    {data.bottomSectionContent.subtitle.split('\n\n').map((para, i) => (
                      <p key={i} className={i === 0 ? "mb-6 text-center text-black font-medium" : ""}>
                        {para}
                      </p>
                    ))}
                  </div>
                )}
              </div>
            )}

            {data.bottomSectionContent.steps && (
              <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 relative">
                
                {/* Left Sidebar (Sticky Timeline) */}
                <div className="lg:w-1/3 hidden lg:block">
                  <div className="sticky top-40">
                    {/* Label removed as requested */}
                    
                    <div className="space-y-6 relative ml-4">
                      {data.bottomSectionContent.steps.map((step, idx) => (
                        <div 
                          key={idx} 
                          className="flex items-start gap-5 cursor-pointer group py-1 relative"
                          onClick={() => {
                             const el = document.getElementById(`approach-step-${idx}`);
                             if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
                          }}
                        >
                          {/* Active Indicator Line */}
                          {activeStep === idx && (
                            <div className="absolute left-[-16px] top-0 bottom-0 w-[3px] bg-[#1e293b]" />
                          )}
                          
                          {/* Number Node */}
                          <div className="shrink-0">
                             <span 
                               className="text-3xl font-black italic transition-all duration-300"
                               style={{ 
                                 WebkitTextStroke: activeStep === idx ? "1px #1e293b" : "1px #9ca3af", 
                                 color: "transparent" 
                               }}
                             >
                               {step.number}
                             </span>
                          </div>

                          {/* Text Node */}
                          <div className="pt-1.5 pr-4">
                            <span className={`text-base transition-colors duration-300 ${activeStep === idx ? "text-[#1e293b] font-bold" : "text-gray-500 font-medium group-hover:text-gray-700"}`}>
                              {step.title}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Right Content (Scrollable Details) */}
                <div className="lg:w-2/3 flex flex-col pt-4">
                  {data.bottomSectionContent.steps.map((step, idx) => (
                    <motion.div 
                      key={idx}
                      id={`approach-step-${idx}`}
                      onViewportEnter={() => setActiveStep(idx)}
                      viewport={{ margin: "-20% 0px -30% 0px" }}
                      className="flex flex-col pb-24"
                    >
                      {idx > 0 && <hr className="w-full border-gray-200 mb-16" />}
                      
                      <div className="flex flex-col xl:flex-row gap-10 items-start">
                        {/* Number & Text Content */}
                        <div className="flex-1 flex gap-6 md:gap-8 items-start">
                          <span 
                            className="text-6xl md:text-7xl lg:text-[6rem] font-black italic leading-[0.85] shrink-0 select-none"
                            style={{ WebkitTextStroke: "2px #1e293b", color: "transparent" }}
                          >
                            {step.number}
                          </span>
                          <div className="flex flex-col gap-1">
                            <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6 leading-snug">
                              {step.title}
                            </h3>
                            <div className="text-base md:text-lg text-gray-700 leading-snug font-normal space-y-1">
                              {step.description.split('\n').map((line, i) => {
                                const trimmed = line.trim();
                                if (!trimmed) return null;
                                if (trimmed.startsWith('•')) {
                                  return (
                                    <div key={i} className="flex items-start gap-3 ml-2">
                                      <span className="text-[#E86C14] text-2xl leading-none mt-[-2px]">•</span>
                                      <span className="text-gray-600">{trimmed.replace('•', '').trim()}</span>
                                    </div>
                                  );
                                }
                                if (i === 0) {
                                  return <p key={i} className="font-semibold text-[#E86C14] text-xl tracking-tight">{trimmed}</p>;
                                }
                                return <p key={i}>{trimmed}</p>;
                              })}
                            </div>
                          </div>
                        </div>

                        {/* Visual Image (if provided) */}
                        {step.image && (
                          <div className="w-full sm:w-64 sm:h-64 xl:w-72 xl:h-72 shrink-0 rounded-2xl flex items-center justify-center relative overflow-hidden bg-white shadow-sm border border-gray-100 mt-8 xl:mt-0">
                             <Image src={step.image} alt={step.title} fill className="object-cover" />
                          </div>
                        )}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>
      )}



      {/* ── FAQ SECTION ── */}
      {data.faq && data.faq.length > 0 && (
        <section className="py-24 bg-gray-50 text-gray-900 border-t border-gray-200">
          <div className="container mx-auto px-6 md:px-12 lg:px-24">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.1] text-gray-900">Frequently Asked Questions</h2>
              <p className="text-gray-600 text-lg">Have questions about our services? Find answers to some of the most common questions below.</p>
            </div>
            <div className="max-w-3xl mx-auto space-y-6">
              {data.faq.map((item, idx) => (
                <div key={idx} className="bg-white p-8 rounded-2xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
                  <h3 className="text-xl font-bold text-gray-900 mb-3 flex items-start gap-3">
                    <HelpCircle className="w-6 h-6 text-orange-500 shrink-0 mt-0.5" />
                    {item.question}
                  </h3>
                  <p className="text-gray-600 ml-9 leading-relaxed text-lg">{item.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── CTA SECTION ── */}
      <section className="py-24 relative overflow-hidden bg-gradient-to-br from-orange-600 via-[#D95F12] to-orange-900">
        <div className="absolute inset-0 bg-[url('/images/noise.png')] opacity-10 mix-blend-overlay" />
        <div className="container relative z-10 mx-auto px-6 md:px-12 lg:px-24 text-center">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.1] text-white">
            {data.ctaTitle}
          </h2>
          <p className="text-xl text-white/90 max-w-2xl mx-auto mb-10 leading-relaxed">
            {data.ctaText}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button size="lg" className="rounded-full font-semibold px-8 bg-white text-orange-600 hover:bg-gray-100 shadow-xl" asChild>
              <Link href="/contact" className="flex items-center gap-2">
                {data.ctaButton} <ArrowRight className="w-4 h-4" />
              </Link>
            </Button>
            {data.ctaButton2 && (
              <Button size="lg" variant="outline" className="rounded-full font-semibold px-8 border-2 border-white text-white hover:bg-white/10 hover:text-white" asChild>
                <Link href="/contact" className="flex items-center gap-2">
                  {data.ctaButton2}
                </Link>
              </Button>
            )}
          </div>
          {data.ctaSupportingText && (
            <p className="mt-8 text-white/80 font-medium text-lg">
              {data.ctaSupportingText}
            </p>
          )}
        </div>
      </section>
    </>
  );
}
