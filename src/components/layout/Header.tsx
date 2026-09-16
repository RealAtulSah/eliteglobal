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
        isScrolled ? "bg-[#0B1220]/90 backdrop-blur-md border-b border-white/5 py-3" : "bg-transparent py-5"
      }`}
    >
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 z-50">
            <span className="text-xl md:text-2xl font-bold tracking-tight text-white">
              Assist<span className="text-primary">Global</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            <Link href="/" className="text-sm font-medium text-white/80 hover:text-white transition-colors">
              Home
            </Link>
            <Link href="/about" className="text-sm font-medium text-white/80 hover:text-white transition-colors">
              About
            </Link>
            
            {/* Mega Menu Dropdown */}
            <div 
              className="relative group"
              onMouseEnter={() => setServicesOpen(true)}
              onMouseLeave={() => setServicesOpen(false)}
            >
              <button className="flex items-center gap-1 text-sm font-medium text-white/80 hover:text-white transition-colors py-2">
                Services <ChevronDown className={`w-4 h-4 transition-transform ${servicesOpen ? "rotate-180" : ""}`} />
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

            <Link href="/pricing" className="text-sm font-medium text-white/80 hover:text-white transition-colors">
              Pricing
            </Link>
            <Link href="/case-studies" className="text-sm font-medium text-white/80 hover:text-white transition-colors">
              Case Studies
            </Link>
            <Link href="/contact" className="text-sm font-medium text-white/80 hover:text-white transition-colors">
              Contact
            </Link>
          </nav>

          {/* Desktop Right Actions */}
          <div className="hidden lg:flex items-center gap-4">
            <div className="flex flex-col items-end mr-4">
              <a href="tel:+1234567890" className="flex items-center gap-1 text-xs text-white/70 hover:text-primary transition-colors">
                <Phone className="w-3 h-3" /> +1 (800) 123-4567
              </a>
              <a href="mailto:sales@hyphenet.net" className="flex items-center gap-1 text-xs text-white/70 hover:text-primary transition-colors">
                <Mail className="w-3 h-3" /> sales@hyphenet.net
              </a>
            </div>
            <Button asChild className="shadow-[0_0_15px_rgba(0,163,255,0.3)]">
              <Link href="/book">Get Support Now</Link>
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
