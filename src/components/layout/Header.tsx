"use client";

import * as React from "react"
import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import {
  Menu,
  X,
  ChevronDown,
  ChevronRight,
  Cpu,
  Code2,
  Server,
  Cloud,
  Shield,
  ShieldCheck,
  Building2,
  Headphones,
  ArrowRight,
  Globe,
  Network,
  HardDrive,
  Database,
  Laptop,
  Monitor,
  Package,
  Printer,
  Briefcase,
  Layers,
  Wrench,
  Wifi,
  Settings,
  TrendingUp,
  Calendar,
  type LucideIcon,
} from "lucide-react"
import { Button } from "@/components/ui/Button"
import { servicesCatalog } from "@/data/servicesCatalog"

const ICON_MAP: Record<string, LucideIcon> = {
  Headphones,
  Network,
  Wifi,
  Server,
  HardDrive,
  Database,
  Cloud,
  Shield,
  ShieldCheck,
  Building2,
  Cpu,
  Laptop,
  Monitor,
  Package,
  Printer,
  Globe,
  Code2,
  Briefcase,
  TrendingUp,
  Layers,
  Wrench,
  Settings,
}

const SLUG_ICON_FALLBACK: Record<string, LucideIcon> = {
  "managed-it-services": Headphones,
  "network-management": Network,
  "server-and-storage": Server,
  "cloud-services": Cloud,
  "cybersecurity": Shield,
  "it-infrastructure-projects": Building2,
  "hardware-solutions": Cpu,
  "it-equipment-rental": Laptop,
  "peripherals-and-accessories": Package,
  "printer-solution": Printer,
  "web-design-and-development": Globe,
  "business-consulting": Briefcase,
}

function getCategoryIcon(iconName: string, slug: string): LucideIcon {
  if (iconName && ICON_MAP[iconName]) {
    return ICON_MAP[iconName]
  }
  return SLUG_ICON_FALLBACK[slug] ?? Layers
}

interface NavItemProps {
  children: React.ReactNode
  className?: string
}

function NavItem({ children, className = "" }: NavItemProps) {
  return (
    <motion.div
      whileHover={{ scale: 1.06, y: -2 }}
      whileTap={{ scale: 0.96, y: 0 }}
      transition={{
        type: "spring",
        mass: 0.12,
        stiffness: 180,
        damping: 14,
      }}
      className={`relative inline-flex items-center justify-center hover:z-20 ${className}`}
      style={{ transformOrigin: "center bottom" }}
    >
      {children}
    </motion.div>
  )
}

const NAV_LINKS = [
  { href: "/pricing", label: "Pricing" },
  { href: "/case-studies", label: "Case Studies" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
]

export function Header() {
  const pathname = usePathname()
  const [isScrolled, setIsScrolled] = React.useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false)
  const [servicesOpen, setServicesOpen] = React.useState(false)
  const [mobileServicesOpen, setMobileServicesOpen] = React.useState(false)

  React.useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setServicesOpen(false)
        setMobileMenuOpen(false)
      }
    }
    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [])

  const isServicesActive = pathname === "/services" || pathname.startsWith("/services/")

  const navLinkClass = (active: boolean) =>
    `px-4 py-2 rounded-full text-xs font-bold tracking-wider uppercase transition-colors whitespace-nowrap block ${
      active
        ? "bg-[#E8F2FC] text-[#0768C7] ring-1 ring-[#0768C7]/25"
        : "text-[#0D2547] hover:bg-[#F4F7FB] hover:text-[#0768C7]"
    }`

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? "pt-2" : "pt-4"
      }`}
    >
      <div className="container mx-auto px-4 md:px-6">
        <div className="bg-white/95 backdrop-blur-xl border border-slate-200/90 rounded-[2rem] px-5 sm:px-6 py-2 flex items-center justify-between shadow-[0_10px_32px_-8px_rgba(13,37,71,0.12)] text-[#0D2547]">
          <Link href="/" aria-label="Elite Global Homepage" className="flex items-center gap-2 z-50 shrink-0">
            <Image
              src="/images/elite-global-brand-logo.png"
              alt="Elite Global IT Support"
              width={500}
              height={409}
              priority
              className="h-11 sm:h-12 w-auto object-contain hover:opacity-90 transition-opacity"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Main Navigation" className="hidden lg:flex items-center gap-1.5 py-1">
            <NavItem>
              <Link
                href="/"
                aria-current={pathname === "/" ? "page" : undefined}
                className={navLinkClass(pathname === "/")}
              >
                Home
              </Link>
            </NavItem>

            {/* Mega Menu Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setServicesOpen(true)}
              onMouseLeave={() => setServicesOpen(false)}
            >
              <NavItem>
                <button
                  type="button"
                  onClick={() => setServicesOpen((prev) => !prev)}
                  aria-expanded={servicesOpen}
                  aria-haspopup="true"
                  aria-current={isServicesActive ? "page" : undefined}
                  aria-label="Toggle Services Menu"
                  className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold tracking-wider uppercase transition-colors whitespace-nowrap ${
                    isServicesActive
                      ? "bg-[#E8F2FC] text-[#0768C7] ring-1 ring-[#0768C7]/25"
                      : "text-[#0D2547] hover:bg-[#F4F7FB] hover:text-[#0768C7]"
                  }`}
                >
                  Services
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform duration-200 ${
                      servicesOpen ? "rotate-180 text-[#0768C7]" : "text-slate-500"
                    }`}
                  />
                </button>
              </NavItem>

              <AnimatePresence>
                {servicesOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 12, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.98 }}
                    transition={{ duration: 0.2, ease: "easeOut" }}
                    className="absolute top-full left-1/2 -translate-x-1/2 pt-3 w-[920px] max-w-[calc(100vw-32px)] z-50 pointer-events-auto"
                  >
                    {/* Invisible Safe Hover Bridge */}
                    <div className="absolute top-0 left-0 right-0 h-4" />

                    {/* Top Pointer Caret */}
                    <div className="absolute top-1.5 left-1/2 -translate-x-1/2 w-3.5 h-3.5 bg-white border-t border-l border-slate-200 rotate-45 z-20 shadow-[-2px_-2px_4px_rgba(13,37,71,0.04)]" />

                    {/* Dropdown Container */}
                    <div className="relative bg-white/98 backdrop-blur-2xl border border-slate-200 rounded-2xl shadow-[0_24px_60px_-15px_rgba(13,37,71,0.2)] overflow-hidden ring-1 ring-[#0D2547]/[0.04] z-10 max-h-[calc(100vh-110px)] flex flex-col">
                      {/* Top Brand Accent Line */}
                      <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-[#0768C7] to-transparent shrink-0" />

                      {/* Header Meta Row */}
                      <div className="px-5 py-3 border-b border-slate-100 flex items-center justify-between bg-[#F4F7FB] shrink-0">
                        <div className="flex items-center gap-2">
                          <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#0768C7] opacity-75" />
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#0768C7]" />
                          </span>
                          <span className="text-[11px] font-bold tracking-widest text-[#0768C7] uppercase">
                            Enterprise IT Solutions
                          </span>
                        </div>
                        <span className="text-[11px] text-slate-600 font-medium">
                          {servicesCatalog.length} Core Service Categories
                        </span>
                      </div>

                      {/* Services Grid (3 Columns for all 12 categories) */}
                      <div className="p-3.5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2.5 overflow-y-auto">
                        {servicesCatalog.map((category) => {
                          const IconComponent = getCategoryIcon(category.iconName, category.slug)
                          const categoryHref = `/services/${category.slug}`
                          const isCatActive = pathname === categoryHref
                          const previewSubs = category.subServices.slice(0, 3)
                          const remainingCount = Math.max(0, category.subServices.length - previewSubs.length)

                          return (
                            <Link
                              key={category.id}
                              href={categoryHref}
                              aria-current={isCatActive ? "page" : undefined}
                              onClick={() => setServicesOpen(false)}
                              className={`group relative flex flex-col gap-2 p-3 rounded-xl border transition-all duration-200 ${
                                isCatActive
                                  ? "border-[#0768C7]/35 bg-[#E8F2FC]/70"
                                  : "border-slate-100 hover:border-[#0768C7]/30 hover:bg-[#F4F7FB]"
                              }`}
                            >
                              <div className="flex items-start gap-2.5">
                                <div className="w-9 h-9 rounded-xl bg-[#E8F2FC] border border-[#0768C7]/20 text-[#0768C7] group-hover:bg-[#0768C7] group-hover:text-white group-hover:border-[#0768C7] transition-all duration-200 flex items-center justify-center shrink-0">
                                  <IconComponent className="w-4 h-4" />
                                </div>

                                <div className="flex-1 min-w-0">
                                  <div className="flex items-center justify-between gap-1.5">
                                    <span className="text-[13px] font-bold text-[#0D2547] group-hover:text-[#0768C7] transition-colors truncate">
                                      {category.title}
                                    </span>
                                    <ChevronRight className="w-3.5 h-3.5 text-slate-300 group-hover:text-[#0768C7] opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 shrink-0" />
                                  </div>
                                  <div className="flex items-center gap-1.5 mt-0.5 flex-wrap">
                                    <span className="text-[10px] font-semibold text-slate-500">
                                      {category.subServices.length} services
                                    </span>
                                    {category.comingSoon && (
                                      <span className="inline-flex items-center px-1.5 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wide bg-[#E8F2FC] text-[#0768C7] border border-[#0768C7]/25">
                                        Coming Soon
                                      </span>
                                    )}
                                  </div>
                                </div>
                              </div>

                              {/* Nested sub-service preview pills */}
                              <div className="flex flex-wrap gap-1">
                                {previewSubs.map((sub) => (
                                  <span
                                    key={sub.id}
                                    className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-medium bg-white border border-slate-200/80 text-slate-600 group-hover:border-[#0768C7]/20 group-hover:text-[#0D2547] max-w-[130px] truncate"
                                  >
                                    <span className="truncate">{sub.title}</span>
                                    {sub.comingSoon && (
                                      <span className="text-[8px] font-bold uppercase text-[#0768C7] shrink-0">
                                        Soon
                                      </span>
                                    )}
                                  </span>
                                ))}
                                {remainingCount > 0 && (
                                  <span className="inline-flex items-center px-1.5 py-0.5 rounded-md text-[10px] font-semibold bg-[#E8F2FC]/80 text-[#0768C7]">
                                    +{remainingCount} more
                                  </span>
                                )}
                              </div>
                            </Link>
                          )
                        })}
                      </div>

                      {/* Bottom Bar */}
                      <div className="px-5 py-3 bg-[#F4F7FB] border-t border-slate-200/80 flex items-center justify-between shrink-0">
                        <div className="flex items-center gap-1.5 text-xs text-slate-600">
                          <span>Need customized architecture?</span>
                          <Link
                            href="/book"
                            onClick={() => setServicesOpen(false)}
                            className="text-[#0768C7] hover:text-[#0553A1] font-bold hover:underline transition-colors"
                          >
                            Book consultation
                          </Link>
                        </div>
                        <Link
                          href="/services"
                          onClick={() => setServicesOpen(false)}
                          className="group/link inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#0D2547] hover:bg-[#0768C7] text-xs font-semibold text-white transition-all shadow-sm"
                        >
                          <span>View All Services</span>
                          <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover/link:translate-x-0.5" />
                        </Link>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {NAV_LINKS.map((item) => {
              const active = pathname === item.href || pathname.startsWith(`${item.href}/`)
              return (
                <NavItem key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={navLinkClass(active)}
                  >
                    {item.label}
                  </Link>
                </NavItem>
              )
            })}
          </nav>

          {/* Desktop Right Actions */}
          <div className="hidden lg:flex items-center gap-3">
            <Button asChild className="rounded-full px-5 text-xs font-bold tracking-wider uppercase">
              <Link href="/book" className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                Book a Service
              </Link>
            </Button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            className="lg:hidden z-50 text-[#0D2547] p-2 rounded-lg hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-[#0768C7]"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "100vh" }}
            exit={{ opacity: 0, height: 0 }}
            className="fixed inset-0 bg-white z-40 lg:hidden overflow-y-auto pt-28 pb-10 text-[#0D2547]"
          >
            <nav aria-label="Mobile Navigation" className="container mx-auto px-4 flex flex-col gap-5">
              <Link
                href="/"
                aria-current={pathname === "/" ? "page" : undefined}
                onClick={() => setMobileMenuOpen(false)}
                className={`text-lg font-bold transition-colors ${
                  pathname === "/" ? "text-[#0768C7]" : "text-[#0D2547] hover:text-[#0768C7]"
                }`}
              >
                Home
              </Link>

              <div className="flex flex-col gap-3">
                <button
                  type="button"
                  onClick={() => setMobileServicesOpen((prev) => !prev)}
                  aria-expanded={mobileServicesOpen}
                  className={`flex items-center justify-between w-full text-lg font-bold transition-colors ${
                    isServicesActive ? "text-[#0768C7]" : "text-[#0D2547] hover:text-[#0768C7]"
                  }`}
                >
                  <span>Services ({servicesCatalog.length})</span>
                  <ChevronDown
                    className={`w-5 h-5 transition-transform ${mobileServicesOpen ? "rotate-180 text-[#0768C7]" : ""}`}
                  />
                </button>
                <AnimatePresence>
                  {mobileServicesOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="pl-3 flex flex-col gap-3 border-l-2 border-[#0768C7]/30 mt-1 pb-2">
                        {servicesCatalog.map((category) => {
                          const IconComponent = getCategoryIcon(category.iconName, category.slug)
                          const categoryHref = `/services/${category.slug}`
                          const isCatActive = pathname === categoryHref
                          return (
                            <Link
                              key={category.id}
                              href={categoryHref}
                              aria-current={isCatActive ? "page" : undefined}
                              onClick={() => {
                                setMobileMenuOpen(false)
                                setMobileServicesOpen(false)
                              }}
                              className="group flex flex-col gap-1.5 py-1.5 transition-colors"
                            >
                              <div className="flex items-center gap-3">
                                <div className="w-8 h-8 rounded-lg bg-[#E8F2FC] border border-[#0768C7]/20 text-[#0768C7] flex items-center justify-center shrink-0">
                                  <IconComponent className="w-4 h-4" />
                                </div>
                                <div className="min-w-0 flex-1">
                                  <div className="flex items-center gap-2 flex-wrap">
                                    <span
                                      className={`text-sm font-bold transition-colors ${
                                        isCatActive ? "text-[#0768C7]" : "text-[#0D2547] group-hover:text-[#0768C7]"
                                      }`}
                                    >
                                      {category.title}
                                    </span>
                                    <span className="text-[10px] font-semibold text-slate-500">
                                      ({category.subServices.length})
                                    </span>
                                    {category.comingSoon && (
                                      <span className="inline-flex items-center px-1.5 py-0.5 rounded-full text-[9px] font-bold uppercase bg-[#E8F2FC] text-[#0768C7] border border-[#0768C7]/25">
                                        Coming Soon
                                      </span>
                                    )}
                                  </div>
                                  <div className="text-[11px] text-slate-500 line-clamp-1">
                                    {category.tagline}
                                  </div>
                                </div>
                              </div>
                              <div className="pl-11 flex flex-wrap gap-1">
                                {category.subServices.slice(0, 3).map((sub) => (
                                  <span
                                    key={sub.id}
                                    className="px-2 py-0.5 rounded bg-[#F4F7FB] border border-slate-200 text-[10px] text-slate-600"
                                  >
                                    {sub.title}
                                  </span>
                                ))}
                                {category.subServices.length > 3 && (
                                  <span className="px-1.5 py-0.5 rounded bg-[#E8F2FC] text-[10px] font-semibold text-[#0768C7]">
                                    +{category.subServices.length - 3}
                                  </span>
                                )}
                              </div>
                            </Link>
                          )
                        })}
                        <Link
                          href="/services"
                          aria-current={pathname === "/services" ? "page" : undefined}
                          onClick={() => {
                            setMobileMenuOpen(false)
                            setMobileServicesOpen(false)
                          }}
                          className="text-sm text-[#0768C7] font-bold pt-2 flex items-center gap-1.5 hover:text-[#0553A1] transition-colors"
                        >
                          <span>View All Services</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {NAV_LINKS.map((item) => {
                const active = pathname === item.href || pathname.startsWith(`${item.href}/`)
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`text-lg font-bold transition-colors ${
                      active ? "text-[#0768C7]" : "text-[#0D2547] hover:text-[#0768C7]"
                    }`}
                  >
                    {item.label}
                  </Link>
                )
              })}

              <div className="mt-4 pt-6 border-t border-slate-200 flex flex-col gap-4">
                <Button asChild className="w-full py-6 text-base rounded-xl">
                  <Link href="/book" onClick={() => setMobileMenuOpen(false)}>
                    Get Support Now
                  </Link>
                </Button>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
