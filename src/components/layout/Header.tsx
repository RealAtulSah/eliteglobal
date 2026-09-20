"use client";

import * as React from "react"
import Link from "next/link"
import { motion, AnimatePresence } from "framer-motion"
import { Menu, X, ChevronDown, Phone, Mail } from "lucide-react"
import { Button } from "@/components/ui/Button"

const services = [
  { name: "Hardware Support", href: "/services/hardware-support" },
  { name: "Software Support", href: "/services/software-support" },
  { name: "Network Management", href: "/services/network-management" },
  { name: "Cloud Services", href: "/services/cloud-services" },
  { name: "Cybersecurity", href: "/services/cybersecurity" },
  { name: "Managed IT Services", href: "/services/managed-it-services" },
  { name: "Remote Support", href: "/services/remote-support" },
  { name: "On-site Support", href: "/services/on-site-support" },
]

export function Header() {
  const [isScrolled, setIsScrolled] = React.useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false)
  const [servicesOpen, setServicesOpen] = React.useState(false)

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
      {/* Top Bar for Contact Info (Hides on scroll) */}
      <div className={`container mx-auto px-4 md:px-6 transition-all duration-300 overflow-hidden hidden lg:block ${isScrolled ? "h-0 opacity-0 mb-0" : "h-6 opacity-100 mb-2"}`}>
        <div className="flex justify-end items-center gap-6">
          <a href="tel:+1234567890" className="flex items-center gap-1.5 text-xs text-white/80 hover:text-white transition-colors font-medium tracking-wide">
            <Phone className="w-3.5 h-3.5" /> +1 (800) 123-4567
          </a>
          <a href="mailto:sales@hyphenet.net" className="flex items-center gap-1.5 text-xs text-white/80 hover:text-white transition-colors font-medium tracking-wide">
            <Mail className="w-3.5 h-3.5" /> sales@hyphenet.net
          </a>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-6">
        <div className="bg-black/30 backdrop-blur-xl rounded-[2rem] px-6 py-2.5 flex items-center justify-between shadow-2xl">
          <Link href="/" className="flex items-center gap-2 z-50">
            <span className="text-xl md:text-2xl font-bold tracking-tight text-white">
              Elite Global <span className="text-[#F97316]">IT Services</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-3">
            <Link href="/" className="px-5 py-2 bg-white text-gray-900 rounded-full text-xs font-bold tracking-wider uppercase hover:bg-gray-100 transition-colors shadow-sm">
              Home
            </Link>
            
            {/* Mega Menu Dropdown */}
            <div 
              className="relative group"
              onMouseEnter={() => setServicesOpen(true)}
              onMouseLeave={() => setServicesOpen(false)}
            >
              <button className="flex items-center gap-1 px-5 py-2 bg-white text-gray-900 rounded-full text-xs font-bold tracking-wider uppercase hover:bg-gray-100 transition-colors shadow-sm">
                Services <ChevronDown className={`w-3 h-3 transition-transform ${servicesOpen ? "rotate-180" : ""}`} />
              </button>
              
              <AnimatePresence>
                {servicesOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.2 }}
                    className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-[400px] bg-[#0f172a] border border-white/10 rounded-xl shadow-2xl overflow-hidden"
                  >
                    <div className="p-4 grid grid-cols-2 gap-2">
                      {services.map((service) => (
                        <Link
                          key={service.name}
                          href={service.href}
                          className="px-4 py-3 rounded-lg hover:bg-white/5 text-sm text-white/80 hover:text-white transition-colors block"
                        >
                          {service.name}
                        </Link>
                      ))}
                    </div>
                    <div className="bg-[#1e293b] p-4 text-center">
                      <Link href="/services" className="text-sm font-medium text-primary hover:text-primary-hover flex justify-center items-center gap-1">
                        View All Services
                      </Link>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Link href="/pricing" className="px-5 py-2 bg-white text-gray-900 rounded-full text-xs font-bold tracking-wider uppercase hover:bg-gray-100 transition-colors shadow-sm">
              Pricing
            </Link>
            <Link href="/case-studies" className="px-5 py-2 bg-white text-gray-900 rounded-full text-xs font-bold tracking-wider uppercase hover:bg-gray-100 transition-colors shadow-sm">
              Case Studies
            </Link>
            <Link href="/about" className="px-5 py-2 bg-white text-gray-900 rounded-full text-xs font-bold tracking-wider uppercase hover:bg-gray-100 transition-colors shadow-sm">
              About
            </Link>
            <Link href="/contact" className="px-5 py-2 bg-white text-gray-900 rounded-full text-xs font-bold tracking-wider uppercase hover:bg-gray-100 transition-colors shadow-sm">
              Contact
            </Link>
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
            className="lg:hidden z-50 text-white"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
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
            className="fixed inset-0 bg-[#0B1220] z-40 lg:hidden overflow-y-auto pt-24 pb-10"
          >
            <div className="container mx-auto px-4 flex flex-col gap-6">
              <Link href="/" onClick={() => setMobileMenuOpen(false)} className="text-2xl font-semibold text-white">Home</Link>
              <Link href="/about" onClick={() => setMobileMenuOpen(false)} className="text-2xl font-semibold text-white">About</Link>
              
              <div className="flex flex-col gap-3">
                <div className="text-2xl font-semibold text-white/50">Services</div>
                <div className="pl-4 flex flex-col gap-3 border-l border-white/10">
                  {services.map((service) => (
                    <Link
                      key={service.name}
                      href={service.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="text-lg text-white/80"
                    >
                      {service.name}
                    </Link>
                  ))}
                  <Link href="/services" onClick={() => setMobileMenuOpen(false)} className="text-lg text-primary">
                    View All Services
                  </Link>
                </div>
              </div>
              
              <Link href="/pricing" onClick={() => setMobileMenuOpen(false)} className="text-2xl font-semibold text-white">Pricing</Link>
              <Link href="/case-studies" onClick={() => setMobileMenuOpen(false)} className="text-2xl font-semibold text-white">Case Studies</Link>
              <Link href="/contact" onClick={() => setMobileMenuOpen(false)} className="text-2xl font-semibold text-white">Contact</Link>
              
              <div className="mt-6 pt-6 border-t border-white/10 flex flex-col gap-4">
                <Button asChild size="lg" className="w-full">
                  <Link href="/book" onClick={() => setMobileMenuOpen(false)}>Get Support Now</Link>
                </Button>
                <div className="flex flex-col gap-2">
                  <a href="tel:+1234567890" className="flex items-center gap-2 text-white/70">
                    <Phone className="w-4 h-4" /> +1 (800) 123-4567
                  </a>
                  <a href="mailto:sales@hyphenet.net" className="flex items-center gap-2 text-white/70">
                    <Mail className="w-4 h-4" /> sales@hyphenet.net
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
