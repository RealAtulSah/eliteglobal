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
  HelpCircle,
  Search,
  Activity,
  Wrench,
  Shield,
  ChevronDown,
  Clock,
  Layers,
  Cpu,
  Settings,
  Server,
} from "lucide-react";
import type { ServiceData } from "@/data/services";
import { getServiceCategoryBySlug } from "@/data/servicesCatalog";
import { Button } from "@/components/ui/Button";

const cardIcons = [Layers, Server, ShieldCheck, Settings, Cpu];

const getFeatureIcon = (index: number) => {
  const IconComp = cardIcons[index % cardIcons.length];
  return (
    <div className="w-12 h-12 rounded-xl bg-[#E8F2FC] border border-[#0768C7]/20 flex items-center justify-center mb-6 group-hover:scale-105 transition-transform duration-300">
      <IconComp className="w-6 h-6 text-[#0768C7]" />
    </div>
  );
};

export function ServicePageTemplate({ data }: { data: ServiceData }) {
  const [activeStep, setActiveStep] = React.useState(0);
  const [activeFeature2Tab, setActiveFeature2Tab] = React.useState(0);

  const catalogCategory = getServiceCategoryBySlug(data.slug);
  const videoSrc = data.heroVideo || "";

  return (
    <div className="bg-white text-[#0D2547]">
      {/* HERO SECTION (White Light Theme) */}
      <section className="relative pt-28 pb-16 md:pt-40 md:pb-28 flex flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-[#F4F7FB] via-white to-white text-[#0D2547]">
        {videoSrc && (
          <video
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            className="hidden md:block absolute inset-0 w-full h-full object-cover z-0 opacity-15 pointer-events-none"
          >
            <source src={videoSrc} type="video/mp4" />
          </video>
        )}

        <div
          aria-hidden="true"
          className="absolute -top-24 right-0 w-[520px] h-[520px] rounded-full bg-[#0768C7]/10 blur-3xl pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute bottom-0 left-0 w-full h-36 bg-gradient-to-t from-white to-transparent z-0 pointer-events-none"
        />

        <div className="container relative z-10 mx-auto px-6 md:px-12 lg:px-24">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-4xl text-center lg:text-left"
          >
            {catalogCategory && (
              <div className="inline-flex flex-wrap items-center justify-center lg:justify-start gap-2 mb-6">
                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider bg-[#E8F2FC] text-[#0768C7] border border-[#0768C7]/20">
                  Category {catalogCategory.categoryNumber} - {catalogCategory.title}
                </span>
                {catalogCategory.comingSoon && (
                  <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider bg-slate-100 text-[#0D2547] border border-slate-300">
                    <Clock className="w-3.5 h-3.5 text-[#0768C7]" />
                    {catalogCategory.comingSoonNote || "Coming Soon"}
                  </span>
                )}
              </div>
            )}

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.1] text-[#0D2547] mb-6 md:mb-8">
              {data.heroHeading.start}
              {data.heroHeading.highlight && (
                <span className="text-[#0768C7]">
                  {data.heroHeading.highlight}
                </span>
              )}
              {data.heroHeading.end &&
                data.heroHeading.end.split("\n").map((line, i, arr) => (
                  <React.Fragment key={i}>
                    {line}
                    {i < arr.length - 1 && <br />}
                  </React.Fragment>
                ))}
              {data.heroHeading.highlight2 && (
                <span className="text-[#0768C7]">
                  {data.heroHeading.highlight2}
                </span>
              )}
            </h1>

            <p className="text-lg md:text-xl text-slate-700 max-w-2xl leading-relaxed mx-auto lg:mx-0 mb-10 font-normal">
              {data.heroDescription}
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <Button
                size="lg"
                className="rounded-full font-semibold px-8 bg-[#0768C7] hover:bg-[#0553A1] text-white shadow-md shadow-[#0768C7]/20"
                asChild
              >
                <Link href="/contact" className="flex items-center gap-2">
                  Talk to an IT Expert <ArrowRight className="w-4 h-4" />
                </Link>
              </Button>
              {catalogCategory ? (
                <Button
                  size="lg"
                  variant="outline"
                  className="rounded-full font-semibold px-8 border-slate-300 text-[#0D2547] hover:bg-[#F4F7FB]"
                  asChild
                >
                  <a href="#nested-services">
                    Explore {catalogCategory.subServices.length} Included Services
                  </a>
                </Button>
              ) : (
                <Button
                  size="lg"
                  variant="outline"
                  className="rounded-full font-semibold px-8 border-slate-300 text-[#0D2547] hover:bg-[#F4F7FB]"
                  asChild
                >
                  <Link href="/services">Explore All Services</Link>
                </Button>
              )}
            </div>
          </motion.div>
        </div>
      </section>

      {/* OVERVIEW SECTION (Light Theme) */}
      <section className="relative overflow-hidden bg-white z-20">
        {data.overviewImage && (
          <div className="container relative z-10 mx-auto px-4 flex justify-center mb-[-72px] md:mb-[-110px] pt-8">
            <div className="w-full max-w-4xl">
              <div className="relative w-full h-[260px] md:h-[420px]">
                <Image
                  src={data.overviewImage}
                  alt={`${data.heroHeading.highlight || data.slug} Overview`}
                  fill
                  className="object-contain object-bottom"
                />
              </div>
            </div>
          </div>
        )}

        <div
          className={`bg-[#F4F7FB] border-y border-slate-200 relative z-0 px-6 text-center ${
            data.overviewImage ? "pt-24 md:pt-36 pb-20" : "py-20"
          }`}
        >
          <div className="max-w-4xl mx-auto flex flex-col items-center">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.15] text-[#0D2547]">
              {data.overviewHeading ? (
                data.overviewHeading.split("*").map((part, i) =>
                  i % 2 === 1 ? (
                    <span key={i} className="text-[#0768C7]">
                      {part}
                    </span>
                  ) : (
                    <React.Fragment key={i}>{part}</React.Fragment>
                  )
                )
              ) : (
                <>
                  Technology problems shouldn&apos;t{" "}
                  <br className="hidden md:block" />
                  <span className="text-[#0768C7]">become business problems.</span>
                </>
              )}
            </h2>

            <div className="bg-[#E8F2FC] text-[#0768C7] border border-[#0768C7]/20 font-semibold px-6 py-2.5 rounded-full text-sm md:text-base mt-6 mb-10 shadow-xs">
              {data.overviewSubtitle ||
                "Reliable support for your most critical business systems."}
            </div>

            <div className="space-y-5 text-slate-700 text-lg leading-relaxed max-w-3xl mx-auto text-left md:text-center">
              {data.overviewText.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* NESTED SERVICES SECTION (From unified servicesCatalog) */}
      {catalogCategory && catalogCategory.subServices.length > 0 && (
        <section
          id="nested-services"
          className="py-20 bg-white text-[#0D2547] border-b border-slate-200 relative z-20"
        >
          <div className="container mx-auto px-6 md:px-12 lg:px-24">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
              <div className="max-w-3xl">
                <p className="text-xs font-bold uppercase tracking-widest text-[#0768C7] mb-3">
                  Category {catalogCategory.categoryNumber} Services
                </p>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-tight text-[#0D2547]">
                  Included Services in{" "}
                  <span className="text-[#0768C7]">{catalogCategory.title}</span>
                </h2>
                <p className="mt-4 text-slate-600 text-lg leading-relaxed">
                  {catalogCategory.summary}
                </p>
              </div>
              <Link
                href="/services"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#0768C7] hover:text-[#0553A1] shrink-0"
              >
                Browse full 12-category directory <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {catalogCategory.comingSoon && (
              <div className="mb-10 rounded-2xl bg-[#E8F2FC] border border-[#0768C7]/25 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-[#0768C7] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-[#0D2547]">
                      {catalogCategory.comingSoonNote || "Coming Soon"}
                    </p>
                    <p className="text-sm text-slate-700 mt-0.5">
                      This category is currently paused while we finalize direct fulfillment. Share your requirements with our team to receive priority updates when ordering opens.
                    </p>
                  </div>
                </div>
                <Button
                  size="sm"
                  className="rounded-full bg-[#0768C7] hover:bg-[#0553A1] text-white shrink-0"
                  asChild
                >
                  <Link href="/contact">Notify Me</Link>
                </Button>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {catalogCategory.subServices.map((sub) => (
                <div
                  key={sub.id}
                  className="bg-[#F4F7FB] rounded-2xl border border-slate-200 p-6 flex flex-col justify-between hover:border-[#0768C7]/40 hover:shadow-md transition-all duration-200"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3 mb-2">
                      <h3 className="text-lg font-bold text-[#0D2547] leading-snug">
                        {sub.title}
                      </h3>
                      {sub.comingSoon && (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wide bg-[#E8F2FC] text-[#0768C7] border border-[#0768C7]/25 shrink-0">
                          Coming Soon
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {sub.shortDesc}
                    </p>
                  </div>

                  <details className="group mt-5 pt-4 border-t border-slate-200/80">
                    <summary className="cursor-pointer list-none flex items-center justify-between text-sm font-semibold text-[#0768C7] hover:text-[#0553A1] select-none">
                      <span>View scope and deliverables</span>
                      <ChevronDown className="w-4 h-4 transition-transform duration-200 group-open:rotate-180" />
                    </summary>
                    <div className="mt-4 space-y-4 text-sm text-slate-700">
                      <p className="leading-relaxed">{sub.detailedOverview}</p>
                      <div>
                        <p className="font-semibold text-[#0D2547] mb-2">
                          Key Deliverables
                        </p>
                        <ul className="space-y-1.5">
                          {sub.keyDeliverables.map((del, dIdx) => (
                            <li key={dIdx} className="flex items-start gap-2">
                              <CheckCircle2 className="w-4 h-4 text-[#0768C7] shrink-0 mt-0.5" />
                              <span>{del}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <p className="font-semibold text-[#0D2547] mb-2">
                          Ideal For
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {sub.idealFor.map((item, iIdx) => (
                            <span
                              key={iIdx}
                              className="inline-block px-2.5 py-1 rounded-full text-xs bg-white border border-slate-200 text-[#0D2547]"
                            >
                              {item}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div className="pt-1">
                        <Link
                          href={sub.comingSoon ? "/contact" : `/book?category=${catalogCategory.slug}&service=${sub.slug}`}
                          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0768C7] hover:text-[#0553A1]"
                        >
                          {sub.comingSoon ? "Register interest" : "Request this service"}{" "}
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    </div>
                  </details>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* WHAT WE PROVIDE SECTION */}
      <section className="py-24 bg-white text-[#0D2547] relative z-20">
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
            animation: border-spin 4s linear infinite;
          }
        `}</style>

        <div className="container mx-auto px-6 md:px-12 lg:px-24">
          <div className="text-center max-w-4xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.15] text-[#0D2547]">
              {data.whatWeProvideHeading ? (
                data.whatWeProvideHeading.split("*").map((part, i) =>
                  i % 2 === 1 ? (
                    <span key={i} className="text-[#0768C7]">
                      {part}
                    </span>
                  ) : (
                    <React.Fragment key={i}>{part}</React.Fragment>
                  )
                )
              ) : (
                "What We Provide"
              )}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {data.whatWeProvide.map((feature, idx) => (
              <motion.div
                key={idx}
                whileHover={{ y: -4 }}
                className="group relative isolate overflow-hidden rounded-2xl p-[1px] shadow-sm hover:shadow-[0_12px_30px_-10px_rgba(7,104,199,0.2)] transition-all duration-300 bg-slate-200"
              >
                <div
                  className="absolute inset-0 -z-20 animate-border-spin opacity-60 group-hover:opacity-100 transition-opacity"
                  style={
                    {
                      "--gradient-angle": "0deg",
                      background:
                        "conic-gradient(from var(--gradient-angle), transparent 0%, transparent 15%, #E8F2FC 30%, #3B82F6 45%, #0768C7 55%, transparent 65%, transparent 100%)",
                    } as React.CSSProperties
                  }
                />

                <div className="absolute inset-[1px] -z-10 rounded-[15px] bg-[#F4F7FB]" />

                <div className="p-8 h-full bg-transparent">
                  {getFeatureIcon(idx)}
                  <h3 className="text-xl font-bold text-[#0D2547] mb-5">
                    {feature.title}
                  </h3>
                  <ul className="space-y-3">
                    {feature.items.map((item, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-3 text-sm text-slate-700"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#0768C7] mt-0.5 shrink-0" />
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

      {/* FEATURE LIST SECTION */}
      {data.featureListSection && (
        <section className="py-24 bg-white text-[#0D2547] border-t border-slate-200 relative z-20">
          <div className="container mx-auto px-6 md:px-12 lg:px-24">
            <div className="text-center mb-16 max-w-4xl mx-auto">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.15] text-[#0D2547]">
                {data.featureListSection.title.split("*").map((part, i) =>
                  i % 2 === 1 ? (
                    <span key={i} className="text-[#0768C7] inline-block">
                      {part}
                    </span>
                  ) : (
                    <React.Fragment key={i}>{part}</React.Fragment>
                  )
                )}
              </h2>
              {data.featureListSection.subtitle && (
                <div className="text-lg text-slate-600 leading-relaxed space-y-4 mt-6">
                  {data.featureListSection.subtitle
                    .split("\n\n")
                    .map((para, i) => (
                      <p
                        key={i}
                        className={
                          i === 0
                            ? "font-semibold text-[#0D2547] text-xl"
                            : "text-left md:text-center"
                        }
                      >
                        {para}
                      </p>
                    ))}
                </div>
              )}
            </div>

            <div className="flex flex-col">
              <div className="w-full h-px bg-slate-200" />
              {data.featureListSection.features.map((feature, idx) => (
                <div
                  key={idx}
                  className="flex flex-col md:flex-row items-start md:items-center py-10 border-b border-slate-200 gap-6 md:gap-12"
                >
                  <div className="shrink-0 w-20 flex justify-start md:justify-center">
                    <span className="text-4xl md:text-5xl font-extrabold text-[#0768C7]/25 select-none">
                      {feature.number}
                    </span>
                  </div>

                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-[#0D2547] mb-2">
                      {feature.title}
                    </h3>
                    <div className="text-sm md:text-base text-slate-600 leading-relaxed space-y-2">
                      {feature.description.split("\n\n").map((para, i) => (
                        <p key={i} className={i === 0 ? "font-semibold text-[#0768C7]" : ""}>
                          {para}
                        </p>
                      ))}
                    </div>
                  </div>

                  <div className="shrink-0 hidden md:flex items-center justify-center w-11 h-11 rounded-xl bg-[#E8F2FC] border border-[#0768C7]/20">
                    <ShieldCheck className="w-5 h-5 text-[#0768C7]" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* FEATURE LIST SECTION 2 */}
      {data.featureListSection2 && (
        <section className="py-24 bg-[#F4F7FB] text-[#0D2547] border-t border-slate-200 relative z-20">
          <div className="container mx-auto px-6 md:px-12 lg:px-24">
            <div className="text-center mb-16 max-w-4xl mx-auto">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.15] text-[#0D2547]">
                {data.featureListSection2.title.split("*").map((part, i) =>
                  i % 2 === 1 ? (
                    <span key={i} className="text-[#0768C7] inline-block">
                      {part}
                    </span>
                  ) : (
                    <React.Fragment key={i}>{part}</React.Fragment>
                  )
                )}
              </h2>
              {data.featureListSection2.subtitle && (
                <div className="text-lg text-slate-600 leading-relaxed space-y-4 mt-6">
                  {data.featureListSection2.subtitle
                    .split("\n\n")
                    .map((para, i) => (
                      <p
                        key={i}
                        className={i === 0 ? "font-semibold text-[#0D2547] text-xl" : ""}
                      >
                        {para}
                      </p>
                    ))}
                </div>
              )}
            </div>

            <div className="flex flex-col lg:flex-row gap-8 lg:gap-16 items-start relative w-full">
              <div className="w-full lg:w-[32%] flex flex-col space-y-2 sticky top-24 z-30 bg-[#F4F7FB]/95 backdrop-blur-sm py-4 lg:py-0 lg:bg-transparent">
                {data.featureListSection2.features.map((feature, idx) => {
                  const isActive = idx === activeFeature2Tab;
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => {
                        const el = document.getElementById(`feature2-step-${idx}`);
                        if (el) {
                          const yOffset = -120;
                          const y =
                            el.getBoundingClientRect().top + window.scrollY + yOffset;
                          window.scrollTo({ top: y, behavior: "smooth" });
                        }
                      }}
                      className={`w-full flex items-center gap-3 px-4 py-3.5 rounded-xl text-left transition-all duration-200 border ${
                        isActive
                          ? "bg-[#0768C7] border-[#0768C7] text-white shadow-md shadow-[#0768C7]/20"
                          : "bg-white border-slate-200 text-[#0D2547] hover:bg-[#E8F2FC]/60 hover:border-[#0768C7]/30"
                      }`}
                    >
                      <div
                        className={`px-2.5 py-1 rounded-lg text-xs font-extrabold tracking-wide flex items-center justify-center ${
                          isActive
                            ? "bg-white/20 text-white"
                            : "bg-[#E8F2FC] text-[#0768C7]"
                        }`}
                      >
                        {feature.number}
                      </div>
                      <span className="font-semibold text-base">{feature.title}</span>
                    </button>
                  );
                })}
              </div>

              <div className="w-full lg:w-[68%] flex flex-col gap-12 lg:gap-20 pb-12">
                {data.featureListSection2.features.map((feature, idx) => (
                  <motion.div
                    key={idx}
                    id={`feature2-step-${idx}`}
                    onViewportEnter={() => setActiveFeature2Tab(idx)}
                    viewport={{ margin: "-40% 0px -40% 0px", amount: "some" }}
                    className="bg-white p-8 rounded-2xl border border-slate-200 shadow-xs"
                  >
                    <h3 className="text-2xl font-bold text-[#0D2547] mb-4 leading-snug">
                      {feature.title}
                    </h3>
                    <div className="text-base md:text-lg text-slate-600 leading-relaxed space-y-4">
                      {feature.description.split("\n\n").map((para, i) => (
                        <p key={i} className={i === 0 ? "font-semibold text-[#0768C7]" : ""}>
                          {para}
                        </p>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* DETAILED BENEFITS SECTION (Conditional) */}
      {data.detailedBenefits && (
        <section className="py-24 bg-white text-[#0D2547] border-t border-slate-200 relative z-20">
          <div className="container mx-auto px-6 md:px-12 lg:px-24">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.15] text-[#0D2547]">
                {data.detailedBenefits.title}
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {data.detailedBenefits.items.map((item, idx) => (
                <div
                  key={idx}
                  className="bg-[#F4F7FB] p-8 rounded-2xl shadow-xs border border-slate-200 hover:border-[#0768C7]/40 hover:shadow-md transition-all h-full"
                >
                  <h3 className="text-xl font-bold text-[#0D2547] mb-3">
                    {item.title}
                  </h3>
                  <div className="w-16 h-0.5 bg-[#0768C7] mb-4 rounded-full" />
                  <p className="text-slate-600 leading-relaxed">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* MID SECTION (Conditional) */}
      {data.midSectionContent && (
        <section className="py-24 w-full flex items-center justify-center relative px-6 bg-[#F4F7FB] border-y border-slate-200 text-[#0D2547]">
          <div className="container relative z-10 mx-auto w-full max-w-5xl text-center">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.15] text-[#0D2547] mb-6">
                {data.midSectionContent.title
                  .split("\n")
                  .map((line, lineIdx, linesArray) => (
                    <React.Fragment key={lineIdx}>
                      {line.split("*").map((part, i) =>
                        i % 2 === 1 ? (
                          <span key={i} className="text-[#0768C7]">
                            {part}
                          </span>
                        ) : (
                          <React.Fragment key={i}>{part}</React.Fragment>
                        )
                      )}
                      {lineIdx < linesArray.length - 1 && <br />}
                    </React.Fragment>
                  ))}
              </h2>
              {data.midSectionContent.subtitle && (
                <p className="text-xl md:text-2xl font-semibold text-[#0768C7] mb-6 leading-relaxed">
                  {data.midSectionContent.subtitle}
                </p>
              )}
              {data.midSectionContent.description && (
                <p className="text-lg text-slate-600 leading-relaxed mb-10 max-w-3xl mx-auto">
                  {data.midSectionContent.description}
                </p>
              )}
              <div className="inline-block px-8 py-4 bg-white border border-slate-200 rounded-2xl shadow-sm">
                <p className="text-lg font-semibold text-[#0D2547]">
                  {data.midSectionContent.footer}
                </p>
              </div>
            </motion.div>
          </div>
        </section>
      )}

      {/* BENEFITS SECTION (White Light Theme) */}
      <section className="relative w-full bg-[#F4F7FB] border-t border-slate-200 text-[#0D2547]">
        <div className="container relative z-10 mx-auto px-6 md:px-12 lg:px-24 py-24">
          <div className="text-center max-w-4xl mx-auto mb-14">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.15] text-[#0D2547]">
              {data.benefitsHeading ? (
                data.benefitsHeading.split("*").map((part, i) =>
                  i % 2 === 1 ? (
                    <span key={i} className="text-[#0768C7]">
                      {part}
                    </span>
                  ) : (
                    <React.Fragment key={i}>{part}</React.Fragment>
                  )
                )
              ) : (
                "How We Help Your Business Stay Productive"
              )}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {data.benefits.map((benefit, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.05, duration: 0.35 }}
                className="flex items-center gap-4 bg-white p-6 rounded-2xl border border-slate-200 shadow-xs hover:border-[#0768C7]/40 hover:shadow-md transition-all duration-200"
              >
                <div className="w-11 h-11 rounded-full bg-[#E8F2FC] flex items-center justify-center shrink-0 border border-[#0768C7]/20">
                  <Zap className="w-5 h-5 text-[#0768C7]" />
                </div>
                <span className="font-semibold text-[#0D2547] text-base md:text-lg">
                  {benefit}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* APPROACH / PROCESS SECTION */}
      {data.bottomSectionContent?.enabled && (
        <section className="relative w-full bg-white text-[#0D2547] z-10 py-24 border-t border-slate-200">
          <div className="container mx-auto px-6 md:px-12 lg:px-24">
            {data.bottomSectionContent.title && (
              <div className="mb-16 md:mb-24 text-center flex flex-col items-center">
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.15] text-[#0D2547]">
                  {data.bottomSectionContent.title.split("*").map((part, i) =>
                    i % 2 === 1 ? (
                      <span key={i} className="text-[#0768C7]">
                        {part}
                      </span>
                    ) : (
                      part
                    )
                  )}
                </h2>
                {data.bottomSectionContent.subtitle && (
                  <div className="mt-6 text-lg text-slate-600 max-w-4xl leading-relaxed mx-auto space-y-4">
                    {data.bottomSectionContent.subtitle
                      .split("\n\n")
                      .map((para, i) => (
                        <p
                          key={i}
                          className={
                            i === 0 ? "text-[#0D2547] font-semibold text-xl" : ""
                          }
                        >
                          {para}
                        </p>
                      ))}
                  </div>
                )}
              </div>
            )}

            {data.bottomSectionContent.steps && (
              <div className="flex flex-col lg:flex-row gap-12 lg:gap-20 relative">
                <div className="lg:w-1/3 hidden lg:block">
                  <div className="sticky top-32">
                    <div className="space-y-4 relative ml-4">
                      {data.bottomSectionContent.steps.map((step, idx) => (
                        <button
                          key={idx}
                          type="button"
                          className="w-full flex items-center gap-4 cursor-pointer group py-2 relative text-left"
                          onClick={() => {
                            const el = document.getElementById(`approach-step-${idx}`);
                            if (el) {
                              el.scrollIntoView({ behavior: "smooth", block: "center" });
                            }
                          }}
                        >
                          {activeStep === idx && (
                            <div className="absolute left-[-16px] top-1 bottom-1 w-[3px] rounded-full bg-[#0768C7]" />
                          )}

                          <span
                            className={`text-2xl font-extrabold transition-colors duration-200 ${
                              activeStep === idx
                                ? "text-[#0768C7]"
                                : "text-slate-300 group-hover:text-slate-500"
                            }`}
                          >
                            {step.number}
                          </span>

                          <span
                            className={`text-base transition-colors duration-200 ${
                              activeStep === idx
                                ? "text-[#0D2547] font-bold"
                                : "text-slate-500 font-medium group-hover:text-[#0D2547]"
                            }`}
                          >
                            {step.title}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="lg:w-2/3 flex flex-col pt-2">
                  {data.bottomSectionContent.steps.map((step, idx) => (
                    <motion.div
                      key={idx}
                      id={`approach-step-${idx}`}
                      onViewportEnter={() => setActiveStep(idx)}
                      viewport={{ margin: "-20% 0px -30% 0px" }}
                      className="flex flex-col pb-16"
                    >
                      {idx > 0 && <hr className="w-full border-slate-200 mb-14" />}

                      <div className="flex flex-col xl:flex-row gap-8 items-start">
                        <div className="flex-1 flex gap-6 items-start">
                          <span className="text-4xl md:text-5xl font-extrabold text-[#0768C7]/25 leading-none shrink-0 select-none pt-1">
                            {step.number}
                          </span>
                          <div className="flex flex-col gap-2">
                            <h3 className="text-2xl font-bold text-[#0D2547] mb-2 leading-snug">
                              {step.title}
                            </h3>
                            <div className="text-base text-slate-600 leading-relaxed space-y-2">
                              {step.description.split("\n").map((line, i) => {
                                const trimmed = line.trim();
                                if (!trimmed) return null;
                                if (trimmed.startsWith("•")) {
                                  return (
                                    <div key={i} className="flex items-start gap-2.5 ml-1">
                                      <CheckCircle2 className="w-4 h-4 text-[#0768C7] shrink-0 mt-1" />
                                      <span className="text-slate-700">
                                        {trimmed.replace("•", "").trim()}
                                      </span>
                                    </div>
                                  );
                                }
                                if (i === 0) {
                                  return (
                                    <p
                                      key={i}
                                      className="font-semibold text-[#0768C7] text-lg"
                                    >
                                      {trimmed}
                                    </p>
                                  );
                                }
                                return <p key={i}>{trimmed}</p>;
                              })}
                            </div>
                          </div>
                        </div>

                        {step.image && (
                          <div className="w-full sm:w-64 sm:h-64 shrink-0 rounded-2xl flex items-center justify-center relative overflow-hidden bg-[#F4F7FB] border border-slate-200">
                            <Image
                              src={step.image}
                              alt={step.title}
                              fill
                              className="object-cover"
                            />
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

      {/* FAQ SECTION */}
      {data.faq && data.faq.length > 0 && (
        <section className="py-24 bg-[#F4F7FB] text-[#0D2547] border-t border-slate-200">
          <div className="container mx-auto px-6 md:px-12 lg:px-24">
            <div className="text-center max-w-2xl mx-auto mb-14">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.15] text-[#0D2547] mb-4">
                Frequently Asked Questions
              </h2>
              <p className="text-slate-600 text-lg">
                Have questions about our services? Find answers to common questions below.
              </p>
            </div>
            <div className="max-w-3xl mx-auto space-y-5">
              {data.faq.map((item, idx) => (
                <div
                  key={idx}
                  className="bg-white p-7 rounded-2xl shadow-xs border border-slate-200 hover:border-[#0768C7]/30 transition-colors"
                >
                  <h3 className="text-lg font-bold text-[#0D2547] mb-2.5 flex items-start gap-3">
                    <HelpCircle className="w-5 h-5 text-[#0768C7] shrink-0 mt-1" />
                    <span>{item.question}</span>
                  </h3>
                  <p className="text-slate-600 ml-8 leading-relaxed text-base">
                    {item.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA SECTION (White Light Theme) */}
      <section className="py-20 bg-white border-t border-slate-200">
        <div className="container mx-auto px-6 md:px-12 lg:px-24">
          <div className="rounded-3xl bg-gradient-to-br from-[#F4F7FB] via-[#E8F2FC]/60 to-[#F4F7FB] border border-[#0768C7]/20 p-10 md:p-16 text-center shadow-xs">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.15] text-[#0D2547]">
              {data.ctaTitle}
            </h2>
            <p className="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto mt-5 mb-9 leading-relaxed">
              {data.ctaText}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button
                size="lg"
                className="rounded-full font-semibold px-8 bg-[#0768C7] hover:bg-[#0553A1] text-white shadow-md shadow-[#0768C7]/20"
                asChild
              >
                <Link href="/contact" className="flex items-center gap-2">
                  {data.ctaButton} <ArrowRight className="w-4 h-4" />
                </Link>
              </Button>
              {data.ctaButton2 && (
                <Button
                  size="lg"
                  variant="outline"
                  className="rounded-full font-semibold px-8 border-slate-300 bg-white text-[#0D2547] hover:bg-slate-50"
                  asChild
                >
                  <Link href="/book" className="flex items-center gap-2">
                    {data.ctaButton2}
                  </Link>
                </Button>
              )}
            </div>
            {data.ctaSupportingText && (
              <p className="mt-7 text-[#0768C7] font-semibold text-base">
                {data.ctaSupportingText}
              </p>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
