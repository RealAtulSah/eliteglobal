"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  Menu,
  X,
  ChevronDown,
  ChevronRight,
  ArrowRight,
  Calendar,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { servicesCatalog } from "@/data/servicesCatalog";

const TRAILING_NAV_LINKS = [
  { href: "/pricing", label: "Pricing" },
  { href: "/case-studies", label: "Case Studies" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = React.useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const [servicesOpen, setServicesOpen] = React.useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = React.useState(false);
  const [expandedMobileCatId, setExpandedMobileCatId] = React.useState<string | null>(null);
  const [activeCategoryId, setActiveCategoryId] = React.useState<string>(
    servicesCatalog[0]?.id ?? ""
  );
  const [prevPathname, setPrevPathname] = React.useState(pathname);

  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    setServicesOpen(false);
    setMobileMenuOpen(false);
    const matched = servicesCatalog.find(
      (cat) => pathname === `/services/${cat.slug}`
    );
    if (matched) {
      setActiveCategoryId(matched.id);
    }
  }

  const servicesWrapperRef = React.useRef<HTMLDivElement>(null);
  const servicesButtonRef = React.useRef<HTMLButtonElement>(null);

  const isServicesActive =
    pathname === "/services" || pathname.startsWith("/services/");

  const activeCategory =
    servicesCatalog.find((cat) => cat.id === activeCategoryId) ??
    servicesCatalog[0];

  React.useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 12);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Escape key closes desktop dropdown and mobile drawer
  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (servicesOpen) {
          setServicesOpen(false);
          servicesButtonRef.current?.focus();
        }
        if (mobileMenuOpen) {
          setMobileMenuOpen(false);
        }
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [servicesOpen, mobileMenuOpen]);

  // Close desktop dropdown when clicking outside
  React.useEffect(() => {
    if (!servicesOpen) return;
    const handlePointerDown = (e: MouseEvent) => {
      if (
        servicesWrapperRef.current &&
        !servicesWrapperRef.current.contains(e.target as Node)
      ) {
        setServicesOpen(false);
      }
    };
    document.addEventListener("mousedown", handlePointerDown);
    return () => document.removeEventListener("mousedown", handlePointerDown);
  }, [servicesOpen]);

  const handleServicesWrapperBlur = (e: React.FocusEvent<HTMLDivElement>) => {
    const nextFocused = e.relatedTarget as Node | null;
    if (nextFocused && !e.currentTarget.contains(nextFocused)) {
      setServicesOpen(false);
    }
  };

  const navLinkClass = (active: boolean) =>
    `relative px-3.5 py-2 rounded-lg text-sm font-semibold transition-colors whitespace-nowrap inline-flex items-center gap-1.5 ${
      active
        ? "text-[#0768C7] bg-[#E8F2FC]/60"
        : "text-[#0D2547] hover:text-[#0768C7] hover:bg-[#F4F7FB]"
    }`;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200 text-[#0D2547] transition-shadow duration-200 ${
        isScrolled ? "shadow-xs" : ""
      }`}
    >
      <div className="container mx-auto px-4 md:px-6 h-16 sm:h-[72px] flex items-center justify-between gap-4">
        <Link
          href="/"
          aria-label="Elite Global Homepage"
          className="flex items-center shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0768C7] rounded-md"
        >
          <Image
            src="/images/elite-global-brand-logo.png"
            alt="Elite Global IT Support"
            width={500}
            height={409}
            priority
            className="h-10 sm:h-11 w-auto object-contain"
          />
        </Link>

        {/* Desktop Navigation */}
        <nav
          aria-label="Main Navigation"
          className="hidden lg:flex items-center gap-1"
        >
          <Link
            href="/"
            aria-current={pathname === "/" ? "page" : undefined}
            className={navLinkClass(pathname === "/")}
          >
            <span>Home</span>
            {pathname === "/" && (
              <span
                aria-hidden="true"
                className="absolute bottom-0 left-3 right-3 h-0.5 bg-[#0768C7] rounded-full"
              />
            )}
          </Link>

          {/* Two-Column Nested Services Dropdown */}
          <div
            ref={servicesWrapperRef}
            className="relative"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
            onBlur={handleServicesWrapperBlur}
          >
            <button
              ref={servicesButtonRef}
              type="button"
              onClick={() => setServicesOpen((prev) => !prev)}
              aria-expanded={servicesOpen}
              aria-haspopup="true"
              aria-controls="desktop-services-menu"
              aria-current={isServicesActive ? "page" : undefined}
              className={navLinkClass(isServicesActive || servicesOpen)}
            >
              <span>Services</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-150 ${
                  servicesOpen
                    ? "rotate-180 text-[#0768C7]"
                    : isServicesActive
                    ? "text-[#0768C7]"
                    : "text-slate-500"
                }`}
              />
              {isServicesActive && (
                <span
                  aria-hidden="true"
                  className="absolute bottom-0 left-3 right-3 h-0.5 bg-[#0768C7] rounded-full"
                />
              )}
            </button>

            {servicesOpen && (
              <div
                id="desktop-services-menu"
                role="region"
                aria-label="Services Directory Menu"
                className="absolute top-full left-1/2 -translate-x-1/2 pt-2 z-50"
              >
                <div className="w-[780px] max-w-[calc(100vw-2rem)] bg-white border border-slate-200 rounded-xl shadow-lg overflow-hidden flex max-h-[calc(100vh-6rem)]">
                  {/* Left Column: 12 Service Categories */}
                  <div className="w-[270px] shrink-0 bg-[#F8FAFC] border-r border-slate-100 p-2 overflow-y-auto">
                    <ul className="space-y-0.5">
                      {servicesCatalog.map((category) => {
                        const isSelected = activeCategory?.id === category.id;
                        const categoryHref = `/services/${category.slug}`;
                        const isCurrentPage = pathname === categoryHref;

                        return (
                          <li key={category.id}>
                            <Link
                              href={categoryHref}
                              aria-current={isCurrentPage ? "page" : undefined}
                              onMouseEnter={() =>
                                setActiveCategoryId(category.id)
                              }
                              onFocus={() => setActiveCategoryId(category.id)}
                              onClick={() => setServicesOpen(false)}
                              className={`flex items-center justify-between gap-2 px-3 py-2 rounded-lg text-left transition-colors ${
                                isSelected
                                  ? "bg-white text-[#0768C7] border border-slate-200 shadow-2xs"
                                  : "text-[#0D2547] border border-transparent hover:bg-white/80 hover:text-[#0768C7]"
                              }`}
                            >
                              <div className="min-w-0 flex items-center gap-2">
                                <span
                                  className={`text-[11px] font-bold tabular-nums shrink-0 ${
                                    isSelected
                                      ? "text-[#0768C7]"
                                      : "text-slate-400"
                                  }`}
                                >
                                  {category.categoryNumber}
                                </span>
                                <span className="text-[13px] font-semibold truncate">
                                  {category.title}
                                </span>
                              </div>
                              <div className="flex items-center gap-1 shrink-0">
                                {category.comingSoon && (
                                  <span className="px-1.5 py-0.5 rounded text-[9px] font-bold uppercase tracking-wide bg-[#E8F2FC] text-[#0768C7]">
                                    Soon
                                  </span>
                                )}
                                <ChevronRight
                                  className={`w-3.5 h-3.5 transition-colors ${
                                    isSelected
                                      ? "text-[#0768C7]"
                                      : "text-slate-400"
                                  }`}
                                />
                              </div>
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  </div>

                  {/* Right Column: Active Category Nested Sub-Services */}
                  {activeCategory && (
                    <div className="flex-1 p-5 flex flex-col justify-between bg-white min-w-0 overflow-y-auto">
                      <div>
                        <div className="pb-3.5 mb-3.5 border-b border-slate-100">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="text-xs font-bold uppercase tracking-wider text-[#0768C7]">
                              Category {activeCategory.categoryNumber}
                            </span>
                            {activeCategory.comingSoon && (
                              <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wide bg-[#E8F2FC] text-[#0768C7] border border-[#0768C7]/20">
                                Coming Soon
                              </span>
                            )}
                          </div>
                          <h3 className="text-lg font-bold text-[#0D2547] mt-0.5">
                            {activeCategory.title}
                          </h3>
                          <p className="text-xs text-slate-600 mt-1 line-clamp-1">
                            {activeCategory.tagline}
                          </p>
                        </div>

                        <div className="grid grid-cols-2 gap-1.5">
                          {activeCategory.subServices.map((sub) => (
                            <Link
                              key={sub.id}
                              href={`/services/${activeCategory.slug}#nested-services`}
                              onClick={() => setServicesOpen(false)}
                              className="group flex items-center justify-between gap-2 px-3 py-2 rounded-lg border border-slate-100 hover:border-[#0768C7]/35 hover:bg-[#F4F7FB] transition-colors"
                            >
                              <span className="text-xs font-medium text-[#0D2547] group-hover:text-[#0768C7] truncate">
                                {sub.title}
                              </span>
                              {sub.comingSoon && (
                                <span className="px-1.5 py-0.5 rounded text-[9px] font-bold uppercase tracking-wide bg-[#E8F2FC] text-[#0768C7] shrink-0">
                                  Coming Soon
                                </span>
                              )}
                            </Link>
                          ))}
                        </div>
                      </div>

                      <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between gap-3 flex-wrap">
                        <Link
                          href={`/services/${activeCategory.slug}`}
                          onClick={() => setServicesOpen(false)}
                          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0768C7] hover:text-[#0553A1] transition-colors"
                        >
                          <span>Explore {activeCategory.title}</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                        <Link
                          href="/services"
                          onClick={() => setServicesOpen(false)}
                          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0D2547] hover:text-[#0768C7] transition-colors"
                        >
                          <span>All Services Directory</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          {TRAILING_NAV_LINKS.map((item) => {
            const active =
              pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={navLinkClass(active)}
              >
                <span>{item.label}</span>
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute bottom-0 left-3 right-3 h-0.5 bg-[#0768C7] rounded-full"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden lg:flex items-center shrink-0">
          <Button asChild size="sm" className="px-5">
            <Link href="/book" className="flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              <span>Book a Service</span>
            </Link>
          </Button>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          className="lg:hidden text-[#0D2547] min-h-[44px] min-w-[44px] inline-flex items-center justify-center p-2 rounded-lg hover:bg-[#F4F7FB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0768C7]"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-label={
            mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"
          }
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-navigation-drawer"
        >
          {mobileMenuOpen ? (
            <X className="w-6 h-6" />
          ) : (
            <Menu className="w-6 h-6" />
          )}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-navigation-drawer"
          className="fixed inset-x-0 top-16 sm:top-[72px] bottom-0 bg-white z-40 lg:hidden overflow-y-auto overflow-x-clip border-t border-slate-200 text-[#0D2547]"
        >
          <nav
            aria-label="Mobile Navigation"
            className="container mx-auto px-4 py-5 flex flex-col gap-2 max-w-full"
          >
            <Link
              href="/"
              aria-current={pathname === "/" ? "page" : undefined}
              onClick={() => setMobileMenuOpen(false)}
              className={`min-h-[44px] flex items-center p-3 rounded-lg text-base font-bold transition-colors ${
                pathname === "/"
                  ? "bg-[#E8F2FC] text-[#0768C7]"
                  : "text-[#0D2547] hover:bg-[#F4F7FB]"
              }`}
            >
              Home
            </Link>

            {/* Mobile Nested Services Accordion */}
            <div className="rounded-lg border border-slate-200 bg-white overflow-hidden">
              <button
                type="button"
                onClick={() => setMobileServicesOpen((prev) => !prev)}
                aria-expanded={mobileServicesOpen}
                className={`min-h-[44px] flex items-center justify-between w-full p-3 text-base font-bold transition-colors ${
                  isServicesActive
                    ? "bg-[#E8F2FC]/60 text-[#0768C7]"
                    : "text-[#0D2547] hover:bg-[#F4F7FB]"
                }`}
              >
                <span>Services</span>
                <ChevronDown
                  className={`w-5 h-5 transition-transform shrink-0 ${
                    mobileServicesOpen ? "rotate-180 text-[#0768C7]" : ""
                  }`}
                />
              </button>

              {mobileServicesOpen && (
                <div className="border-t border-slate-200 bg-[#F8FAFC] p-2.5 flex flex-col gap-2">
                  {servicesCatalog.map((category) => {
                    const isExpanded = expandedMobileCatId === category.id;
                    const categoryHref = `/services/${category.slug}`;
                    const isCatActive = pathname === categoryHref;

                    return (
                      <div
                        key={category.id}
                        className="rounded-lg border border-slate-200 bg-white overflow-hidden"
                      >
                        <button
                          type="button"
                          onClick={() =>
                            setExpandedMobileCatId((prev) =>
                              prev === category.id ? null : category.id
                            )
                          }
                          aria-expanded={isExpanded}
                          className="w-full min-h-[44px] flex items-center justify-between gap-2 p-3 text-left hover:bg-[#F4F7FB] transition-colors"
                        >
                          <div className="min-w-0 flex items-center gap-2 flex-wrap">
                            <span className="text-xs font-bold text-[#0768C7] tabular-nums shrink-0">
                              {category.categoryNumber}
                            </span>
                            <span
                              className={`text-sm font-bold break-words ${
                                isCatActive
                                  ? "text-[#0768C7]"
                                  : "text-[#0D2547]"
                              }`}
                            >
                              {category.title}
                            </span>
                            {category.comingSoon && (
                              <span className="px-1.5 py-0.5 rounded text-[10px] font-bold uppercase bg-[#E8F2FC] text-[#0768C7]">
                                Coming Soon
                              </span>
                            )}
                          </div>
                          <ChevronDown
                            className={`w-4 h-4 text-slate-500 shrink-0 transition-transform ${
                              isExpanded ? "rotate-180 text-[#0768C7]" : ""
                            }`}
                          />
                        </button>

                        {isExpanded && (
                          <div className="border-t border-slate-100 p-3 bg-white flex flex-col gap-2">
                            <p className="text-xs text-slate-600 leading-relaxed">
                              {category.tagline}
                            </p>
                            <div className="grid grid-cols-1 gap-1.5">
                              {category.subServices.map((sub) => (
                                <Link
                                  key={sub.id}
                                  href={`${categoryHref}#nested-services`}
                                  onClick={() => {
                                    setMobileMenuOpen(false);
                                    setMobileServicesOpen(false);
                                  }}
                                  className="min-h-[44px] flex items-center justify-between gap-2 p-3 rounded-md bg-[#F4F7FB] text-sm font-medium text-[#0D2547] hover:text-[#0768C7] min-w-0"
                                >
                                  <span className="min-w-0 break-words">{sub.title}</span>
                                  {sub.comingSoon && (
                                    <span className="px-1.5 py-0.5 rounded text-[9px] font-bold uppercase bg-[#E8F2FC] text-[#0768C7] shrink-0">
                                      Coming Soon
                                    </span>
                                  )}
                                </Link>
                              ))}
                            </div>
                            <Link
                              href={categoryHref}
                              aria-current={isCatActive ? "page" : undefined}
                              onClick={() => {
                                setMobileMenuOpen(false);
                                setMobileServicesOpen(false);
                              }}
                              className="min-h-[44px] px-3 py-2 rounded-md hover:bg-[#F4F7FB] inline-flex items-center gap-1.5 text-sm font-bold text-[#0768C7] hover:text-[#0553A1] transition-colors"
                            >
                              <span>Explore {category.title}</span>
                              <ArrowRight className="w-4 h-4 shrink-0" />
                            </Link>
                          </div>
                        )}
                      </div>
                    );
                  })}

                  <Link
                    href="/services"
                    aria-current={pathname === "/services" ? "page" : undefined}
                    onClick={() => {
                      setMobileMenuOpen(false);
                      setMobileServicesOpen(false);
                    }}
                    className="mt-1 min-h-[44px] p-3 rounded-lg bg-[#0D2547] text-white text-sm font-bold inline-flex items-center justify-between"
                  >
                    <span>All Services Directory</span>
                    <ArrowRight className="w-4 h-4 shrink-0" />
                  </Link>
                </div>
              )}
            </div>

            {TRAILING_NAV_LINKS.map((item) => {
              const active =
                pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`min-h-[44px] flex items-center p-3 rounded-lg text-base font-bold transition-colors ${
                    active
                      ? "bg-[#E8F2FC] text-[#0768C7]"
                      : "text-[#0D2547] hover:bg-[#F4F7FB]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}

            <div className="mt-4 pt-4 border-t border-slate-200">
              <Button asChild className="w-full min-h-[48px] py-3 text-base rounded-xl">
                <Link
                  href="/book"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-center gap-2"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Book a Service</span>
                </Link>
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
