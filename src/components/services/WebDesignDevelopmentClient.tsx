"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  Layout,
  Palette,
  Smartphone,
  Building2,
  Rocket,
  ShoppingCart,
  ShoppingBag,
  RefreshCw,
  Wrench,
  Zap,
  Search,
  MousePointerClick,
  TrendingUp,
  Briefcase,
  FolderGit2,
  Code2,
  Code,
  Compass,
  FileText,
  PenTool,
  CheckSquare,
  LifeBuoy,
  ShieldCheck,
  Globe,
  CreditCard,
  PackageCheck,
} from "lucide-react";
import { Button } from "@/components/ui/Button";

export function WebDesignDevelopmentClient() {
  const [activeStep, setActiveStep] = useState(0);

  const whatWeProvide = [
    {
      title: "Online Shopping & E-Commerce Platforms",
      featured: true,
      icon: ShoppingCart,
      description:
        "Launch a high-converting online shopping store where customers browse products, select variants, manage carts, and complete secure checkout effortlessly.",
      bullets: [
        "Structured product & variant catalogs",
        "Seamless cart & mobile checkout flows",
        "Secure payment gateway & tax integration",
        "Order notifications & inventory tracking",
      ],
    },
    {
      title: "Business & Corporate Websites",
      icon: Building2,
      description:
        "Build a credible online presence for your company with pages engineered to communicate your services, expertise, and brand authority.",
      bullets: [
        "Corporate branding integration",
        "Clear services architecture",
        "Credibility & trust signals",
        "Contact & inquiry workflows",
      ],
    },
    {
      title: "Custom UI/UX & Brand Design",
      icon: Palette,
      description:
        "Create a website that reflects your business identity and goals with clean typography, intuitive navigation, and purposeful visual hierarchy.",
      bullets: [
        "Modern UI/UX",
        "Custom layouts",
        "Brand-focused design",
        "Clear navigation",
        "Engaging visual elements",
        "Conversion-focused sections",
      ],
    },
    {
      title: "Responsive Web Development",
      icon: Smartphone,
      description:
        "Deliver a consistent experience across desktops, laptops, tablets, and smartphones with fluid breakpoints and touch-friendly menus.",
      extraText:
        "Every site adapts smoothly across screen sizes and modern browsers without horizontal overflow or layout shifts.",
      bullets: [
        "Fluid responsive breakpoints",
        "Touch-optimized navigation",
        "Universal device compatibility",
        "Consistent cross-browser performance",
      ],
    },
    {
      title: "Landing Pages & Conversion Funnels",
      icon: Rocket,
      description:
        "Create focused landing pages for specific services, campaigns, products, or marketing initiatives with clear messaging and calls to action.",
      bullets: [
        "Targeted conversion funnels",
        "Clear call-to-action placement",
        "Marketing campaign alignment",
        "Fast-loading structure",
      ],
    },
    {
      title: "Website Redesign & Maintenance",
      icon: RefreshCw,
      description:
        "Modernize an outdated website with refreshed design, mobile responsiveness, faster performance, and ongoing post-launch technical care.",
      bullets: [
        "Modern visual refresh & speed gains",
        "Content & security updates",
        "Bug fixes & backup support",
        "Ongoing technical assistance",
      ],
    },
  ];

  const websiteFeatures = [
    {
      number: "01",
      title: "Modern User Experience",
      description:
        "We create clean and intuitive interfaces that make it easy for visitors to navigate your website and find the information they need. From page layouts to menus and interactive elements, every part of the experience is designed with usability in mind.",
      icon: Layout,
    },
    {
      number: "02",
      title: "Mobile Responsive",
      description:
        "Your website should work just as well on a smartphone as it does on a desktop. We build responsive layouts that automatically adapt to different screen sizes, providing a consistent and easy-to-use experience across phones, tablets, laptops, and desktops.",
      icon: Smartphone,
    },
    {
      number: "03",
      title: "Fast & Efficient",
      description:
        "A smooth website starts with efficient development. We focus on optimized images and assets, clean implementation, and efficient page structures to help improve loading performance and provide visitors with a faster browsing experience.",
      icon: Zap,
    },
    {
      number: "04",
      title: "SEO-Ready Foundation",
      description:
        "We build websites with a clean and structured technical foundation that supports search engine visibility. This includes proper page structure, semantic HTML, metadata implementation, responsive design, and performance considerations.",
      icon: Search,
    },
    {
      number: "05",
      title: "Clear Calls to Action",
      description:
        "Your website should make it clear what visitors can do next. We strategically place buttons, forms, contact sections, and service actions to help guide visitors toward meaningful actions such as contacting your business, requesting a service, or completing a purchase.",
      icon: MousePointerClick,
    },
    {
      number: "06",
      title: "Scalable",
      description:
        "Your website should be able to grow alongside your business. We structure websites so that new pages, services, product catalogs, integrations, and other functionality can be added as your requirements evolve.",
      icon: TrendingUp,
    },
    {
      number: "07",
      title: "Secure & Reliable",
      description:
        "We follow reliable development practices and consider security throughout the website development process. Depending on the project, this includes secure configurations, form protection, software updates, backups, and ongoing technical maintenance.",
      icon: ShieldCheck,
    },
    {
      number: "08",
      title: "Cross-Browser Compatible",
      description:
        "Your website should provide a consistent experience across commonly used browsers. We test key website functionality and layouts to help ensure pages, navigation, forms, and interactive elements work as expected.",
      icon: Globe,
    },
    {
      number: "09",
      title: "Easy to Maintain",
      description:
        "We aim to build websites that are easier to update and maintain over time. Whether you need new content, additional pages, product updates, or new functionality, the website is engineered with future changes in mind.",
      icon: Wrench,
    },
  ];

  const whatWeCanBuild = [
    {
      title: "Online Shopping & E-Commerce Stores",
      badge: "Featured",
      description:
        "Complete online storefronts designed to showcase product catalogs, streamline cart and checkout flows, and grow digital sales.",
      icon: ShoppingBag,
      image: "/images/services/web_design_ecommerce.webp",
    },
    {
      title: "Corporate Websites",
      description:
        "Professional websites for companies looking to establish a strong digital presence.",
      icon: Building2,
      image: "/images/services/web_design_corporate.webp",
    },
    {
      title: "Service-Based Websites",
      description:
        "Showcase your services, expertise, solutions, and business information clearly.",
      icon: Briefcase,
      image: "/images/services/web_design_service.webp",
    },
    {
      title: "Portfolio Websites",
      description:
        "Present your work, projects, skills, and professional experience.",
      icon: FolderGit2,
      image: "/images/services/web_design_portfolio.webp",
    },
    {
      title: "Landing Pages",
      description:
        "Focused pages designed around a particular service, product, campaign, or business objective.",
      icon: Rocket,
      image: "/images/services/web_design_landing.webp",
    },
    {
      title: "Custom Web Applications",
      description:
        "Interactive web solutions developed around specific business processes and requirements.",
      icon: Code2,
      image: "/images/services/web_design_webapp.webp",
    },
  ];

  const developmentProcess = [
    {
      number: "01",
      title: "Discover",
      subtitle: "Understanding Your Business & Goals",
      icon: Compass,
      content: (
        <div className="space-y-4">
          <p>
            Every website project starts with understanding what you want to
            achieve.
          </p>
          <p>
            We learn about your business, target audience, services, products,
            existing digital presence, and the purpose of the new website. This
            helps us determine what your website needs to communicate and how
            visitors should interact with it.
          </p>
          <p className="font-semibold text-[#0D2547] mt-6">
            During this stage, we discuss:
          </p>
          <ul className="list-none space-y-2">
            {[
              "Your business and industry",
              "Target audience",
              "Website or online shopping objectives",
              "Services and product catalogs",
              "Required pages",
              "Desired features and payment/API functionality",
              "Branding and visual preferences",
              "Competitor websites",
              "Existing website, if any",
              "Content and media requirements",
              "Project scope and priorities",
            ].map((item, i) => (
              <li key={i} className="flex items-start gap-2">
                <CheckCircle2 className="w-5 h-5 text-[#0768C7] shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      ),
    },
    {
      number: "02",
      title: "Plan",
      subtitle: "Turning Requirements Into a Clear Website Structure",
      icon: FileText,
      content: (
        <div className="space-y-4">
          <p>
            Once we understand your requirements, we create a structured plan
            for the website.
          </p>
          <p>
            This stage defines how the website will be organized, how visitors
            will move through the pages, what content each page should contain,
            and what technologies or integrations may be required.
          </p>
          <p className="font-semibold text-[#0D2547] mt-6">
            Planning includes:
          </p>
          <ul className="list-none space-y-2">
            {[
              "Website sitemap",
              "Page hierarchy",
              "Navigation structure",
              "User and buyer journey",
              "Content structure",
              "Feature requirements",
              "Technical requirements",
              "Third-party and payment integrations",
              "Responsive design requirements",
              "Development approach",
            ].map((item, i) => (
              <li key={i} className="flex items-start gap-2">
                <CheckCircle2 className="w-5 h-5 text-[#0768C7] shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-slate-600 italic">
            For example, a business website may be structured as:
            <br />
            Home -&gt; Services -&gt; Individual Service -&gt; About -&gt; Pricing -&gt; Contact -&gt; Book a Service
          </p>
        </div>
      ),
    },
    {
      number: "03",
      title: "Design",
      subtitle: "Creating the Look & Experience of Your Website",
      icon: PenTool,
      content: (
        <div className="space-y-4">
          <p>
            Once the structure is finalized, we turn the plan into a visual
            experience.
          </p>
          <p>
            We design the interface around your brand identity and target
            audience while keeping usability and navigation at the center of the
            design.
          </p>
          <p className="font-semibold text-[#0D2547] mt-6">
            The design stage includes:
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
            {[
              "Homepage design",
              "Service & product page layouts",
              "Navigation and menus",
              "Typography",
              "Color system",
              "Buttons and CTA elements",
              "Cards and content sections",
              "Forms and checkout UX",
              "Images and visual elements",
              "Responsive layouts",
              "Interactive elements",
              "UI components",
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-2">
                <CheckCircle2 className="w-5 h-5 text-[#0768C7] shrink-0 mt-0.5" />
                <span>{item}</span>
              </div>
            ))}
          </div>
          <p className="mt-4">
            We also verify how the design adapts smoothly between desktop,
            tablet, and mobile screens.
          </p>
        </div>
      ),
    },
    {
      number: "04",
      title: "Develop",
      subtitle: "Turning the Design Into a Functional Website",
      icon: Code,
      content: (
        <div className="space-y-4">
          <p>Once the design is approved, we begin development.</p>
          <p>
            The approved layouts are converted into a working website with
            functional navigation, interactive components, forms, integrations,
            and responsive behavior.
          </p>
          <p className="font-semibold text-[#0D2547] mt-6">
            Development covers:
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
            {[
              "Frontend development",
              "Backend development",
              "Database integration",
              "API integration",
              "Contact forms",
              "Booking & e-commerce cart flows",
              "Authentication",
              "CMS integration",
              "Third-party services",
              "Responsive implementation",
              "Interactive components",
              "Website animations",
              "Performance optimization",
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-2">
                <CheckCircle2 className="w-5 h-5 text-[#0768C7] shrink-0 mt-0.5" />
                <span>{item}</span>
              </div>
            ))}
          </div>
          <p className="mt-4">
            We focus on creating a website that is visually accurate,
            functional, maintainable, and scalable.
          </p>
        </div>
      ),
    },
    {
      number: "05",
      title: "Test",
      subtitle: "Making Sure Everything Works as Expected",
      icon: CheckSquare,
      content: (
        <div className="space-y-4">
          <p>
            Before launch, the website goes through testing and quality checks.
          </p>
          <p>
            We review the website across different devices and screen sizes and
            verify that important functionality works correctly.
          </p>
          <p className="font-semibold text-[#0D2547] mt-6">
            Testing covers:
          </p>

          <div className="space-y-4 pl-2">
            <div>
              <p className="font-medium text-[#0D2547]">Responsive Testing</p>
              <p className="text-sm text-slate-500 mb-2">Check layouts across:</p>
              <div className="flex flex-wrap gap-2">
                {["Desktop", "Laptop", "Tablet", "Mobile"].map((item, i) => (
                  <span
                    key={i}
                    className="bg-[#F4F7FB] border border-slate-200 px-3 py-1 rounded-full text-sm text-[#0D2547]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <p className="font-medium text-[#0D2547]">Functional Testing</p>
              <p className="text-sm text-slate-500 mb-2">Verify:</p>
              <div className="flex flex-wrap gap-2">
                {[
                  "Navigation",
                  "Buttons",
                  "Forms",
                  "Links",
                  "Interactive elements",
                  "Search functionality",
                  "Cart & checkout flows",
                  "Authentication",
                ].map((item, i) => (
                  <span
                    key={i}
                    className="bg-[#F4F7FB] border border-slate-200 px-3 py-1 rounded-full text-sm text-[#0D2547]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <p className="font-medium text-[#0D2547]">Performance Checks</p>
              <p className="text-sm text-slate-500 mb-2">Review:</p>
              <div className="flex flex-wrap gap-2">
                {[
                  "Page loading",
                  "Image optimization",
                  "Asset loading",
                  "Animation performance",
                  "Overall responsiveness",
                ].map((item, i) => (
                  <span
                    key={i}
                    className="bg-[#F4F7FB] border border-slate-200 px-3 py-1 rounded-full text-sm text-[#0D2547]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <p className="font-medium text-[#0D2547]">
                Compatibility Testing
              </p>
              <p className="text-sm text-slate-600">
                Check the website across commonly used browsers and devices.
              </p>
            </div>

            <div>
              <p className="font-medium text-[#0D2547]">Content Review</p>
              <p className="text-sm text-slate-500 mb-2">Verify:</p>
              <div className="flex flex-wrap gap-2">
                {[
                  "Text",
                  "Images",
                  "Headings",
                  "Links",
                  "Contact information",
                  "Service information",
                ].map((item, i) => (
                  <span
                    key={i}
                    className="bg-[#F4F7FB] border border-slate-200 px-3 py-1 rounded-full text-sm text-[#0D2547]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      ),
    },
    {
      number: "06",
      title: "Launch",
      subtitle: "Taking Your Website Live",
      icon: Rocket,
      content: (
        <div className="space-y-4">
          <p>
            Once the website has been tested, reviewed, and approved, we prepare
            it for launch.
          </p>
          <p>
            The website is deployed to the selected hosting environment and
            connected to the required domain and services.
          </p>
          <p className="font-semibold text-[#0D2547] mt-6">
            Launch activities include:
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
            {[
              "Production deployment",
              "Domain configuration",
              "Hosting setup",
              "SSL configuration",
              "Environment configuration",
              "Database setup",
              "Final content check",
              "Final responsive check",
              "Form and payment verification",
              "Post-deployment testing",
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-2">
                <CheckCircle2 className="w-5 h-5 text-[#0768C7] shrink-0 mt-0.5" />
                <span>{item}</span>
              </div>
            ))}
          </div>
          <p className="mt-4">
            After deployment, we perform final checks to ensure the live website
            is functioning correctly.
          </p>
        </div>
      ),
    },
    {
      number: "07",
      title: "Support",
      subtitle: "Support After Your Website Goes Live",
      icon: LifeBuoy,
      content: (
        <div className="space-y-4">
          <p>
            Launching the website is not the end of the engagement.
          </p>
          <p>
            As your business grows, you may need new pages, content changes,
            catalog updates, feature enhancements, technical fixes, or
            performance improvements.
          </p>
          <p className="font-semibold text-[#0D2547] mt-6">
            Ongoing support includes:
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
            {[
              "Content updates",
              "New page creation",
              "Bug fixes",
              "Technical troubleshooting",
              "Performance improvements",
              "Security updates",
              "Website backups",
              "Feature enhancements",
              "Third-party integration updates",
              "Design improvements",
              "General maintenance",
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-2">
                <CheckCircle2 className="w-5 h-5 text-[#0768C7] shrink-0 mt-0.5" />
                <span>{item}</span>
              </div>
            ))}
          </div>
          <p className="mt-4">
            Whether you need a small content change or want to add new
            e-commerce capabilities, ongoing support keeps your website useful
            and up to date.
          </p>
        </div>
      ),
    },
  ];

  const redesignPoints = [
    "A refreshed visual design",
    "Better navigation",
    "Mobile responsiveness",
    "Improved page structure",
    "Faster user experience",
    "Clearer calls to action",
    "Online shopping & new features",
    "Ongoing technical improvements",
  ];

  return (
    <div className="w-full max-w-[100vw] overflow-x-clip bg-white text-[#0D2547]">
      {/* 1. HERO SECTION (White Light Theme) */}
      <section className="relative pt-28 pb-16 md:pt-40 md:pb-28 flex flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-[#F4F7FB] via-white to-white text-[#0D2547]">
        <video
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          poster="/posters/website_design_and_development_hero.webp"
          className="hidden md:block absolute inset-0 w-full h-full object-cover z-0 opacity-15 pointer-events-none"
        >
          <source
            src="/videos/services/web_design_wireframe_hero.mp4"
            type="video/mp4"
          />
        </video>

        <div
          aria-hidden="true"
          className="absolute -top-24 right-0 w-[520px] h-[520px] rounded-full bg-[#0768C7]/10 blur-3xl pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="hidden md:block absolute bottom-0 left-0 w-full h-36 bg-gradient-to-t from-white to-transparent z-0 pointer-events-none"
        />

        <div className="container relative z-10 mx-auto px-6 md:px-12 lg:px-24">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-4xl text-left"
          >
            <div className="inline-flex flex-wrap items-center gap-2 mb-6">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider bg-[#E8F2FC] text-[#0768C7] border border-[#0768C7]/20">
                Category 11 - Website &amp; Online Shopping
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.1] text-[#0D2547] mb-6">
              Everything Your Business Needs to{" "}
              <span className="text-[#0768C7]">
                Build a Better Website &amp; Online Store
              </span>
            </h1>

            <p className="text-lg md:text-xl text-slate-700 max-w-2xl leading-relaxed mb-10 font-normal">
              Create an authoritative digital presence with corporate websites,
              full-featured Online Shopping and E-Commerce storefronts, responsive
              UI/UX design, and reliable post-launch engineering.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-start gap-4">
              <Button
                size="lg"
                className="rounded-full font-semibold px-8 bg-[#0768C7] hover:bg-[#0553A1] text-white shadow-md shadow-[#0768C7]/20"
                asChild
              >
                <Link href="/book?category=web-design-and-development" className="flex items-center gap-2">
                  Start Your Project <ArrowRight className="w-4 h-4" />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="rounded-full font-semibold px-8 border-slate-300 bg-white text-[#0D2547] hover:bg-[#F4F7FB]"
                asChild
              >
                <Link href="/contact" className="flex items-center gap-2">
                  Talk to an Expert <ArrowRight className="w-4 h-4" />
                </Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. OVERVIEW SECTION */}
      <section className="relative overflow-hidden bg-white pt-10 mt-0 z-20">
        <div className="container relative z-10 mx-auto px-4 flex justify-center mb-[-72px] md:mb-[-110px]">
          <div className="w-full max-w-4xl">
            <div className="relative w-full h-[260px] md:h-[440px]">
              <Image
                src="/images/web_design_overview.webp"
                alt="Website Design & Development Overview"
                fill
                className="object-contain object-bottom"
                priority
              />
            </div>
          </div>
        </div>

        <div className="bg-[#F4F7FB] border-y border-slate-200 relative z-0 pt-24 md:pt-36 pb-20 px-6 text-center">
          <div className="max-w-4xl mx-auto flex flex-col items-center">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight text-[#0D2547]">
              A Website Built Around{" "}
              <span className="text-[#0768C7]">Your Business &amp; Customers</span>
            </h2>

            <div className="space-y-5 text-slate-700 text-lg leading-relaxed mt-8 max-w-3xl mx-auto text-left md:text-center">
              <p>
                Your website is more than an online brochure. It is where
                customers learn about your company, browse your products or
                services, and decide whether to inquire or complete an online
                purchase.
              </p>
              <p>
                At Elite Global IT Services, we combine clean UI/UX design with
                dependable web engineering to deliver fast, mobile-ready
                business websites, Online Shopping platforms, and conversion-focused
                landing pages tailored to your requirements.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2B. ONLINE SHOPPING & E-COMMERCE SPOTLIGHT */}
      <section className="py-16 bg-white border-b border-slate-200">
        <div className="container mx-auto px-6 md:px-12 lg:px-24">
          <div className="rounded-3xl bg-gradient-to-br from-[#F4F7FB] via-[#E8F2FC]/60 to-[#F4F7FB] border border-[#0768C7]/25 p-8 md:p-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-4">
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-white text-[#0768C7] border border-[#0768C7]/25">
                  <ShoppingBag className="w-3.5 h-3.5" /> Online Shopping Spotlight
                </span>
                <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0D2547] leading-tight">
                  Online Shopping &amp;{" "}
                  <span className="text-[#0768C7]">E-Commerce Storefronts</span>
                </h2>
                <p className="text-slate-700 text-base md:text-lg leading-relaxed">
                  Turn visitors into buyers with a structured digital storefront
                  built for effortless browsing, fast mobile shopping, secure
                  online payments, and dependable order management.
                </p>
                <div className="flex flex-wrap gap-3 pt-2">
                  <Button
                    className="rounded-full bg-[#0768C7] hover:bg-[#0553A1] text-white"
                    asChild
                  >
                    <Link
                      href="/book?category=web-design-and-development&service=online-shopping-ecommerce-platforms"
                      className="inline-flex items-center gap-2"
                    >
                      Launch an Online Store <ArrowRight className="w-4 h-4" />
                    </Link>
                  </Button>
                  <Button
                    variant="outline"
                    className="rounded-full border-slate-300 bg-white text-[#0D2547] hover:border-[#0768C7]"
                    asChild
                  >
                    <Link href="/contact">Discuss Store Requirements</Link>
                  </Button>
                </div>
              </div>

              <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  {
                    icon: ShoppingCart,
                    title: "Catalog & Cart UX",
                    text: "Search, filters, variants, and friction-free cart controls.",
                  },
                  {
                    icon: CreditCard,
                    title: "Secure Checkout",
                    text: "Payment gateways, SSL encryption, and tax calculation.",
                  },
                  {
                    icon: PackageCheck,
                    title: "Order & Stock Flow",
                    text: "Inventory status, automated receipts, and shipping rules.",
                  },
                  {
                    icon: Smartphone,
                    title: "Mobile Shopping",
                    text: "Fast thumb-friendly browsing across every phone screen.",
                  },
                ].map((item, idx) => {
                  const IconItem = item.icon;
                  return (
                    <div
                      key={idx}
                      className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs"
                    >
                      <div className="w-9 h-9 rounded-xl bg-[#E8F2FC] flex items-center justify-center mb-3">
                        <IconItem className="w-4 h-4 text-[#0768C7]" />
                      </div>
                      <h3 className="text-sm font-bold text-[#0D2547] mb-1">
                        {item.title}
                      </h3>
                      <p className="text-xs text-slate-600 leading-relaxed">
                        {item.text}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. WHAT WE PROVIDE SECTION */}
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
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight text-[#0D2547]">
              Complete Website Solutions,{" "}
              <span className="text-[#0768C7]">All in One Place</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {whatWeProvide.map((feature, idx) => {
              const IconComp = feature.icon;
              return (
                <motion.div
                  key={idx}
                  whileHover={{ y: -4 }}
                  className="group relative isolate overflow-hidden rounded-2xl p-[1px] shadow-sm hover:shadow-[0_12px_30px_-10px_rgba(7,104,199,0.2)] transition-all duration-300 flex flex-col justify-between bg-slate-200"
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

                  <div className="p-8 h-full bg-transparent flex flex-col justify-between relative z-10">
                    <div>
                      <div className="flex items-start justify-between gap-3 mb-6">
                        <div className="w-12 h-12 rounded-xl bg-[#E8F2FC] border border-[#0768C7]/20 flex items-center justify-center group-hover:scale-105 transition-transform duration-300">
                          <IconComp className="w-6 h-6 text-[#0768C7]" />
                        </div>
                        {feature.featured && (
                          <span className="px-2.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-wide bg-[#E8F2FC] text-[#0768C7] border border-[#0768C7]/25">
                            Online Shopping
                          </span>
                        )}
                      </div>

                      <h3 className="text-xl font-bold text-[#0D2547] mb-3">
                        {feature.title}
                      </h3>
                      <p className="text-sm text-slate-600 mb-6 leading-relaxed">
                        {feature.description}
                      </p>
                      {feature.extraText && (
                        <p className="text-xs text-slate-600 mb-4 bg-white p-3 rounded-lg border border-slate-200 leading-relaxed">
                          {feature.extraText}
                        </p>
                      )}
                      {feature.bullets && feature.bullets.length > 0 && (
                        <ul className="space-y-2.5 pt-4 border-t border-slate-200">
                          {feature.bullets.map((item, i) => (
                            <li
                              key={i}
                              className="flex items-start gap-2.5 text-sm text-slate-700"
                            >
                              <CheckCircle2 className="w-4 h-4 text-[#0768C7] mt-0.5 shrink-0" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. WEBSITE FEATURES SECTION */}
      <section className="py-24 bg-white text-[#0D2547] border-t border-slate-200 relative z-20">
        <div className="container mx-auto px-6 md:px-12 lg:px-24">
          <div className="text-center mb-16 max-w-4xl mx-auto">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight text-[#0D2547] mb-6">
              Designed to Look Better.{" "}
              <span className="text-[#0768C7] inline-block">
                Built to Work Better.
              </span>
            </h2>
            <p className="text-lg md:text-xl text-slate-600 leading-relaxed font-normal">
              We combine clean design, reliable engineering, and practical
              functionality to create websites and online stores that perform
              smoothly for both businesses and their customers.
            </p>
          </div>

          <div className="flex flex-col">
            <div className="w-full h-px bg-slate-200" />
            {websiteFeatures.map((feature, idx) => {
              const IconComp = feature.icon;
              return (
                <div
                  key={idx}
                  className="flex flex-col md:flex-row items-start md:items-center py-9 border-b border-slate-200 gap-6 md:gap-12"
                >
                  <div className="shrink-0 w-20 flex justify-start md:justify-center">
                    <span className="text-4xl md:text-5xl font-extrabold text-[#0768C7]/25 select-none">
                      {feature.number}
                    </span>
                  </div>

                  <div className="flex-1">
                    <h3 className="text-lg md:text-xl font-bold text-[#0D2547] mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-sm md:text-base text-slate-600 leading-relaxed">
                      {feature.description}
                    </p>
                  </div>

                  <div className="shrink-0 hidden md:flex items-center justify-center w-11 h-11 rounded-xl bg-[#E8F2FC] border border-[#0768C7]/20">
                    <IconComp className="w-5 h-5 text-[#0768C7]" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. WHAT WE CAN BUILD SECTION */}
      <section className="py-24 bg-[#F4F7FB] text-[#0D2547] border-t border-slate-200 relative z-20">
        <div className="container mx-auto px-6 md:px-12 lg:px-24">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight text-[#0D2547]">
              Web Solutions for{" "}
              <span className="text-[#0768C7]">Every Business Need</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {whatWeCanBuild.map((item, idx) => {
              const IconComp = item.icon;
              return (
                <div
                  key={idx}
                  className="bg-white rounded-2xl shadow-xs border border-slate-200 hover:border-[#0768C7]/40 hover:shadow-md transition-all h-full flex flex-col group overflow-hidden"
                >
                  <div className="relative h-48 w-full bg-slate-100 overflow-hidden">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    {item.badge && (
                      <span className="absolute top-3 right-3 px-3 py-1 rounded-full text-xs font-bold bg-[#0768C7] text-white shadow-sm">
                        {item.badge}
                      </span>
                    )}
                  </div>
                  <div className="p-7 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="w-11 h-11 rounded-xl bg-[#E8F2FC] text-[#0768C7] border border-[#0768C7]/20 flex items-center justify-center mb-5">
                        <IconComp className="w-5 h-5" />
                      </div>
                      <h3 className="text-xl font-bold text-[#0D2547] mb-3">
                        {item.title}
                      </h3>
                      <div className="w-14 h-0.5 bg-[#0768C7] mb-4 rounded-full" />
                      <p className="text-slate-600 leading-relaxed text-sm md:text-base">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. OUR WEBSITE DEVELOPMENT PROCESS */}
      <section className="relative w-full bg-white text-[#0D2547] z-10 py-24 border-t border-slate-200">
        <div className="container mx-auto px-6 md:px-12 lg:px-24">
          <div className="mb-16 md:mb-24 text-center flex flex-col items-center">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight text-[#0D2547]">
              Our Website Development Process
              <br />
              <span className="text-[#0768C7]">From Idea to Launch</span>
            </h2>
            <p className="mt-6 text-lg text-slate-600 max-w-4xl leading-relaxed text-center mx-auto">
              A successful website starts with a clear understanding of your
              business and ends with a reliable digital experience for your
              customers. Our development process takes your project through
              structured stages, from initial discovery and planning to design,
              development, testing, launch, and ongoing support.
            </p>
          </div>

          <div className="flex flex-col lg:flex-row gap-12 lg:gap-20 relative">
            <div className="lg:w-1/3 hidden lg:block">
              <div className="sticky top-32">
                <div className="space-y-4 relative ml-4">
                  {developmentProcess.map((step, idx) => (
                    <button
                      key={idx}
                      type="button"
                      className="w-full flex items-center gap-4 cursor-pointer group py-2 relative text-left"
                      onClick={() => {
                        const el = document.getElementById(
                          `process-step-${idx}`
                        );
                        if (el) {
                          el.scrollIntoView({
                            behavior: "smooth",
                            block: "center",
                          });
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
              {developmentProcess.map((step, idx) => (
                <motion.div
                  key={idx}
                  id={`process-step-${idx}`}
                  onViewportEnter={() => setActiveStep(idx)}
                  viewport={{ margin: "-40% 0px -40% 0px" }}
                  className="flex flex-col pb-16"
                >
                  {idx > 0 && <hr className="w-full border-slate-200 mb-14" />}

                  <div className="flex-1 flex gap-6 items-start">
                    <span className="text-4xl md:text-5xl font-extrabold text-[#0768C7]/25 leading-none shrink-0 select-none pt-1">
                      {step.number}
                    </span>
                    <div className="flex flex-col gap-2">
                      <h3 className="text-2xl font-bold text-[#0D2547] mb-1 leading-snug">
                        {step.title}
                      </h3>
                      {step.subtitle && (
                        <h4 className="text-lg font-semibold text-[#0768C7] mb-3">
                          {step.subtitle}
                        </h4>
                      )}
                      <div className="text-base text-slate-600 leading-relaxed">
                        {step.content}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. WEBSITE REDESIGN SECTION */}
      <section className="relative w-full bg-[#F4F7FB] text-[#0D2547] border-t border-slate-200 py-20">
        <div className="container mx-auto px-6 md:px-12 lg:px-24">
          <div className="max-w-5xl mx-auto bg-white rounded-3xl border border-slate-200 shadow-xs p-8 sm:p-12 lg:p-14">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight text-[#0D2547] mb-5">
              Already Have a Website?{" "}
              <span className="text-[#0768C7]">Let&apos;s Make It Better.</span>
            </h2>

            <p className="text-lg text-slate-600 leading-relaxed mb-6">
              An outdated website can make it difficult for customers to
              understand your business, shop your products, or navigate your
              services.
            </p>

            <p className="text-base text-[#0D2547] mb-6 font-bold">
              We can help modernize your existing website with:
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
              {redesignPoints.map((point, pIdx) => (
                <div key={pIdx} className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#0768C7] shrink-0" />
                  <span className="text-base font-medium text-slate-700">
                    {point}
                  </span>
                </div>
              ))}
            </div>

            <div>
              <Button
                size="lg"
                className="rounded-full font-semibold px-8 bg-[#0768C7] hover:bg-[#0553A1] text-white"
                asChild
              >
                <Link href="/contact" className="flex items-center gap-2">
                  Redesign My Website <ArrowRight className="w-4 h-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* 8. FINAL CTA SECTION (White Light Theme) */}
      <section className="py-20 bg-white border-t border-slate-200">
        <div className="container mx-auto px-6 md:px-12 lg:px-24">
          <div className="rounded-3xl bg-gradient-to-br from-[#F4F7FB] via-[#E8F2FC]/60 to-[#F4F7FB] border border-[#0768C7]/20 p-10 md:p-16 text-center shadow-xs">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight text-[#0D2547]">
              Ready to Build Your Digital Presence?
            </h2>
            <p className="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto mb-9 leading-relaxed mt-4">
              Whether you are launching a corporate website, opening an Online
              Shopping storefront, or upgrading an existing site, our team is
              ready to scope and deliver your project.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button
                size="lg"
                className="rounded-full font-semibold px-8 bg-[#0768C7] hover:bg-[#0553A1] text-white shadow-md shadow-[#0768C7]/20"
                asChild
              >
                <Link href="/book?category=web-design-and-development" className="flex items-center gap-2">
                  Start Your Project <ArrowRight className="w-4 h-4" />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="rounded-full font-semibold px-8 border-slate-300 bg-white text-[#0D2547] hover:bg-slate-50"
                asChild
              >
                <Link href="/contact" className="flex items-center gap-2">
                  Talk to an Expert <ArrowRight className="w-4 h-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
