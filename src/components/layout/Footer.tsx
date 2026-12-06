"use client";

import Link from "next/link"
import Image from "next/image"
import { Mail, Phone, MapPin, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/Button"
import { Input } from "@/components/ui/Input"

const FacebookIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
)

const TwitterIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg>
)

const LinkedinIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
)

const InstagramIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
)

export function Footer() {
  return (
    <footer className="bg-[#F4F7FB] pt-20 pb-10 border-t border-slate-200 relative text-[#0D2547]">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-16">
          
          {/* Company Info */}
          <div>
            <Link href="/" aria-label="Elite Global Homepage" className="inline-block mb-5">
              <Image
                src="/images/elite-global-brand-logo.png"
                alt="Elite Global IT Support"
                width={500}
                height={409}
                className="h-14 md:h-16 w-auto object-contain hover:opacity-90 transition-opacity"
              />
            </Link>
            <p className="text-slate-600 mb-6 leading-relaxed text-sm">
              Global IT Support & Managed Services. Empowering businesses with enterprise-grade technology solutions, 24x7.
            </p>
            <div className="flex gap-3">
              <a 
                href="https://facebook.com" 
                target="_blank" 
                rel="noopener noreferrer" 
                aria-label="Elite Global on Facebook" 
                className="w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center text-[#0D2547] hover:bg-[#0768C7] hover:text-white hover:border-[#0768C7] transition-colors shadow-xs"
              >
                <FacebookIcon />
              </a>
              <a 
                href="https://twitter.com" 
                target="_blank" 
                rel="noopener noreferrer" 
                aria-label="Elite Global on Twitter" 
                className="w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center text-[#0D2547] hover:bg-[#0768C7] hover:text-white hover:border-[#0768C7] transition-colors shadow-xs"
              >
                <TwitterIcon />
              </a>
              <a 
                href="https://linkedin.com" 
                target="_blank" 
                rel="noopener noreferrer" 
                aria-label="Elite Global on LinkedIn" 
                className="w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center text-[#0D2547] hover:bg-[#0768C7] hover:text-white hover:border-[#0768C7] transition-colors shadow-xs"
              >
                <LinkedinIcon />
              </a>
              <a 
                href="https://instagram.com" 
                target="_blank" 
                rel="noopener noreferrer" 
                aria-label="Elite Global on Instagram" 
                className="w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center text-[#0D2547] hover:bg-[#0768C7] hover:text-white hover:border-[#0768C7] transition-colors shadow-xs"
              >
                <InstagramIcon />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold text-[#0D2547] mb-6">Quick Links</h3>
            <ul className="space-y-3 text-sm">
              <li><Link href="/about" className="text-slate-600 hover:text-[#0768C7] transition-colors">About Us</Link></li>
              <li><Link href="/services" className="text-slate-600 hover:text-[#0768C7] transition-colors">All Services</Link></li>
              <li><Link href="/pricing" className="text-slate-600 hover:text-[#0768C7] transition-colors">Pricing & Plans</Link></li>
              <li><Link href="/case-studies" className="text-slate-600 hover:text-[#0768C7] transition-colors">Case Studies</Link></li>
              <li><Link href="/book" className="text-slate-600 hover:text-[#0768C7] transition-colors">Book a Service</Link></li>
              <li><Link href="/contact" className="text-slate-600 hover:text-[#0768C7] transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h3 className="text-lg font-semibold text-[#0D2547] mb-6">Contact Us</h3>
            <ul className="space-y-4 text-sm">
              <li className="flex gap-3 text-slate-600">
                <MapPin className="w-5 h-5 text-[#0768C7] shrink-0" />
                <span>123 Tech Avenue, Silicon Valley,<br/>CA 94025, USA</span>
              </li>
              <li className="flex items-center gap-3 text-slate-600">
                <Phone className="w-5 h-5 text-[#0768C7] shrink-0" />
                <a href="tel:+18001234567" className="hover:text-[#0768C7] transition-colors">+1 (800) 123-4567</a>
              </li>
              <li className="flex items-center gap-3 text-slate-600">
                <Mail className="w-5 h-5 text-[#0768C7] shrink-0" />
                <a href="mailto:sales@hyphenet.net" className="hover:text-[#0768C7] transition-colors">sales@hyphenet.net</a>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-lg font-semibold text-[#0D2547] mb-6">Newsletter</h3>
            <p className="text-slate-600 text-sm mb-4">Subscribe to our newsletter for the latest IT insights and updates.</p>
            <form className="flex flex-col gap-3" onSubmit={(e) => e.preventDefault()}>
              <Input 
                type="email" 
                placeholder="Your email address" 
                aria-label="Your email address"
                required 
                className="bg-white border-slate-300 text-[#0D2547] placeholder:text-slate-400 focus-visible:ring-[#0768C7]" 
              />
              <Button type="submit" aria-label="Subscribe to newsletter" className="w-full">
                Subscribe <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </form>
          </div>

        </div>

        <div className="pt-8 border-t border-slate-200 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-500 text-sm text-center md:text-left">
            &copy; {new Date().getFullYear()} Elite Global Technology. All rights reserved.
          </p>
          <div className="flex flex-col items-center md:items-end gap-2">
            <div className="flex gap-6">
              <Link href="/privacy" className="text-slate-500 hover:text-[#0D2547] text-sm transition-colors">Privacy Policy</Link>
              <Link href="/terms" className="text-slate-500 hover:text-[#0D2547] text-sm transition-colors">Terms of Service</Link>
            </div>
            <p className="text-slate-500 text-sm">
              Developed by <a href="https://atulsah.in/" target="_blank" rel="noopener noreferrer" className="text-[#0768C7] hover:text-[#0553A1] font-medium transition-colors">Atul Sah</a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
