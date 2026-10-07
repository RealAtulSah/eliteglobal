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
  Globe
} from "lucide-react";
import { Button } from "@/components/ui/Button";

// Helper to assign icons to feature cards based on index
const getFeatureIcon = (index: number) => {
  return (
    <div 
      className="w-16 h-16 mb-6 group-hover:scale-110 transition-transform duration-300 drop-shadow-sm"
      style={{
        backgroundImage: `url('/images/modern-web-services-icons.png')`,
        backgroundSize: '400% auto',
        backgroundPosition: `${(index % 4) * 33.333333}% center`,
        backgroundRepeat: 'no-repeat'
      }}
    />
  );
};

export function WebDesignDevelopmentClient() {
  const [activeStep, setActiveStep] = useState(0);

  // 3. What We Provide Data
  const whatWeProvide = [
    {
      title: "Custom Website Design",
      imageIcon: "/images/custom-website-design-illustration.png",
      icon: Palette,
      description:
        "Create a website that reflects your business, services, brand identity, and goals with a custom visual design.",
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
      imageIcon: "/images/responsive-web-design.png",
      icon: Smartphone,
      description:
        "Give your customers a consistent experience across desktops, laptops, tablets, and smartphones.",
      extraText:
        "We build responsive websites that adapt smoothly to different screen sizes and devices.",
      bullets: [
        "Fluid responsive breakpoints",
        "Touch-optimized navigation",
        "Universal device compatibility",
        "Consistent cross-browser performance",
      ],
    },
    {
      title: "Business Websites",
      icon: Building2,
      description:
        "Build a professional online presence for your company with pages designed to clearly communicate your services, expertise, and business information.",
      bullets: [
        "Corporate branding integration",
        "Clear services architecture",
        "Credibility & trust signals",
        "Contact & inquiry workflows",
      ],
    },
    {
      title: "Landing Pages",
      icon: Rocket,
      description:
        "Create focused landing pages for specific services, campaigns, products, or marketing activities with clear messaging and calls to action.",
      bullets: [
        "Targeted conversion funnels",
        "Clear call-to-action placement",
        "Marketing campaign alignment",
        "Fast-loading structure",
      ],
    },
    {
      title: "E-Commerce Websites",
      icon: ShoppingCart,
      description:
        "Build an online store where customers can browse products, explore details, and complete purchases through a structured digital shopping experience.",
      bullets: [
        "Structured product catalogs",
        "Seamless cart & checkout flows",
        "Secure payment integrations",
        "Mobile-optimized shopping",
      ],
    },
    {
      title: "Website Redesign",
      icon: RefreshCw,
      description:
        "Have an outdated website? We can modernize your existing website with improved design, navigation, responsiveness, performance, and user experience.",
      bullets: [
        "Modern visual refresh",
        "Improved navigation flow",
        "Enhanced mobile responsiveness",
        "Faster loading speeds",
      ],
    },
    {
      title: "Website Maintenance & Support",
      icon: Wrench,
      description:
        "Keep your website running smoothly after launch with ongoing technical support and maintenance.",
      bullets: [
        "Content updates",
        "Bug fixes",
        "Performance improvements",
        "Security updates",
        "Backup support",
        "Technical assistance",
      ],
    },
  ];

  // 4. Website Features Data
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
        "We build websites with a clean and structured technical foundation that supports search engine visibility. This can include proper page structure, semantic HTML, metadata implementation, responsive design, and performance considerations.",
      icon: Search,
    },
    {
      number: "05",
      title: "Clear Calls to Action",
      description:
        "Your website should make it clear what visitors can do next. We strategically place buttons, forms, contact sections, and service actions to help guide visitors toward meaningful actions such as contacting your business, requesting a service, or getting started.",
      icon: MousePointerClick,
    },
    {
      number: "06",
      title: "Scalable",
      description:
        "Your website should be able to grow alongside your business. We structure websites so that new pages, services, features, integrations, and other functionality can be added as your requirements evolve.",
      icon: TrendingUp,
    },
    {
      number: "07",
      title: "Secure & Reliable",
      description:
        "We follow reliable development practices and consider security throughout the website development process. Depending on the project, this can include secure configurations, form protection, software updates, backups, and ongoing technical maintenance.",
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
        "We aim to build websites that are easier to update and maintain over time. Whether you need new content, additional pages, design updates, or new functionality, the website can be developed with future changes in mind.",
      icon: Wrench,
    },
  ];

  // 5. What We Can Build Data
  const whatWeCanBuild = [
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
        "Showcase your services, expertise, solutions, and business information.",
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
      title: "E-Commerce Websites",
      description:
        "Online stores designed to showcase products and provide a smooth shopping experience.",
      icon: ShoppingBag,
      image: "/images/services/web_design_ecommerce.webp",
    },
    {
      title: "Custom Web Applications",
      description:
        "Interactive web solutions developed around specific business processes and requirements.",
      icon: Code2,
      image: "/images/services/web_design_webapp.webp",
    },
  ];

  // 6. Our Website Development Process Data
  const developmentProcess = [
    {
      number: "01",
      title: "Discover",
      subtitle: "Understanding Your Business & Goals",
      icon: Compass,
      content: (
        <div className="space-y-4">
          <p>Every website project starts with understanding what you want to achieve.</p>
          <p>We learn about your business, target audience, services, competitors, existing digital presence, and the purpose of the new website. This helps us determine what your website needs to communicate and how visitors should interact with it.</p>
          <p className="font-semibold mt-6">During this stage, we discuss:</p>
          <ul className="list-none space-y-2">
            {[
              "Your business and industry",
              "Target audience",
              "Website objectives",
              "Services and products",
              "Required pages",
              "Desired features and functionality",
              "Branding and visual preferences",
              "Competitor websites",
              "Existing website, if any",
              "Content and media requirements",
              "Project scope and priorities"
            ].map((item, i) => (
              <li key={i} className="flex items-start gap-2">
                <CheckCircle2 className="w-5 h-5 text-orange-500 shrink-0 mt-0.5" />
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
          <p>Once we understand your requirements, we create a structured plan for the website.</p>
          <p>This stage defines how the website will be organized, how visitors will move through the pages, what content each page should contain, and what technologies or integrations may be required.</p>
          <p className="font-semibold mt-6">Planning may include:</p>
          <ul className="list-none space-y-2">
            {[
              "Website sitemap",
              "Page hierarchy",
              "Navigation structure",
              "User journey",
              "Content structure",
              "Feature requirements",
              "Technical requirements",
              "Third-party integrations",
              "Responsive design requirements",
              "Development approach"
            ].map((item, i) => (
              <li key={i} className="flex items-start gap-2">
                <CheckCircle2 className="w-5 h-5 text-orange-500 shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-gray-600 italic">For example, a business website may be structured as:<br/>Home → Services → Individual Service → About → Pricing → Contact → Book a Service</p>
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
          <p>Once the structure is finalized, we turn the plan into a visual experience.</p>
          <p>We design the interface around your brand identity and target audience while keeping usability and navigation at the center of the design.</p>
          <p className="font-semibold mt-6">The design stage can include:</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
            {[
              "Homepage design",
              "Service page layouts",
              "Navigation and menus",
              "Typography",
              "Color system",
              "Buttons and CTA elements",
              "Cards and content sections",
              "Forms",
              "Images and visual elements",
              "Responsive layouts",
              "Interactive elements",
              "UI components"
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-2">
                <CheckCircle2 className="w-5 h-5 text-orange-500 shrink-0 mt-0.5" />
                <span>{item}</span>
              </div>
            ))}
          </div>
          <p className="mt-4">We also consider how the design will adapt between desktop, tablet, and mobile screens.</p>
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
          <p>The approved layouts are converted into a working website with functional navigation, interactive components, forms, animations, integrations, and responsive behavior.</p>
          <p className="font-semibold mt-6">Development may include:</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
            {[
              "Frontend development",
              "Backend development",
              "Database integration",
              "API integration",
              "Contact forms",
              "Booking functionality",
              "Authentication",
              "CMS integration",
              "Third-party services",
              "Responsive implementation",
              "Interactive components",
              "Website animations",
              "Performance optimization"
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-2">
                <CheckCircle2 className="w-5 h-5 text-orange-500 shrink-0 mt-0.5" />
                <span>{item}</span>
              </div>
            ))}
          </div>
          <p className="mt-4">We focus on creating a website that is not only visually accurate but also functional, maintainable, and scalable.</p>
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
          <p>Before launch, the website goes through testing and quality checks.</p>
          <p>We review the website across different devices and screen sizes and verify that important functionality works correctly.</p>
          <p className="font-semibold mt-6">Testing may include:</p>
          
          <div className="space-y-4 pl-2">
            <div>
              <p className="font-medium text-gray-900">Responsive Testing</p>
              <p className="text-sm text-gray-500 mb-2">Check layouts across:</p>
              <div className="flex flex-wrap gap-2">
                {["Desktop", "Laptop", "Tablet", "Mobile"].map((item, i) => (
                  <span key={i} className="bg-gray-100 border border-gray-200 px-3 py-1 rounded-full text-sm">{item}</span>
                ))}
              </div>
            </div>
            
            <div>
              <p className="font-medium text-gray-900">Functional Testing</p>
              <p className="text-sm text-gray-500 mb-2">Verify:</p>
              <div className="flex flex-wrap gap-2">
                {["Navigation", "Buttons", "Forms", "Links", "Interactive elements", "Search functionality", "Booking functionality", "Authentication, if applicable"].map((item, i) => (
                  <span key={i} className="bg-gray-100 border border-gray-200 px-3 py-1 rounded-full text-sm">{item}</span>
                ))}
              </div>
            </div>

            <div>
              <p className="font-medium text-gray-900">Performance Checks</p>
              <p className="text-sm text-gray-500 mb-2">Review:</p>
              <div className="flex flex-wrap gap-2">
                {["Page loading", "Image optimization", "Asset loading", "Animation performance", "Overall responsiveness"].map((item, i) => (
                  <span key={i} className="bg-gray-100 border border-gray-200 px-3 py-1 rounded-full text-sm">{item}</span>
                ))}
              </div>
            </div>

            <div>
              <p className="font-medium text-gray-900">Compatibility Testing</p>
              <p className="text-sm text-gray-600">Check the website across commonly used browsers and devices.</p>
            </div>

            <div>
              <p className="font-medium text-gray-900">Content Review</p>
              <p className="text-sm text-gray-500 mb-2">Verify:</p>
              <div className="flex flex-wrap gap-2">
                {["Text", "Images", "Headings", "Links", "Contact information", "Service information"].map((item, i) => (
                  <span key={i} className="bg-gray-100 border border-gray-200 px-3 py-1 rounded-full text-sm">{item}</span>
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
          <p>Once the website has been tested, reviewed, and approved, we prepare it for launch.</p>
          <p>The website is deployed to the selected hosting environment and connected to the required domain and services.</p>
          <p className="font-semibold mt-6">Launch activities may include:</p>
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
              "Form and integration verification",
              "Basic post-deployment testing"
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-2">
                <CheckCircle2 className="w-5 h-5 text-orange-500 shrink-0 mt-0.5" />
                <span>{item}</span>
              </div>
            ))}
          </div>
          <p className="mt-4">After deployment, we perform final checks to ensure the live website is functioning correctly.</p>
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
          <p>Launching the website is not necessarily the end of the project.</p>
          <p>As your business grows, you may need new pages, content changes, feature updates, technical fixes, or performance improvements.</p>
          <p>We can continue supporting your website after launch based on your requirements.</p>
          <p className="font-semibold mt-6">Ongoing support may include:</p>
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
              "General maintenance"
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-2">
                <CheckCircle2 className="w-5 h-5 text-orange-500 shrink-0 mt-0.5" />
                <span>{item}</span>
              </div>
            ))}
          </div>
          <p className="mt-4">Whether you need a small content change or want to add a new feature, ongoing support helps keep your website useful and up to date.</p>
        </div>
      ),
    },
  ];

  // 7. Website Redesign Section Points
  const redesignPoints = [
    "A refreshed visual design",
    "Better navigation",
    "Mobile responsiveness",
    "Improved page structure",
    "Faster user experience",
    "Clearer calls to action",
    "New pages and features",
    "Ongoing technical improvements",
  ];

  return (
    <div className="w-full max-w-[100vw] overflow-x-clip">
      {/* ──────────────────────────────────────────────────────────
          1. HERO SECTION (Aligned with ServicePageTemplate)
          Full-bleed video background + 70% brightness scrim + left-aligned text
      ────────────────────────────────────────────────────────── */}
      <section className="relative pt-16 pb-12 md:pt-48 md:pb-40 min-h-0 md:min-h-screen flex flex-col items-center justify-start md:justify-center overflow-hidden bg-white md:bg-slate-900 text-gray-900">
        {/* Mobile Fallback Background removed because the images have a dark background which creates a "black space".
            Instead, we let the bg-white of the section shine through, keeping it clean. */}
        <div className="absolute inset-0 w-full h-full bg-gray-50/50 md:hidden z-0" />
        
        {/* Background Video for Desktop/Tablet */}
        <video
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          poster="/posters/website_design_and_development_hero.webp"
          className="hidden md:block absolute inset-0 w-full h-full object-cover z-0 opacity-80"
        >
          <source
            src="/videos/services/web_design_wireframe_hero.mp4"
            type="video/mp4"
          />
        </video>

        {/* Website-Wide Standardized 70% Net Visibility Dual-Gradient Scrim */}
        <div className="hidden md:block absolute inset-0 bg-gradient-to-b from-[#040914]/50 via-[#071326]/25 to-[#040914]/50 z-0 pointer-events-none" />
        <div className="hidden md:block absolute inset-0 bg-gradient-to-r from-[#040914]/40 via-transparent to-[#040914]/25 z-0 pointer-events-none" />

        {/* Smooth full-width bottom gradient blending into next section */}
        <div className="hidden md:block absolute bottom-0 left-0 w-full h-[60%] bg-gradient-to-t from-white via-white/80 to-transparent z-0 pointer-events-none" />

        <div className="container relative z-10 mx-auto px-6 md:px-12 lg:px-24">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl text-left"
          >
            {/* Strictly Exactly One <h1> */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.1] text-gray-900 mb-6">
              Everything Your Business Needs to{" "}
              <span className="bg-gradient-to-r from-orange-500 to-orange-700 bg-clip-text text-transparent">
                Build a Better Website
              </span>
            </h1>

            <p className="text-lg md:text-xl text-black max-w-2xl leading-relaxed mb-10 font-medium text-justify">
              Create a professional digital presence with modern website design,
              responsive development, and reliable technical solutions built
              around your business goals.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-start gap-4">
              <Button size="lg" className="rounded-full font-semibold px-8" asChild>
                <Link href="/book" className="flex items-center gap-2">
                  Start Your Project <ArrowRight className="w-4 h-4" />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="rounded-full font-semibold px-8 bg-white/80 backdrop-blur-sm"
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

      {/* ──────────────────────────────────────────────────────────
          2. OVERVIEW / INTRODUCTION SECTION (Digital SWARAJ Theme)
          Top White Section with Image + Bottom Orange Section
      ────────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-white pt-24 mt-0 z-20">
        {/* Top White Section for the Image */}
        <div className="container relative z-10 mx-auto px-4 flex justify-center mb-[-80px] md:mb-[-120px]">
          <div className="w-full max-w-4xl">
            <div className="relative w-full h-[300px] md:h-[500px]">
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

        {/* Bottom Orange Section */}
        <div className="bg-[#E86C14] relative z-0 pt-28 md:pt-36 pb-20 px-6 text-center">
          <div className="max-w-4xl mx-auto flex flex-col items-center">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight text-white">
              A Website Built Around Your Business
            </h2>

            <div className="space-y-6 text-white/95 text-lg md:text-xl leading-relaxed mt-10 max-w-4xl mx-auto text-justify">
              <p>
                Your website is more than an online presence. It is where
                customers learn about your business, explore your services, and
                decide whether to take the next step.
              </p>
              <p>
                At Elite Global IT Services, we combine modern design with
                reliable web development to create websites that look
                professional, work smoothly across devices, and make it easier
                for your customers to connect with your business.
              </p>
              <p>
                Whether you need a new business website, a landing page, an
                e-commerce website, or a complete redesign, we build solutions
                around your specific requirements.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ──────────────────────────────────────────────────────────
          3. WHAT WE PROVIDE SECTION (Rotating Gradient Border Cards)
      ────────────────────────────────────────────────────────── */}
      <section className="py-24 bg-white text-gray-900 relative z-20">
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
            animation: border-spin 3s linear infinite;
          }
        `}</style>

        <div className="container mx-auto px-6 md:px-12 lg:px-24">
          <div className="text-center max-w-4xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight text-gray-900">
              Complete Website Solutions,{" "}
              <span className="bg-gradient-to-r from-amber-300 to-orange-500 bg-clip-text text-transparent">
                All in One Place
              </span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {whatWeProvide.map((feature, idx) => {
              const IconComp = feature.icon;
              return (
                <motion.div
                  key={idx}
                  whileHover={{ y: -5 }}
                  className="group relative isolate overflow-hidden rounded-2xl p-[1px] shadow-sm hover:shadow-[0_0_20px_-5px_rgba(249,115,22,0.3)] transition-all duration-300 flex flex-col justify-between"
                >
                  {/* Rotating Gradient Border */}
                  <div
                    className="absolute inset-0 -z-20 animate-border-spin"
                    style={
                      {
                        "--gradient-angle": "0deg",
                        background:
                          "conic-gradient(from var(--gradient-angle), transparent 0%, transparent 10%, #ffedd5 25%, #fb923c 45%, #ea580c 50%, transparent 55%, transparent 100%)",
                      } as React.CSSProperties
                    }
                  />

                  {/* Inner Background */}
                  <div className="absolute inset-[1px] -z-10 rounded-[15px] bg-white" />

                  {/* Content */}
                  <div className="p-8 h-full bg-transparent flex flex-col justify-between relative z-10">
                    <div>
                      {/* 3D Image Icon */}
                      {feature.imageIcon ? (
                        <div className="w-16 h-16 mb-6 group-hover:scale-110 transition-transform duration-300 drop-shadow-sm">
                          <img src={feature.imageIcon} alt={feature.title} className="w-full h-full object-contain" />
                        </div>
                      ) : (
                        getFeatureIcon(idx)
                      )}

                      <h3 className="text-xl font-bold text-gray-900 mb-3">
                        {feature.title}
                      </h3>
                      <p className="text-sm text-gray-600 mb-6 leading-relaxed">
                        {feature.description}
                      </p>
                      {feature.extraText && (
                        <p className="text-xs text-gray-500 mb-4 bg-gray-50 p-3 rounded-lg border border-gray-200/50 leading-relaxed">
                          {feature.extraText}
                        </p>
                      )}
                      {feature.bullets && feature.bullets.length > 0 && (
                        <ul className="space-y-3 pt-4 border-t border-gray-200/60">
                          {feature.bullets.map((item, i) => (
                            <li
                              key={i}
                              className="flex items-start gap-3 text-sm text-gray-600"
                            >
                              <CheckCircle2 className="w-4 h-4 text-orange-500 mt-1 shrink-0" />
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

      {/* ──────────────────────────────────────────────────────────
          4. WEBSITE FEATURES SECTION (Outlined Number Rows)
      ────────────────────────────────────────────────────────── */}
      <section className="py-24 bg-white text-gray-900 border-t border-gray-100 relative z-20">
        <div className="container mx-auto px-6 md:px-12 lg:px-24">
          <div className="text-center mb-16 max-w-4xl mx-auto">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight text-gray-900 mb-6">
              Designed to Look Better.{" "}
              <span className="bg-gradient-to-r from-[#FFB000] to-[#F97316] bg-clip-text text-transparent inline-block">
                Built to Work Better.
              </span>
            </h2>
            <p className="text-lg md:text-xl text-gray-600 leading-relaxed font-medium">
              We combine modern design, reliable development, and practical functionality to create websites that provide a smooth experience for both businesses and their customers.
            </p>
          </div>

          <div className="flex flex-col">
            <div className="w-full h-px bg-gray-200" />
            {websiteFeatures.map((feature, idx) => {
              const IconComp = feature.icon;
              return (
                <div
                  key={idx}
                  className="flex flex-col md:flex-row items-start md:items-center py-10 border-b border-gray-200 gap-8 md:gap-12"
                >
                  {/* Big Number */}
                  <div className="shrink-0 w-24 flex justify-center">
                    <span
                      className="text-5xl md:text-[4.5rem] font-light italic select-none"
                      style={{
                        WebkitTextStroke: "1px #1e293b",
                        color: "transparent",
                      }}
                    >
                      {feature.number}
                    </span>
                  </div>

                  {/* Content */}
                  <div className="flex-1">
                    <h3 className="text-lg md:text-xl font-bold text-[#1e293b] mb-2">
                      {feature.title}
                    </h3>
                    <div className="text-sm text-gray-600 font-medium leading-relaxed space-y-2 text-justify">
                      <p>{feature.description}</p>
                    </div>
                  </div>

                  {/* Icon */}
                  <div className="shrink-0 hidden md:flex items-center justify-center w-10 h-10 rounded-xl bg-gray-50 border border-gray-200 shadow-sm">
                    <IconComp className="w-5 h-5 text-[#1e293b]" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ──────────────────────────────────────────────────────────
          5. WHAT WE CAN BUILD SECTION (Signature Detailed Beige Cards)
      ────────────────────────────────────────────────────────── */}
      <section className="py-24 bg-gray-50 text-gray-900 border-t border-gray-100 relative z-20">
        <div className="container mx-auto px-6 md:px-12 lg:px-24">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight text-gray-900">
              Web Solutions for{" "}
              <span className="bg-gradient-to-r from-amber-500 to-orange-600 bg-clip-text text-transparent">
                Every Business Need
              </span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {whatWeCanBuild.map((item, idx) => {
              const IconComp = item.icon;
              return (
                <div
                  key={idx}
                  className="bg-[#F8F6F1] rounded-2xl shadow-sm border border-[#EBE6DD] hover:shadow-md transition-shadow h-full flex flex-col group overflow-hidden"
                >
                  <div className="relative h-48 w-full bg-gray-200 overflow-hidden">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-8 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="w-12 h-12 rounded-xl bg-orange-500/10 text-[#E86C14] flex items-center justify-center mb-5">
                        <IconComp className="w-6 h-6" />
                      </div>
                      <h3 className="text-2xl font-medium text-[#1e293b] mb-4">
                        {item.title}
                      </h3>
                      <div className="w-[85%] h-[2px] bg-[#1e293b]/30 mb-5 rounded-full" />
                      <p className="text-[#1e293b] font-medium leading-relaxed">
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

      {/* ──────────────────────────────────────────────────────────
          6. OUR WEBSITE DEVELOPMENT PROCESS (Sticky Timeline & Giant Numbers)
      ────────────────────────────────────────────────────────── */}
      <section className="relative w-full bg-white text-gray-900 z-10 py-24 md:py-40 border-t border-gray-100">
        <div className="container mx-auto px-6 md:px-12 lg:px-24">
          <div className="mb-20 md:mb-32 text-center flex flex-col items-center">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight text-gray-900">
              Our Website Development Process<br />
              <span className="text-[#E86C14]">From Idea to Launch</span>
            </h2>
            <p className="mt-6 text-lg md:text-xl text-gray-600 max-w-4xl leading-relaxed text-center font-medium mx-auto">
              A successful website starts with a clear understanding of your business and ends with a reliable digital experience for your customers. Our development process takes your project through structured stages—from initial discovery and planning to design, development, testing, launch, and ongoing support.
            </p>
          </div>

          <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 relative">
            {/* Left Sidebar (Sticky Timeline) */}
            <div className="lg:w-1/3 hidden lg:block">
              <div className="sticky top-40">
                <div className="space-y-6 relative ml-4">
                  {developmentProcess.map((step, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-5 cursor-pointer group py-1 relative"
                      onClick={() => {
                        const el = document.getElementById(
                          `process-step-${idx}`
                        );
                        if (el)
                          el.scrollIntoView({
                            behavior: "smooth",
                            block: "center",
                          });
                      }}
                    >
                      {/* Active Indicator Line */}
                      {activeStep === idx && (
                        <div className="absolute left-[-16px] top-0 bottom-0 w-[3px] bg-[#1e293b]" />
                      )}

                      {/* Number Node */}
                      <div className="shrink-0">
                        <span
                          className="text-3xl font-black italic transition-all duration-300"
                          style={{
                            WebkitTextStroke:
                              activeStep === idx
                                ? "1px #1e293b"
                                : "1px #9ca3af",
                            color: "transparent",
                          }}
                        >
                          {step.number}
                        </span>
                      </div>

                      {/* Text Node */}
                      <div className="pt-1.5 pr-4">
                        <span
                          className={`text-base transition-colors duration-300 ${
                            activeStep === idx
                              ? "text-[#1e293b] font-bold"
                              : "text-gray-500 font-medium group-hover:text-gray-700"
                          }`}
                        >
                          {step.title}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Content (Scrollable Details) */}
            <div className="lg:w-2/3 flex flex-col pt-4">
              {developmentProcess.map((step, idx) => (
                <motion.div
                  key={idx}
                  id={`process-step-${idx}`}
                  onViewportEnter={() => setActiveStep(idx)}
                  viewport={{ margin: "-40% 0px -40% 0px" }}
                  className="flex flex-col pb-24"
                >
                  {idx > 0 && <hr className="w-full border-gray-200 mb-16" />}

                  <div className="flex flex-col xl:flex-row gap-10 items-start">
                    <div className="flex-1 flex gap-6 md:gap-8 items-start">
                      <span
                        className="text-6xl md:text-7xl lg:text-[6rem] font-black italic leading-[0.85] shrink-0 select-none"
                        style={{
                          WebkitTextStroke: "2px #1e293b",
                          color: "transparent",
                        }}
                      >
                        {step.number}
                      </span>
                      <div className="flex flex-col gap-2">
                        <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-1 leading-snug">
                          {step.title}
                        </h3>
                        {/* @ts-ignore */}
                        {step.subtitle && (
                          <h4 className="text-lg md:text-xl font-medium text-[#E86C14] mb-4">
                            {/* @ts-ignore */}
                            {step.subtitle}
                          </h4>
                        )}
                        <div className="text-base md:text-lg text-gray-700 leading-relaxed font-normal">
                          {/* @ts-ignore */}
                          {step.content || step.description}
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ──────────────────────────────────────────────────────────
          7. WEBSITE REDESIGN SECTION (Theme-Consistent Spotlight)
      ────────────────────────────────────────────────────────── */}
      <section className="relative w-full z-0 bg-transparent text-gray-900 border-t border-gray-100">
        {/* Pure CSS Sticky Background - Curtain Reveal Scroll Animation */}
        <div className="absolute top-[-100vh] bottom-[-100vh] left-0 w-full -z-10">
          <div className="sticky top-0 w-full h-screen overflow-hidden bg-white">
            <div 
              className="absolute inset-0 bg-cover bg-center bg-no-repeat"
              style={{ backgroundImage: "url('/images/bac.png')" }}
            />
            <div className="absolute inset-0 bg-white/10 backdrop-blur-md z-0 pointer-events-none" />
          </div>
        </div>

        <div className="container relative z-20 mx-auto px-6 md:px-12 lg:px-24 py-24">
          <div className="max-w-5xl mx-auto bg-transparent rounded-3xl p-8 sm:p-12 lg:p-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl lg:whitespace-nowrap font-extrabold tracking-tight leading-tight text-gray-900 mb-6">
              Already Have a Website?{" "}
              <span className="bg-gradient-to-r from-orange-500 to-orange-700 bg-clip-text text-transparent">
                Let&apos;s Make It Better.
              </span>
            </h2>

            <p className="text-lg text-gray-700 leading-relaxed mb-6 font-medium lg:whitespace-nowrap">
              An outdated website can make it difficult for customers to
              understand your business or navigate your services.
            </p>

            <p className="text-base text-gray-600 mb-8 font-semibold">
              We can help modernize your existing website with:
            </p>

            {/* 8 Modernization Bullets Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
              {redesignPoints.map((point, pIdx) => (
                <div key={pIdx} className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-orange-500 shrink-0" />
                  <span className="text-base font-medium text-gray-800">
                    {point}
                  </span>
                </div>
              ))}
            </div>

            {/* Redesign CTA */}
            <div>
              <Button size="lg" className="rounded-full font-semibold px-8" asChild>
                <Link href="/contact" className="flex items-center gap-2">
                  Redesign My Website <ArrowRight className="w-4 h-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* ──────────────────────────────────────────────────────────
          8. FINAL CTA SECTION (Exact Match with ServicePageTemplate)
      ────────────────────────────────────────────────────────── */}
      <section className="py-24 relative z-10 overflow-hidden bg-gradient-to-br from-orange-600 via-[#D95F12] to-orange-900 text-white">
        <div className="container relative z-10 mx-auto px-6 md:px-12 lg:px-24 text-center">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight text-white">
            Ready to Build Your Digital Presence?
          </h2>
          <p className="text-xl text-white/90 max-w-2xl mx-auto mb-10 leading-relaxed mt-4">
            Whether you&apos;re starting a new business, upgrading an existing
            website, or looking for a complete web solution, we&apos;re ready to
            discuss your requirements.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button
              size="lg"
              className="rounded-full font-semibold px-8 bg-white text-orange-600 hover:bg-gray-100 shadow-xl"
              asChild
            >
              <Link href="/book" className="flex items-center gap-2">
                Start Your Project <ArrowRight className="w-4 h-4" />
              </Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="rounded-full font-semibold px-8 border-2 border-white text-white hover:bg-white/10 hover:text-white"
              asChild
            >
              <Link href="/contact" className="flex items-center gap-2">
                Talk to an Expert <ArrowRight className="w-4 h-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
