"use client";

import * as React from "react"
import Link from "next/link"
import Image from "next/image"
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
  Building2, 
  Headphones, 
  MapPin, 
  ArrowRight,
  Globe 
} from "lucide-react"
import { Button } from "@/components/ui/Button"

const services = [
  { 
    name: "Hardware Support", 
    href: "/services/hardware-support",
    desc: "Diagnostics, repairs & device lifecycle",
    icon: Cpu,
  },
  { 
    name: "Software Support", 
    href: "/services/software-support",
    desc: "OS, enterprise apps & license setup",
    icon: Code2,
  },
  { 
    name: "Network Management", 
    href: "/services/network-management",
    desc: "Routing, firewalls & uptime monitoring",
    icon: Server,
  },
  { 
    name: "Cloud Services", 
    href: "/services/cloud-services",
    desc: "Cloud migration, AWS/Azure & backups",
    icon: Cloud,
  },
  { 
    name: "Cybersecurity", 
    href: "/services/cybersecurity",
    desc: "Threat defense, audits & data protection",
    icon: Shield,
  },
  { 
    name: "Managed IT Services", 
    href: "/services/managed-it-services",
    desc: "24/7 proactive monitoring & SLA care",
    icon: Building2,
  },
  { 
    name: "Remote Support", 
    href: "/services/remote-support",
    desc: "Instant live helpdesk troubleshooting",
    icon: Headphones,
  },
  { 
    name: "On-site Support", 
    href: "/services/on-site-support",
    desc: "Certified engineers at your facility",
    icon: MapPin,
  },
  { 
    name: "Web Design & Dev", 
    href: "/services/web-design-and-development",
    desc: "Custom modern websites, UI/UX & apps",
    icon: Globe,
  },
]

interface NavItemProps {
  children: React.ReactNode
  className?: string
}

function NavItem({ children, className = "" }: NavItemProps) {
  return (
    <motion.div
      whileHover={{ scale: 1.16, y: -5 }}
      whileTap={{ scale: 0.95, y: 0 }}
      transition={{
        type: "spring",
        mass: 0.1,
        stiffness: 150,
        damping: 12,
      }}
      className={`relative inline-flex items-center justify-center hover:z-20 ${className}`}
      style={{ transformOrigin: "center bottom" }}
    >
      {children}
    </motion.div>
  )
}

export function Header() {
  const [isScrolled, setIsScrolled] = React.useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false)
  const [servicesOpen, setServicesOpen] = React.useState(false)
  const [mobileServicesOpen, setMobileServicesOpen] = React.useState(false)

  React.useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? "pt-2" : "pt-4"
      }`}
    >

      <div className="container mx-auto px-4 md:px-6">
        <div className="bg-black/30 backdrop-blur-xl rounded-[2rem] px-6 py-2.5 flex items-center justify-between shadow-2xl">
          <Link href="/" aria-label="Elite Global Homepage" className="flex items-center gap-2 z-50">
            <Image
              src="/images/elite-global-logo.webp"
              alt="Elite Global"
              width={220}
              height={68}
              priority
              className="h-9 sm:h-10 md:h-11 w-auto object-contain hover:opacity-90 transition-opacity"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-3 py-1">
            <NavItem>
              <Link href="/" className="px-5 py-2 bg-white text-gray-900 rounded-full text-xs font-bold tracking-wider uppercase hover:bg-gray-100 transition-colors shadow-sm whitespace-nowrap block">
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
                  aria-expanded={servicesOpen}
                  aria-haspopup="true"
                  aria-label="Toggle Services Menu"
                  className="flex items-center gap-1.5 px-5 py-2 bg-white text-gray-900 rounded-full text-xs font-bold tracking-wider uppercase hover:bg-gray-100 transition-colors shadow-sm whitespace-nowrap"
                >
                  Services <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${servicesOpen ? "rotate-180 text-[#FF7A00]" : "text-gray-600"}`} />
                </button>
              </NavItem>
              
              <AnimatePresence>
                {servicesOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 12, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.98 }}
                    transition={{ duration: 0.2, ease: "easeOut" }}
                    className="absolute top-full left-1/2 -translate-x-1/2 pt-3 w-[680px] max-w-[calc(100vw-32px)] z-50 pointer-events-auto"
                  >
                    {/* Invisible Safe Hover Bridge */}
                    <div className="absolute top-0 left-0 right-0 h-4" />

                    {/* Top Pointer Caret */}
                    <div className="absolute top-1.5 left-1/2 -translate-x-1/2 w-3.5 h-3.5 bg-white border-t border-l border-gray-200 rotate-45 z-20 shadow-[-2px_-2px_4px_rgba(0,0,0,0.04)]" />

                    {/* Dropdown Container */}
                    <div className="relative bg-white/98 backdrop-blur-2xl border border-gray-200/90 rounded-2xl shadow-[0_20px_60px_-15px_rgba(0,0,0,0.25),0_0_20px_rgba(0,0,0,0.06)] overflow-hidden ring-1 ring-black/[0.04] z-10">
                      
                      {/* Top Cyber Accent Line */}
                      <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-[#FF7A00] to-transparent" />

                      {/* Header Meta Row */}
                      <div className="px-5 py-3 border-b border-gray-100 flex items-center justify-between bg-gray-50/70">
                        <div className="flex items-center gap-2">
                          <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FF7A00] opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#FF7A00]"></span>
                          </span>
                          <span className="text-[11px] font-bold tracking-widest text-[#FF7A00] uppercase">
                            Enterprise IT Solutions
                          </span>
                        </div>
                        <span className="text-[11px] text-gray-500 font-medium">
                          9 Core Specialized Services
                        </span>
                      </div>

                      {/* Services Grid (2 Columns) */}
                      <div className="p-3 grid grid-cols-2 gap-2">
                        {services.map((service) => {
                          const IconComponent = service.icon
                          return (
                            <Link
                              key={service.name}
                              href={service.href}
                              onClick={() => setServicesOpen(false)}
                              className="group relative flex items-start gap-3 p-2.5 rounded-xl border border-transparent hover:border-orange-500/20 hover:bg-orange-50/40 transition-all duration-200"
                            >
                              {/* Glowing Icon Badge */}
                              <div className="w-9 h-9 rounded-xl bg-orange-50 border border-orange-200/70 text-[#FF7A00] group-hover:bg-[#FF7A00] group-hover:text-white group-hover:border-[#FF7A00] group-hover:scale-105 transition-all duration-200 flex items-center justify-center shrink-0 shadow-xs">
                                <IconComponent className="w-4.5 h-4.5 transition-transform duration-200 group-hover:rotate-6" />
                              </div>

                              {/* Text info */}
                              <div className="flex-1 min-w-0 pr-1">
                                <div className="flex items-center justify-between gap-1">
                                  <span className="text-sm font-bold text-gray-900 group-hover:text-[#FF7A00] transition-colors truncate">
                                    {service.name}
                                  </span>
                                  <ChevronRight className="w-3.5 h-3.5 text-gray-300 group-hover:text-[#FF7A00] opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 shrink-0" />
                                </div>
                                <p className="text-[11px] text-gray-500 group-hover:text-gray-700 transition-colors mt-0.5 line-clamp-1 leading-relaxed">
                                  {service.desc}
                                </p>
                              </div>
                            </Link>
                          )
                        })}
                      </div>

                      {/* Bottom Bar */}
                      <div className="px-5 py-3 bg-gray-50/90 border-t border-gray-100 flex items-center justify-between">
                        <div className="flex items-center gap-1.5 text-xs text-gray-600">
                          <span>Need customized architecture?</span>
                          <Link 
                            href="/book" 
                            onClick={() => setServicesOpen(false)}
                            className="text-[#FF7A00] hover:text-[#E86C14] font-bold hover:underline transition-colors"
                          >
                            Book consultation
                          </Link>
                        </div>
                        <Link
                          href="/services"
                          onClick={() => setServicesOpen(false)}
                          className="group/link inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-gray-900 hover:bg-[#FF7A00] text-xs font-semibold text-white transition-all shadow-sm"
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

            <NavItem>
              <Link href="/pricing" className="px-5 py-2 bg-white text-gray-900 rounded-full text-xs font-bold tracking-wider uppercase hover:bg-gray-100 transition-colors shadow-sm whitespace-nowrap block">
                Pricing
              </Link>
            </NavItem>

            <NavItem>
              <Link href="/case-studies" className="px-5 py-2 bg-white text-gray-900 rounded-full text-xs font-bold tracking-wider uppercase hover:bg-gray-100 transition-colors shadow-sm whitespace-nowrap block">
                Case Studies
              </Link>
            </NavItem>

            <NavItem>
              <Link href="/about" className="px-5 py-2 bg-white text-gray-900 rounded-full text-xs font-bold tracking-wider uppercase hover:bg-gray-100 transition-colors shadow-sm whitespace-nowrap block">
                About
              </Link>
            </NavItem>

            <NavItem>
              <Link href="/contact" className="px-5 py-2 bg-white text-gray-900 rounded-full text-xs font-bold tracking-wider uppercase hover:bg-gray-100 transition-colors shadow-sm whitespace-nowrap block">
                Contact
              </Link>
            </NavItem>
          </nav>

          {/* Desktop Right Actions */}
          <div className="hidden lg:flex items-center gap-4">
            <Button asChild className="rounded-full px-6 shadow-[0_0_15px_rgba(232,108,20,0.3)] text-xs font-bold tracking-wider uppercase">
              <Link href="/book" className="flex items-center gap-2">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
                Book a Service
              </Link>
            </Button>
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            className="lg:hidden z-50 text-white p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FF7A00]"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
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
            className="fixed inset-0 bg-white z-40 lg:hidden overflow-y-auto pt-28 pb-10"
          >
            <div className="container mx-auto px-4 flex flex-col gap-6">
              <Link href="/" onClick={() => setMobileMenuOpen(false)} className="text-lg font-bold text-gray-900 hover:text-orange-500 transition-colors">Home</Link>
              <Link href="/about" onClick={() => setMobileMenuOpen(false)} className="text-lg font-bold text-gray-900 hover:text-orange-500 transition-colors">About</Link>
              
              <div className="flex flex-col gap-3">
                <button 
                  onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
                  className="flex items-center justify-between w-full text-lg font-bold text-gray-900 hover:text-orange-500 transition-colors"
                >
                  <span>Services</span>
                  <ChevronDown className={`w-6 h-6 transition-transform ${mobileServicesOpen ? "rotate-180" : ""}`} />
                </button>
                <AnimatePresence>
                  {mobileServicesOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="pl-4 flex flex-col gap-3 border-l-2 border-orange-200 mt-1 pb-2">
                        {services.map((service) => {
                          const IconComponent = service.icon
                          return (
                            <Link
                              key={service.name}
                              href={service.href}
                              onClick={() => {
                                setMobileMenuOpen(false);
                                setMobileServicesOpen(false);
                              }}
                              className="group flex items-center gap-3 py-1.5 transition-colors"
                            >
                              <div className="w-8 h-8 rounded-lg bg-orange-50 border border-orange-200 text-orange-500 flex items-center justify-center shrink-0 group-hover:bg-orange-100 transition-colors">
                                <IconComponent className="w-4 h-4" />
                              </div>
                              <div>
                                <div className="text-sm font-bold text-gray-800 group-hover:text-orange-600 transition-colors">{service.name}</div>
                                <div className="text-[11px] text-gray-500">{service.desc}</div>
                              </div>
                            </Link>
                          )
                        })}
                        <Link 
                          href="/services" 
                          onClick={() => {
                            setMobileMenuOpen(false);
                            setMobileServicesOpen(false);
                          }} 
                          className="text-sm text-orange-600 font-bold pt-2 flex items-center gap-1.5 hover:text-orange-700 transition-colors"
                        >
                          <span>View All Services</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
              
              <Link href="/pricing" onClick={() => setMobileMenuOpen(false)} className="text-lg font-bold text-gray-900 hover:text-orange-500 transition-colors">Pricing</Link>
              <Link href="/case-studies" onClick={() => setMobileMenuOpen(false)} className="text-lg font-bold text-gray-900 hover:text-orange-500 transition-colors">Case Studies</Link>
              <Link href="/contact" onClick={() => setMobileMenuOpen(false)} className="text-lg font-bold text-gray-900 hover:text-orange-500 transition-colors">Contact</Link>
              
              <div className="mt-4 pt-6 border-t border-gray-200 flex flex-col gap-4">
                <Button asChild className="w-full bg-orange-500 hover:bg-orange-600 text-white font-bold py-6 text-lg rounded-xl shadow-lg shadow-orange-500/20">
                  <Link href="/book" onClick={() => setMobileMenuOpen(false)}>Get Support Now</Link>
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
