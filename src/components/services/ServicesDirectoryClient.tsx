"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  Headphones,
  Network,
  Server,
  Cloud,
  Shield,
  Building2,
  Monitor,
  Laptop,
  Package,
  Printer,
  Globe,
  Briefcase,
  Search,
  X,
  ChevronDown,
  CheckCircle2,
  ArrowRight,
  Clock,
  Layers,
} from "lucide-react";
import { servicesCatalog, type ServiceCategory } from "@/data/servicesCatalog";
import { Button } from "@/components/ui/Button";

const categoryIcons: Record<string, React.ElementType> = {
  Headphones,
  Network,
  Server,
  Cloud,
  Shield,
  Building2,
  Monitor,
  Laptop,
  Package,
  Printer,
  Globe,
  Briefcase,
};

function getCategoryIcon(iconName: string): React.ElementType {
  return categoryIcons[iconName] || Layers;
}

export function ServicesDirectoryClient() {
  const [selectedSlug, setSelectedSlug] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const totalNestedCount = useMemo(
    () =>
      servicesCatalog.reduce(
        (sum, category) => sum + category.subServices.length,
        0
      ),
    []
  );

  const filteredCategories = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return servicesCatalog
      .filter(
        (category) => selectedSlug === "all" || category.slug === selectedSlug
      )
      .map((category): ServiceCategory | null => {
        if (!query) return category;

        const categoryMatches =
          category.title.toLowerCase().includes(query) ||
          category.tagline.toLowerCase().includes(query) ||
          category.summary.toLowerCase().includes(query);

        const matchingSubs = category.subServices.filter(
          (sub) =>
            sub.title.toLowerCase().includes(query) ||
            sub.shortDesc.toLowerCase().includes(query) ||
            sub.detailedOverview.toLowerCase().includes(query) ||
            sub.keyDeliverables.some((d) => d.toLowerCase().includes(query))
        );

        if (categoryMatches && matchingSubs.length === 0) {
          return category;
        }

        if (matchingSubs.length > 0) {
          return {
            ...category,
            subServices: matchingSubs,
          };
        }

        return null;
      })
      .filter((item): item is ServiceCategory => item !== null);
  }, [selectedSlug, searchQuery]);

  const matchingSubCount = useMemo(
    () =>
      filteredCategories.reduce(
        (sum, category) => sum + category.subServices.length,
        0
      ),
    [filteredCategories]
  );

  return (
    <div className="min-h-screen bg-white text-[#0D2547]">
      {/* HERO HEADER */}
      <section className="relative pt-28 pb-14 md:pt-36 md:pb-16 bg-gradient-to-b from-[#F4F7FB] via-white to-white border-b border-slate-200 overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute -top-24 right-0 w-[460px] h-[460px] rounded-full bg-[#0768C7]/10 blur-3xl pointer-events-none"
        />
        <div className="container relative z-10 mx-auto px-6 md:px-12 lg:px-20">
          <div className="max-w-4xl">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider bg-[#E8F2FC] text-[#0768C7] border border-[#0768C7]/20 mb-5">
              Unified IT Solutions Catalog
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.1] text-[#0D2547] mb-5">
              Complete IT Services{" "}
              <span className="text-[#0768C7]">Directory</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-600 leading-relaxed max-w-3xl mb-8">
              Explore all 12 core technology categories and {totalNestedCount} specialized services across managed IT support, networking, servers, cloud, cybersecurity, infrastructure rollouts, hardware, rentals, printing, web platforms, and business consulting.
            </p>
            <div className="flex flex-wrap items-center gap-3 text-sm font-semibold text-[#0D2547]">
              <span className="px-4 py-2 rounded-full bg-[#F4F7FB] border border-slate-200">
                {servicesCatalog.length} Service Categories
              </span>
              <span className="px-4 py-2 rounded-full bg-[#F4F7FB] border border-slate-200">
                {totalNestedCount} Nested Offerings
              </span>
              <span className="px-4 py-2 rounded-full bg-[#E8F2FC] text-[#0768C7] border border-[#0768C7]/20">
                Remote, On-Site & Project Delivery
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* SEARCH & CATEGORY FILTER BAR */}
      <section className="sticky top-16 md:top-20 z-30 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-xs">
        <div className="container mx-auto px-6 md:px-12 lg:px-20 py-4 space-y-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="relative flex-1 max-w-xl">
              <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search services (e.g., Active Directory, Microsoft 365, E-Commerce, SOC)..."
                aria-label="Search IT services and categories"
                className="w-full pl-11 pr-10 py-2.5 rounded-full bg-[#F4F7FB] border border-slate-200 text-sm text-[#0D2547] placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-[#0768C7] focus:border-[#0768C7] transition-all"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear search query"
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-[#0D2547] p-0.5"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <div className="text-sm text-slate-600 font-medium">
              Showing{" "}
              <span className="font-bold text-[#0D2547]">
                {filteredCategories.length}
              </span>{" "}
              {filteredCategories.length === 1 ? "category" : "categories"} and{" "}
              <span className="font-bold text-[#0D2547]">
                {matchingSubCount}
              </span>{" "}
              {matchingSubCount === 1 ? "service" : "services"}
            </div>
          </div>

          <div
            role="tablist"
            aria-label="Filter services by category"
            className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedSlug === "all"}
              onClick={() => setSelectedSlug("all")}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-colors border ${
                selectedSlug === "all"
                  ? "bg-[#0768C7] text-white border-[#0768C7] shadow-xs"
                  : "bg-[#F4F7FB] text-[#0D2547] border-slate-200 hover:border-[#0768C7]/40"
              }`}
            >
              All Categories ({servicesCatalog.length})
            </button>

            {servicesCatalog.map((category) => {
              const isSelected = selectedSlug === category.slug;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedSlug(category.slug)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-colors border inline-flex items-center gap-1.5 ${
                    isSelected
                      ? "bg-[#0768C7] text-white border-[#0768C7] shadow-xs"
                      : "bg-[#F4F7FB] text-[#0D2547] border-slate-200 hover:border-[#0768C7]/40"
                  }`}
                >
                  <span>
                    {category.categoryNumber}. {category.title}
                  </span>
                  {category.comingSoon && (
                    <span
                      className={`text-[10px] px-1.5 py-0.5 rounded-full font-bold ${
                        isSelected
                          ? "bg-white/20 text-white"
                          : "bg-[#E8F2FC] text-[#0768C7]"
                      }`}
                    >
                      Soon
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* DIRECTORY LISTING */}
      <section className="py-14 md:py-20 bg-white">
        <div className="container mx-auto px-6 md:px-12 lg:px-20 space-y-12">
          {filteredCategories.length === 0 ? (
            <div className="max-w-xl mx-auto text-center py-16 px-6 bg-[#F4F7FB] rounded-3xl border border-slate-200">
              <Search className="w-10 h-10 text-[#0768C7] mx-auto mb-4" />
              <h2 className="text-2xl font-bold text-[#0D2547] mb-2">
                No matching services found
              </h2>
              <p className="text-slate-600 mb-6">
                Try another keyword such as firewall, backup, rental, or reset filters to browse all 12 categories.
              </p>
              <Button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setSelectedSlug("all");
                }}
                className="rounded-full bg-[#0768C7] hover:bg-[#0553A1] text-white"
              >
                Reset Filters
              </Button>
            </div>
          ) : (
            filteredCategories.map((category) => {
              const IconComp = getCategoryIcon(category.iconName);
              return (
                <article
                  key={category.id}
                  id={category.slug}
                  className="rounded-3xl bg-[#F4F7FB] border border-slate-200 p-6 md:p-10"
                >
                  <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6 pb-8 border-b border-slate-200">
                    <div className="flex items-start gap-4 md:gap-5 max-w-3xl">
                      <div className="w-12 h-12 md:w-14 md:h-14 rounded-2xl bg-[#E8F2FC] border border-[#0768C7]/20 flex items-center justify-center shrink-0">
                        <IconComp className="w-6 h-6 md:w-7 md:h-7 text-[#0768C7]" />
                      </div>
                      <div>
                        <div className="flex flex-wrap items-center gap-2.5 mb-2">
                          <span className="text-xs font-extrabold uppercase tracking-wider text-[#0768C7]">
                            Category {category.categoryNumber}
                          </span>
                          <span className="text-xs font-semibold text-slate-500">
                            {category.subServices.length} Services
                          </span>
                          {category.comingSoon && (
                            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold uppercase tracking-wide bg-[#E8F2FC] text-[#0768C7] border border-[#0768C7]/30">
                              <Clock className="w-3 h-3" />
                              {category.comingSoonNote || "Coming Soon"}
                            </span>
                          )}
                        </div>
                        <h2 className="text-2xl sm:text-3xl font-bold text-[#0D2547] leading-tight">
                          {category.title}
                        </h2>
                        <p className="text-sm sm:text-base font-semibold text-[#0768C7] mt-1.5">
                          {category.tagline}
                        </p>
                        <p className="text-slate-600 mt-3 leading-relaxed">
                          {category.summary}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 shrink-0">
                      <Button
                        size="sm"
                        variant="outline"
                        className="rounded-full border-slate-300 bg-white text-[#0D2547] hover:border-[#0768C7] hover:text-[#0768C7]"
                        asChild
                      >
                        <Link
                          href={`/services/${category.slug}`}
                          className="inline-flex items-center gap-1.5"
                        >
                          Category Details <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      </Button>
                      <Button
                        size="sm"
                        className="rounded-full bg-[#0768C7] hover:bg-[#0553A1] text-white"
                        asChild
                      >
                        <Link
                          href={
                            category.comingSoon
                              ? "/contact"
                              : `/book?category=${category.slug}`
                          }
                        >
                          {category.comingSoon ? "Register Interest" : "Request Service"}
                        </Link>
                      </Button>
                    </div>
                  </div>

                  {/* NESTED SERVICES DISCLOSURE CARDS */}
                  <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 pt-8">
                    {category.subServices.map((sub) => (
                      <div
                        key={sub.id}
                        className="bg-white rounded-2xl border border-slate-200 p-5 flex flex-col justify-between hover:border-[#0768C7]/40 hover:shadow-sm transition-all"
                      >
                        <div>
                          <div className="flex items-start justify-between gap-2.5">
                            <h3 className="text-base font-bold text-[#0D2547] leading-snug">
                              {sub.title}
                            </h3>
                            {sub.comingSoon && (
                              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wide bg-[#E8F2FC] text-[#0768C7] border border-[#0768C7]/25 shrink-0">
                                Coming Soon
                              </span>
                            )}
                          </div>
                          <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">
                            {sub.shortDesc}
                          </p>
                        </div>

                        <details className="group mt-4 pt-3 border-t border-slate-100">
                          <summary className="cursor-pointer list-none flex items-center justify-between text-xs font-bold uppercase tracking-wide text-[#0768C7] hover:text-[#0553A1] select-none">
                            <span>Expand deliverables &amp; scope</span>
                            <ChevronDown className="w-4 h-4 transition-transform duration-200 group-open:rotate-180" />
                          </summary>

                          <div className="mt-4 space-y-3.5 text-sm text-slate-700">
                            <p className="leading-relaxed">
                              {sub.detailedOverview}
                            </p>

                            <div>
                              <p className="font-semibold text-[#0D2547] mb-1.5">
                                Key Deliverables
                              </p>
                              <ul className="space-y-1.5">
                                {sub.keyDeliverables.map((del, dIdx) => (
                                  <li
                                    key={dIdx}
                                    className="flex items-start gap-2 text-xs sm:text-sm"
                                  >
                                    <CheckCircle2 className="w-4 h-4 text-[#0768C7] shrink-0 mt-0.5" />
                                    <span>{del}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>

                            <div>
                              <p className="font-semibold text-[#0D2547] mb-1.5">
                                Ideal For
                              </p>
                              <div className="flex flex-wrap gap-1.5">
                                {sub.idealFor.map((tag, tIdx) => (
                                  <span
                                    key={tIdx}
                                    className="inline-block px-2.5 py-1 rounded-full text-xs bg-[#F4F7FB] border border-slate-200 text-[#0D2547]"
                                  >
                                    {tag}
                                  </span>
                                ))}
                              </div>
                            </div>

                            <div className="pt-1">
                              <Link
                                href={
                                  sub.comingSoon
                                    ? "/contact"
                                    : `/book?category=${category.slug}&service=${sub.slug}`
                                }
                                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0768C7] hover:text-[#0553A1]"
                              >
                                {sub.comingSoon
                                  ? "Notify me when available"
                                  : `Book ${sub.title}`}{" "}
                                <ArrowRight className="w-3.5 h-3.5" />
                              </Link>
                            </div>
                          </div>
                        </details>
                      </div>
                    ))}
                  </div>
                </article>
              );
            })
          )}
        </div>
      </section>

      {/* BOTTOM CTA */}
      <section className="py-16 md:py-20 bg-[#F4F7FB] border-t border-slate-200">
        <div className="container mx-auto px-6 md:px-12 lg:px-20 text-center">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl sm:text-4xl font-bold text-[#0D2547] mb-4">
              Need Help Selecting the Right Combination of Services?
            </h2>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              Our engineers can review your current setup, diagnose immediate bottlenecks, and recommend a tailored support or project plan.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Button
                size="lg"
                className="rounded-full font-semibold px-8 bg-[#0768C7] hover:bg-[#0553A1] text-white"
                asChild
              >
                <Link href="/book" className="inline-flex items-center gap-2">
                  Book a Service Consultation <ArrowRight className="w-4 h-4" />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="rounded-full font-semibold px-8 border-slate-300 bg-white text-[#0D2547] hover:bg-slate-50"
                asChild
              >
                <Link href="/contact">Contact Our Team</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
