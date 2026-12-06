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
  CheckCircle2,
  ArrowRight,
  Clock,
  Layers,
  SlidersHorizontal,
  ChevronDown,
} from "lucide-react";
import { servicesCatalog, type ServiceCategory } from "@/data/servicesCatalog";
import { ServiceDetailDialog } from "@/components/services/ServiceDetailDialog";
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
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState<boolean>(false);
  const [dialogTarget, setDialogTarget] = useState<{
    categorySlug: string;
    subIndex: number;
  } | null>(null);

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

  const selectedCategoryTitle = useMemo(() => {
    if (selectedSlug === "all") return `All Categories (${servicesCatalog.length})`;
    const found = servicesCatalog.find((c) => c.slug === selectedSlug);
    return found ? `${found.categoryNumber}. ${found.title}` : "Filter Categories";
  }, [selectedSlug]);

  return (
    <div className="min-h-screen bg-white text-[#0D2547] overflow-x-clip">
      {/* HERO HEADER */}
      <section className="pt-24 pb-10 md:pt-36 md:pb-16 bg-[#F4F7FB] border-b border-slate-200">
        <div className="container mx-auto px-4 sm:px-6 md:px-12 lg:px-20">
          <div className="max-w-4xl text-left">
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.1] text-[#0D2547] mb-4 sm:mb-5">
              Complete IT Services{" "}
              <span className="text-[#0768C7]">Directory</span>
            </h1>
            <p className="text-base sm:text-lg md:text-xl text-slate-600 leading-relaxed max-w-3xl mb-5 sm:mb-6">
              Explore all 12 core technology categories and {totalNestedCount} specialized services across managed IT support, networking, servers, cloud, cybersecurity, infrastructure rollouts, hardware, rentals, printing, web platforms, and business consulting.
            </p>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-semibold text-[#0D2547]">
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#0768C7] shrink-0" />
                {servicesCatalog.length} Service Categories
              </span>
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#0768C7] shrink-0" />
                {totalNestedCount} Nested Offerings
              </span>
              <span className="inline-flex items-center gap-2 text-[#0768C7]">
                <CheckCircle2 className="w-4 h-4 text-[#0768C7] shrink-0" />
                Remote, On-Site &amp; Project Delivery
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* SEARCH & CATEGORY FILTER BAR */}
      <section className="md:sticky md:top-[72px] z-30 bg-white border-b border-slate-200">
        <div className="container mx-auto px-4 sm:px-6 md:px-12 lg:px-20 py-3.5 sm:py-4 space-y-3">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 md:gap-4">
            <div className="relative flex-1 max-w-xl">
              <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search services (e.g., Active Directory, Microsoft 365, E-Commerce, SOC)..."
                aria-label="Search IT services and categories"
                className="w-full min-h-[44px] pl-11 pr-11 py-2.5 rounded-full bg-[#F4F7FB] border border-slate-200 text-base sm:text-sm text-[#0D2547] placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-[#0768C7] focus:border-[#0768C7] transition-all"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear search query"
                  className="absolute right-1.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-[#0D2547] min-w-[38px] min-h-[38px] flex items-center justify-center rounded-full"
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

          <div className="md:hidden">
            <button
              type="button"
              onClick={() => setMobileFiltersOpen((prev) => !prev)}
              aria-expanded={mobileFiltersOpen}
              aria-controls="services-category-tabs"
              className="w-full min-h-[44px] px-4 py-2 rounded-xl bg-[#F4F7FB] border border-slate-200 flex items-center justify-between gap-2 text-sm font-semibold text-[#0D2547] hover:border-[#0768C7]/40 transition-colors cursor-pointer"
            >
              <span className="inline-flex items-center gap-2 min-w-0">
                <SlidersHorizontal className="w-4 h-4 text-[#0768C7] shrink-0" />
                <span className="truncate">Filter Categories: {selectedCategoryTitle}</span>
              </span>
              <ChevronDown
                className={`w-4 h-4 text-slate-500 shrink-0 transition-transform duration-200 ${
                  mobileFiltersOpen ? "rotate-180" : ""
                }`}
              />
            </button>
          </div>

          <div
            id="services-category-tabs"
            role="tablist"
            aria-label="Filter services by category"
            className={`${
              mobileFiltersOpen ? "flex" : "hidden"
            } md:flex flex-wrap items-center gap-2`}
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedSlug === "all"}
              onClick={() => setSelectedSlug("all")}
              className={`min-h-[40px] px-3 py-1.5 rounded-full text-xs font-semibold text-left transition-colors border cursor-pointer ${
                selectedSlug === "all"
                  ? "bg-[#0768C7] text-white border-[#0768C7]"
                  : "bg-[#F4F7FB] text-[#0D2547] border-slate-200 hover:border-[#0768C7]/40 hover:bg-[#E8F2FC]/50"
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
                  className={`min-h-[40px] px-3 py-1.5 rounded-full text-xs font-semibold text-left transition-colors border inline-flex items-center gap-1.5 max-w-full cursor-pointer ${
                    isSelected
                      ? "bg-[#0768C7] text-white border-[#0768C7]"
                      : "bg-[#F4F7FB] text-[#0D2547] border-slate-200 hover:border-[#0768C7]/40 hover:bg-[#E8F2FC]/50"
                  }`}
                >
                  <span>
                    {category.categoryNumber}. {category.title}
                  </span>
                  {category.comingSoon && (
                    <span
                      className={`text-[10px] px-1.5 py-0.5 rounded-full font-bold shrink-0 ${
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
      <section className="py-10 md:py-16 bg-white">
        <div className="container mx-auto px-4 sm:px-6 md:px-12 lg:px-20 space-y-8 md:space-y-12">
          {filteredCategories.length === 0 ? (
            <div className="max-w-xl mx-auto text-center py-12 sm:py-16 px-5 sm:px-6 bg-[#F4F7FB] rounded-2xl sm:rounded-3xl border border-slate-200">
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
                className="w-full sm:w-auto min-h-[44px] rounded-full bg-[#0768C7] hover:bg-[#0553A1] text-white"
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
                  className="rounded-2xl sm:rounded-3xl bg-[#F4F7FB] border border-slate-200 p-4 sm:p-6 md:p-10"
                >
                  <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-5 sm:gap-6 pb-6 sm:pb-8 border-b border-slate-200">
                    <div className="flex items-start gap-3.5 sm:gap-4 md:gap-5 max-w-3xl">
                      <div className="w-11 h-11 sm:w-12 sm:h-12 md:w-14 md:h-14 rounded-2xl bg-[#E8F2FC] border border-[#0768C7]/20 flex items-center justify-center shrink-0">
                        <IconComp className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 text-[#0768C7]" />
                      </div>
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2 sm:gap-2.5 mb-1.5 sm:mb-2">
                          <span className="text-xs font-extrabold uppercase tracking-wider text-[#0768C7]">
                            Category {category.categoryNumber}
                          </span>
                          <span className="text-xs font-semibold text-slate-500">
                            {category.subServices.length} Services
                          </span>
                          {category.comingSoon && (
                            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md text-xs font-bold uppercase tracking-wide bg-[#E8F2FC] text-[#0768C7] border border-[#0768C7]/30">
                              <Clock className="w-3 h-3" />
                              {category.comingSoonNote || "Coming Soon"}
                            </span>
                          )}
                        </div>
                        <h2 className="text-xl sm:text-3xl font-bold text-[#0D2547] leading-tight">
                          {category.title}
                        </h2>
                        <p className="text-sm sm:text-base font-semibold text-[#0768C7] mt-1.5">
                          {category.tagline}
                        </p>
                        <p className="text-sm sm:text-base text-slate-600 mt-2.5 sm:mt-3 leading-relaxed">
                          {category.summary}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 sm:gap-3 shrink-0 w-full lg:w-auto">
                      <Button
                        size="sm"
                        variant="outline"
                        className="w-full sm:w-auto min-h-[44px] h-auto py-2 px-4 rounded-full border-slate-300 bg-white text-[#0D2547] hover:border-[#0768C7] hover:text-[#0768C7]"
                        asChild
                      >
                        <Link
                          href={`/services/${category.slug}`}
                          className="inline-flex items-center justify-center gap-1.5"
                        >
                          Category Details <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      </Button>
                      <Button
                        size="sm"
                        className="w-full sm:w-auto min-h-[44px] h-auto py-2 px-4 rounded-full bg-[#0768C7] hover:bg-[#0553A1] text-white"
                        asChild
                      >
                        <Link
                          href={
                            category.comingSoon
                              ? "/contact"
                              : `/book?category=${category.slug}`
                          }
                          className="inline-flex items-center justify-center"
                        >
                          {category.comingSoon ? "Register Interest" : "Request Service"}
                        </Link>
                      </Button>
                    </div>
                  </div>

                  {/* NESTED SERVICES CARDS */}
                  <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 pt-6 sm:pt-8">
                    {category.subServices.map((sub, subIdx) => (
                      <div
                        key={sub.id}
                        className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 flex flex-col justify-between h-full hover:border-[#0768C7]/40 hover:shadow-sm transition-all"
                      >
                        <div>
                          <div className="flex items-start justify-between gap-2.5">
                            <h3 className="text-base font-bold text-[#0D2547] leading-snug">
                              {sub.title}
                            </h3>
                            {sub.comingSoon && (
                              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-bold uppercase tracking-wide bg-[#E8F2FC] text-[#0768C7] border border-[#0768C7]/25 shrink-0">
                                Coming Soon
                              </span>
                            )}
                          </div>
                          <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">
                            {sub.shortDesc}
                          </p>
                        </div>

                        <div className="mt-3 sm:mt-4 pt-2.5 sm:pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                          <span className="text-xs font-medium text-slate-500">
                            {sub.keyDeliverables.length} deliverables
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              setDialogTarget({
                                categorySlug: category.slug,
                                subIndex: subIdx,
                              })
                            }
                            className="min-h-[44px] px-2 -mr-2 rounded-lg inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-[#0768C7] hover:text-[#0553A1] transition-colors cursor-pointer"
                          >
                            <span>View deliverables &amp; scope</span>
                            <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </article>
              );
            })
          )}
        </div>
      </section>

      {(() => {
        const activeCat = dialogTarget
          ? filteredCategories.find((c) => c.slug === dialogTarget.categorySlug)
          : null;
        if (!activeCat || !dialogTarget) return null;
        return (
          <ServiceDetailDialog
            open={true}
            onClose={() => setDialogTarget(null)}
            categoryTitle={activeCat.title}
            categoryNumber={activeCat.categoryNumber}
            categorySlug={activeCat.slug}
            services={activeCat.subServices}
            activeIndex={dialogTarget.subIndex}
            onSelectIndex={(index) =>
              setDialogTarget({ categorySlug: activeCat.slug, subIndex: index })
            }
          />
        );
      })()}

      {/* BOTTOM CTA */}
      <section className="py-12 md:py-16 bg-[#F4F7FB] border-t border-slate-200">
        <div className="container mx-auto px-4 sm:px-6 md:px-12 lg:px-20 text-left sm:text-center">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl sm:text-4xl font-bold text-[#0D2547] mb-4">
              Need Help Selecting the Right Combination of Services?
            </h2>
            <p className="text-base sm:text-lg text-slate-600 mb-7 sm:mb-8 leading-relaxed">
              Our engineers can review your current setup, diagnose immediate bottlenecks, and recommend a tailored support or project plan.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-3 sm:gap-4">
              <Button
                size="lg"
                className="w-full sm:w-auto min-h-[48px] h-auto py-3 px-6 sm:px-8 rounded-full font-semibold bg-[#0768C7] hover:bg-[#0553A1] text-white whitespace-normal text-center"
                asChild
              >
                <Link href="/book" className="inline-flex items-center justify-center gap-2">
                  Book a Service Consultation <ArrowRight className="w-4 h-4 shrink-0" />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="w-full sm:w-auto min-h-[48px] h-auto py-3 px-6 sm:px-8 rounded-full font-semibold border-slate-300 bg-white text-[#0D2547] hover:bg-slate-50 whitespace-normal text-center"
                asChild
              >
                <Link href="/contact" className="inline-flex items-center justify-center">
                  Contact Our Team
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
