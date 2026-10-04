import { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Target, HeadphonesIcon, Search, Lightbulb, CalendarRange, Activity, Wrench, TrendingUp, LifeBuoy } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { ParticleNetwork } from "@/components/ui/ParticleNetwork";
import { InteractiveServices } from "@/components/about/InteractiveServices";
import { SupportModelCards } from "@/components/about/SupportModelCards";

export const metadata: Metadata = {
  title: "About Us | Elite Global IT Services",
  description: "Learn more about Elite Global IT Services, your reliable IT partner for hardware, software, networks, cloud, cybersecurity, and managed IT services.",
};

export default function AboutPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <section className="relative flex flex-col items-center justify-start md:justify-center min-h-0 md:min-h-screen pt-16 pb-12 md:pt-0 md:pb-0 overflow-hidden">
        <video 
          autoPlay 
          loop 
          muted 
          playsInline 
          preload="auto"
          poster="/posters/about-hero-new.webp"
          className="absolute inset-0 w-full h-full object-cover z-0"
        >
          <source src="/videos/about-hero-new.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-grid-white/[0.02] bg-[length:32px_32px] z-0" />
        <div className="absolute inset-0 z-0">
          <ParticleNetwork />
        </div>
        <div className="absolute bottom-0 left-0 w-full h-[40vh] bg-gradient-to-t from-white via-white/80 to-transparent z-[5] pointer-events-none" />
        
        <div className="container relative z-10 mx-auto px-6 md:px-12 lg:px-24 flex flex-col lg:flex-row items-center">
          <div className="flex-1 text-center lg:text-left max-w-3xl lg:mr-auto">
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mt-8">
              <Button size="lg" asChild className="w-full sm:w-auto text-lg px-8 shadow-[0_0_20px_rgba(232,108,20,0.4)] hover:shadow-[0_0_30px_rgba(232,108,20,0.6)] transition-all">
                <Link href="/services">
                  Explore Our Services <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild className="w-full sm:w-auto text-lg px-8 border-white/10 hover:bg-white/5">
                <Link href="/book">Talk to an IT Expert</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* ── WHO WE ARE SECTION (Digital SWARAJ Theme) ── */}
      <section className="relative overflow-hidden bg-white pt-16 mt-0 z-20">
        {/* Top White Section for the Image */}
        <div className="container relative z-10 mx-auto px-4 flex justify-center mb-[-80px] md:mb-[-120px]">
          <div className="w-full max-w-4xl">
            <div className="relative w-full h-[300px] md:h-[500px]">
              <Image 
                src="/images/about-who-we-are.png" 
                alt="Who We Are"
                fill 
                className="object-contain object-bottom" 
              />
            </div>
          </div>
        </div>

        {/* Bottom Orange Section */}
        <div className="bg-[#E86C14] relative z-0 pt-28 md:pt-36 pb-20 px-6 text-center">
          <div className="max-w-4xl mx-auto flex flex-col items-center">
            <h3 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.1] text-white">
              Your Technology. <br className="hidden md:block" />
              <span className="text-white">Our Expertise. One Reliable IT Partner.</span>
            </h3>
            
            <div className="bg-white text-[#1E3A8A] font-semibold px-6 py-3 rounded-full text-sm md:text-base mb-10 shadow-md">
              At Elite Global IT Services, our approach is simple: make technology easier to manage and easier to rely on.
            </div>

            <div className="space-y-6 text-white/95 text-lg md:text-xl leading-relaxed mb-10 max-w-4xl mx-auto text-justify">
              <p>Modern businesses depend on technology at every level—from the computers employees use every day to the networks, cloud environments, applications, and security systems operating behind the scenes.</p>
              <p>We provide a broad range of IT support and technology services that help businesses address everyday technical problems, maintain their IT environments, improve performance, and adapt to changing technology requirements.</p>
              <p>Whether you need help with a single technical issue, ongoing IT support, infrastructure improvements, or a larger technology project, our services are designed to provide the right level of assistance for your business.</p>
            </div>
          </div>
        </div>
      </section>

      {/* What We Do Section */}
      <InteractiveServices />

      {/* Our Approach Section */}
      <section className="py-24 md:py-36 relative overflow-hidden">
        {/* Background Video (12280043_1920_1080_30fps.mp4) */}
        <video 
          autoPlay 
          loop 
          muted 
          playsInline 
          preload="auto"
          poster="/posters/12280043_1920_1080_30fps.webp"
          className="absolute inset-0 w-full h-full object-cover z-0"
        >
          <source src="/videos/12280043_1920_1080_30fps.mp4" type="video/mp4" />
        </video>

        {/* Cinematic overlay with exact user color #050d1b */}
        <div className="absolute inset-0 bg-[#050d1b]/80 z-0" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#050d1b] via-transparent to-[#050d1b] z-0" />

        <div className="container relative z-10 mx-auto px-6 max-w-7xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white mb-4">
              Committed to Every Stage of <span className="bg-gradient-to-r from-[#FF7A00] to-[#FFA800] bg-clip-text text-transparent">Your Growth</span>
            </h2>
            <p className="text-blue-200/90 font-medium text-lg lg:text-xl">
              IT Support Built Around Your Business
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
            {/* Card 1 */}
            <div className="relative rounded-[32px] p-8 md:p-10 flex flex-col text-left group h-full transition-all duration-700 group-hover:-translate-y-1.5 cursor-pointer group-hover:shadow-[0_20px_50px_rgba(255,122,0,0.35)]">
              {/* Normal State Background (Navy + Bottom Fade to #050d1b with blur) */}
              <div className="absolute inset-0 rounded-[32px] overflow-hidden pointer-events-none transition-opacity duration-700 group-hover:opacity-0 -z-20">
                {/* Card Container (Top/Side Borders & Background that fade and blur out at bottom seamlessly) */}
                <div 
                  className="absolute inset-0 rounded-t-[32px] bg-[#0c1e3d]/85 backdrop-blur-xl border-t border-x border-white/10 pointer-events-none"
                  style={{
                    maskImage: 'linear-gradient(to bottom, black 0%, black 45%, rgba(0,0,0,0.85) 60%, rgba(0,0,0,0.5) 75%, rgba(0,0,0,0.18) 90%, transparent 100%)',
                    WebkitMaskImage: 'linear-gradient(to bottom, black 0%, black 45%, rgba(0,0,0,0.85) 60%, rgba(0,0,0,0.5) 75%, rgba(0,0,0,0.18) 90%, transparent 100%)'
                  }}
                />
                
                {/* Ultra-Smooth Scrim Gradient Layer into #050d1b (No lines, perfectly feathered) */}
                <div 
                  className="absolute inset-x-0 bottom-0 h-3/4 pointer-events-none"
                  style={{
                    background: 'linear-gradient(to top, #050d1b 0%, rgba(5, 13, 27, 0.95) 20%, rgba(5, 13, 27, 0.8) 40%, rgba(5, 13, 27, 0.5) 60%, rgba(5, 13, 27, 0.2) 80%, rgba(5, 13, 27, 0.05) 92%, transparent 100%)'
                  }}
                />
              </div>

              {/* Hover State Background: Smooth Blurred Expanding Wave from Top-Left */}
              <div className="absolute inset-0 rounded-[32px] overflow-hidden pointer-events-none -z-10">
                {/* Soft blurred glowing wave expanding from top-left */}
                <div 
                  className="absolute top-0 left-0 -translate-x-1/2 -translate-y-1/2 w-[460%] aspect-square rounded-full blur-[40px] scale-0 opacity-40 group-hover:scale-100 group-hover:opacity-100 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] pointer-events-none" 
                  style={{
                    background: 'radial-gradient(circle at center, #FF8A1E 0%, #FF6D00 45%, #E65100 70%, rgba(230, 81, 0, 0.6) 82%, rgba(230, 81, 0, 0.15) 92%, transparent 100%)'
                  }}
                />
                {/* Full solid background fill smoothly fading in under the wave to guarantee rich 100% coverage */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#FF8A1E] via-[#FF6D00] to-[#D95F12] opacity-0 group-hover:opacity-100 transition-opacity duration-600 delay-150 ease-out -z-10" />
              </div>

              {/* Content Overlay (100% Sharp & Crisp on Top) */}
              <div className="relative z-10 flex flex-col h-full">
                {/* Badge: Orange on normal, White on hover */}
                <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-[#E65100] via-[#FF7A00] to-[#FF9E00] group-hover:from-white group-hover:to-white p-[3px] shadow-[0_10px_25px_rgba(255,122,0,0.4)] group-hover:shadow-[0_10px_30px_rgba(0,0,0,0.2)] mx-auto mb-8 flex items-center justify-center group-hover:scale-105 transition-all duration-500">
                  <div className="w-full h-full rounded-full bg-gradient-to-br from-[#FF7A00] to-[#E65100] group-hover:from-white group-hover:to-white flex items-center justify-center border-2 border-white/25 group-hover:border-transparent transition-all duration-500">
                    <svg className="w-12 h-12 text-white group-hover:text-[#E86C14] transition-colors duration-500" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M24 6L38 12V24C38 33 24 40 24 40C24 40 10 33 10 24V12L24 6Z" />
                      <circle cx="24" cy="22" r="4" />
                      <path d="M24 14V18" />
                      <path d="M24 26V30" />
                      <path d="M16 22H20" />
                      <path d="M28 22H32" />
                      <circle cx="24" cy="12" r="1.5" fill="currentColor" />
                      <circle cx="24" cy="32" r="1.5" fill="currentColor" />
                      <circle cx="14" cy="22" r="1.5" fill="currentColor" />
                      <circle cx="34" cy="22" r="1.5" fill="currentColor" />
                    </svg>
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-white mb-4 tracking-tight drop-shadow-sm">Understanding Requirements</h3>
                <p className="text-white/85 group-hover:text-white leading-relaxed text-base drop-shadow-sm transition-colors duration-500 text-justify">
                  We understand that every business has different technology requirements. A small business may need dependable day-to-day IT assistance, while a growing company may require network management, cloud solutions, security, and ongoing technical support.
                </p>
              </div>
            </div>
            
            {/* Card 2 */}
            <div className="relative rounded-[32px] p-8 md:p-10 flex flex-col text-left group h-full transition-all duration-700 group-hover:-translate-y-1.5 cursor-pointer group-hover:shadow-[0_20px_50px_rgba(255,122,0,0.35)]">
              {/* Normal State Background (Navy + Bottom Fade to #050d1b with blur) */}
              <div className="absolute inset-0 rounded-[32px] overflow-hidden pointer-events-none transition-opacity duration-700 group-hover:opacity-0 -z-20">
                {/* Card Container (Top/Side Borders & Background that fade and blur out at bottom seamlessly) */}
                <div 
                  className="absolute inset-0 rounded-t-[32px] bg-[#0c1e3d]/85 backdrop-blur-xl border-t border-x border-white/10 pointer-events-none"
                  style={{
                    maskImage: 'linear-gradient(to bottom, black 0%, black 45%, rgba(0,0,0,0.85) 60%, rgba(0,0,0,0.5) 75%, rgba(0,0,0,0.18) 90%, transparent 100%)',
                    WebkitMaskImage: 'linear-gradient(to bottom, black 0%, black 45%, rgba(0,0,0,0.85) 60%, rgba(0,0,0,0.5) 75%, rgba(0,0,0,0.18) 90%, transparent 100%)'
                  }}
                />
                
                {/* Ultra-Smooth Scrim Gradient Layer into #050d1b (No lines, perfectly feathered) */}
                <div 
                  className="absolute inset-x-0 bottom-0 h-3/4 pointer-events-none"
                  style={{
                    background: 'linear-gradient(to top, #050d1b 0%, rgba(5, 13, 27, 0.95) 20%, rgba(5, 13, 27, 0.8) 40%, rgba(5, 13, 27, 0.5) 60%, rgba(5, 13, 27, 0.2) 80%, rgba(5, 13, 27, 0.05) 92%, transparent 100%)'
                  }}
                />
              </div>

              {/* Hover State Background: Smooth Blurred Expanding Wave from Top-Left */}
              <div className="absolute inset-0 rounded-[32px] overflow-hidden pointer-events-none -z-10">
                {/* Soft blurred glowing wave expanding from top-left */}
                <div 
                  className="absolute top-0 left-0 -translate-x-1/2 -translate-y-1/2 w-[460%] aspect-square rounded-full blur-[40px] scale-0 opacity-40 group-hover:scale-100 group-hover:opacity-100 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] pointer-events-none" 
                  style={{
                    background: 'radial-gradient(circle at center, #FF8A1E 0%, #FF6D00 45%, #E65100 70%, rgba(230, 81, 0, 0.6) 82%, rgba(230, 81, 0, 0.15) 92%, transparent 100%)'
                  }}
                />
                {/* Full solid background fill smoothly fading in under the wave to guarantee rich 100% coverage */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#FF8A1E] via-[#FF6D00] to-[#D95F12] opacity-0 group-hover:opacity-100 transition-opacity duration-600 delay-150 ease-out -z-10" />
              </div>

              {/* Content Overlay (100% Sharp & Crisp on Top) */}
              <div className="relative z-10 flex flex-col h-full">
                {/* Badge: Orange on normal, White on hover */}
                <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-[#E65100] via-[#FF7A00] to-[#FF9E00] group-hover:from-white group-hover:to-white p-[3px] shadow-[0_10px_25px_rgba(255,122,0,0.4)] group-hover:shadow-[0_10px_30px_rgba(0,0,0,0.2)] mx-auto mb-8 flex items-center justify-center group-hover:scale-105 transition-all duration-500">
                  <div className="w-full h-full rounded-full bg-gradient-to-br from-[#FF7A00] to-[#E65100] group-hover:from-white group-hover:to-white flex items-center justify-center border-2 border-white/25 group-hover:border-transparent transition-all duration-500">
                    <svg className="w-12 h-12 text-white group-hover:text-[#E86C14] transition-colors duration-500" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M24 6L38 12V24C38 33 24 40 24 40C24 40 10 33 10 24V12L24 6Z" />
                      <rect x="18" y="21" width="12" height="10" rx="2" />
                      <path d="M21 21V18C21 16.34 22.34 15 24 15C25.66 15 27 16.34 27 18V21" />
                      <circle cx="24" cy="26" r="1.2" fill="currentColor" />
                    </svg>
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-white mb-4 tracking-tight drop-shadow-sm">Practical Solutions</h3>
                <p className="text-white/85 group-hover:text-white leading-relaxed text-base drop-shadow-sm transition-colors duration-500 text-justify">
                  That's why our approach focuses on understanding what your business needs, identifying the actual technical challenge, and providing a practical solution that fits your environment.
                </p>
              </div>
            </div>

            {/* Card 3 */}
            <div className="relative rounded-[32px] p-8 md:p-10 flex flex-col text-left group h-full transition-all duration-700 group-hover:-translate-y-1.5 cursor-pointer group-hover:shadow-[0_20px_50px_rgba(255,122,0,0.35)]">
              {/* Normal State Background (Navy + Bottom Fade to #050d1b with blur) */}
              <div className="absolute inset-0 rounded-[32px] overflow-hidden pointer-events-none transition-opacity duration-700 group-hover:opacity-0 -z-20">
                {/* Card Container (Top/Side Borders & Background that fade and blur out at bottom seamlessly) */}
                <div 
                  className="absolute inset-0 rounded-t-[32px] bg-[#0c1e3d]/85 backdrop-blur-xl border-t border-x border-white/10 pointer-events-none"
                  style={{
                    maskImage: 'linear-gradient(to bottom, black 0%, black 45%, rgba(0,0,0,0.85) 60%, rgba(0,0,0,0.5) 75%, rgba(0,0,0,0.18) 90%, transparent 100%)',
                    WebkitMaskImage: 'linear-gradient(to bottom, black 0%, black 45%, rgba(0,0,0,0.85) 60%, rgba(0,0,0,0.5) 75%, rgba(0,0,0,0.18) 90%, transparent 100%)'
                  }}
                />
                
                {/* Ultra-Smooth Scrim Gradient Layer into #050d1b (No lines, perfectly feathered) */}
                <div 
                  className="absolute inset-x-0 bottom-0 h-3/4 pointer-events-none"
                  style={{
                    background: 'linear-gradient(to top, #050d1b 0%, rgba(5, 13, 27, 0.95) 20%, rgba(5, 13, 27, 0.8) 40%, rgba(5, 13, 27, 0.5) 60%, rgba(5, 13, 27, 0.2) 80%, rgba(5, 13, 27, 0.05) 92%, transparent 100%)'
                  }}
                />
              </div>

              {/* Hover State Background: Smooth Blurred Expanding Wave from Top-Left */}
              <div className="absolute inset-0 rounded-[32px] overflow-hidden pointer-events-none -z-10">
                {/* Soft blurred glowing wave expanding from top-left */}
                <div 
                  className="absolute top-0 left-0 -translate-x-1/2 -translate-y-1/2 w-[460%] aspect-square rounded-full blur-[40px] scale-0 opacity-40 group-hover:scale-100 group-hover:opacity-100 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] pointer-events-none" 
                  style={{
                    background: 'radial-gradient(circle at center, #FF8A1E 0%, #FF6D00 45%, #E65100 70%, rgba(230, 81, 0, 0.6) 82%, rgba(230, 81, 0, 0.15) 92%, transparent 100%)'
                  }}
                />
                {/* Full solid background fill smoothly fading in under the wave to guarantee rich 100% coverage */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#FF8A1E] via-[#FF6D00] to-[#D95F12] opacity-0 group-hover:opacity-100 transition-opacity duration-600 delay-150 ease-out -z-10" />
              </div>

              {/* Content Overlay (100% Sharp & Crisp on Top) */}
              <div className="relative z-10 flex flex-col h-full">
                {/* Badge: Orange on normal, White on hover */}
                <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-[#E65100] via-[#FF7A00] to-[#FF9E00] group-hover:from-white group-hover:to-white p-[3px] shadow-[0_10px_25px_rgba(255,122,0,0.4)] group-hover:shadow-[0_10px_30px_rgba(0,0,0,0.2)] mx-auto mb-8 flex items-center justify-center group-hover:scale-105 transition-all duration-500">
                  <div className="w-full h-full rounded-full bg-gradient-to-br from-[#FF7A00] to-[#E65100] group-hover:from-white group-hover:to-white flex items-center justify-center border-2 border-white/25 group-hover:border-transparent transition-all duration-500">
                    <svg className="w-12 h-12 text-white group-hover:text-[#E86C14] transition-colors duration-500" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="8" y="10" width="32" height="24" rx="3" />
                      <path d="M14 38H34" />
                      <path d="M24 34V38" />
                      <path d="M14 26L20 20L26 24L34 16" />
                      <polyline points="28 16 34 16 34 22" />
                    </svg>
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-white mb-4 tracking-tight drop-shadow-sm">Flexible Structures</h3>
                <p className="text-white/85 group-hover:text-white leading-relaxed text-base drop-shadow-sm transition-colors duration-500 text-justify">
                  Our support can be structured around ongoing monthly requirements or one-time projects, depending on the nature and scope of the work.
                </p>
              </div>
            </div>
          </div>

          {/* Bottom Action Button */}
          <div className="flex justify-end mt-12">
            <Button asChild className="rounded-full bg-[#FF7A00] hover:bg-[#E66900] text-white font-bold px-8 py-6 text-sm uppercase tracking-wider shadow-[0_4px_25px_rgba(255,122,0,0.4)] transition-all">
              <Link href="/book">Contact Us</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Our Support Model Section (White Background + Edge-to-Edge Sliding Interactive Cards) */}
      <section className="py-14 md:py-20 relative bg-white overflow-hidden text-gray-900">
        <div className="container mx-auto px-4 max-w-5xl text-center mb-10 md:mb-12">
          <p className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-gray-900 mb-4 leading-[1.15]">
            Remote When You Need It. <br className="hidden md:block" />
            <span className="text-[#E86C14]">On-Site When It Matters.</span>
          </p>
          
          <div className="space-y-2 text-gray-600 max-w-2xl mx-auto text-base sm:text-lg leading-relaxed text-justify">
            <p>Not every IT problem requires a technician at your location—and not every problem can be solved remotely.</p>
            <p className="font-semibold text-gray-800">That's where our flexible support model comes in.</p>
          </div>
        </div>
        
        {/* Full-bleed Edge-to-Edge Interactive Support Cards (Coordinated Diagonal Balance) */}
        <SupportModelCards />
        
        {/* Bottom Closing Note */}
        <div className="container mx-auto px-4 max-w-5xl text-center mt-10">
          <p className="font-semibold text-gray-800 text-base sm:text-lg">
            This Remote + On-Site approach is a core part of how Elite Global IT Services supports its customers.
          </p>
        </div>
      </section>

      {/* Our Service Philosophy & Business Goals */}
      <section className="py-20 md:py-32 relative bg-gray-50">
        <div className="container mx-auto px-2 max-w-7xl text-center">
          <div className="mb-16">
            <p className="text-4xl sm:text-5xl lg:text-6xl font-bold text-black mx-auto mb-8 tracking-tight leading-[1.1]">
              <span className="whitespace-nowrap">Solve the Problem. Strengthen the Environment.</span><br /><span className="text-[#E86C14]">Support the Business.</span>
            </p>
            <div className="text-gray-700 space-y-4 text-lg leading-relaxed max-w-3xl mx-auto text-justify">
              <p>We believe good IT support shouldn't only focus on fixing what's broken.</p>
              <p>It should also help businesses understand their technology, reduce recurring problems, improve reliability, and prepare for future requirements.</p>
            </div>
            
            <div className="my-20 relative w-full">
              {/* Horizontal Line connecting all nodes cleanly across the centers */}
              <div className="hidden md:block absolute top-[43px] left-[10%] right-[10%] h-[2px] bg-slate-200 z-0"></div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-10 md:gap-0 relative z-10">
                {[
                  { title: "Understand", icon: Search, desc: "Analyze the core requirements." },
                  { title: "Diagnose", icon: Activity, desc: "Identify root technical causes." },
                  { title: "Resolve", icon: Wrench, desc: "Implement the correct fix." },
                  { title: "Improve", icon: TrendingUp, desc: "Enhance system reliability." },
                  { title: "Support", icon: LifeBuoy, desc: "Provide continuous care." }
                ].map((step, idx) => (
                  <div key={idx} className="flex flex-col items-center text-center group cursor-pointer">
                    {/* Squircle Badge Container */}
                    <div className="relative mb-6">
                      {/* Ambient Warm Orange Backlight Glow on hover */}
                      <div className="absolute inset-0 rounded-[26px] bg-gradient-to-b from-[#FFA126] to-[#E85B0A] blur-xl opacity-35 group-hover:opacity-80 group-hover:scale-125 transition-all duration-500 -z-10 pointer-events-none" />
                      
                      {/* 3D Tactile Squircle Badge */}
                      <div className="w-[86px] h-[86px] rounded-[26px] bg-gradient-to-b from-[#FFA126] via-[#FF7B00] to-[#E8590C] border-t border-white/35 flex items-center justify-center relative z-10 shadow-[inset_0_1.5px_1px_rgba(255,255,255,0.45),inset_0_-2px_6px_rgba(200,60,0,0.35),0_14px_28px_-6px_rgba(242,107,15,0.48),0_6px_14px_-2px_rgba(242,107,15,0.28)] group-hover:-translate-y-2 group-hover:scale-105 group-hover:shadow-[inset_0_1.5px_1px_rgba(255,255,255,0.6),inset_0_-2px_6px_rgba(200,60,0,0.3),0_22px_36px_-6px_rgba(242,107,15,0.65),0_8px_18px_-2px_rgba(242,107,15,0.35)] transition-all duration-300">
                        <step.icon className="w-9 h-9 text-white stroke-[2.4] group-hover:scale-110 transition-transform duration-300 drop-shadow-[0_2px_4px_rgba(0,0,0,0.15)]" />
                      </div>
                    </div>

                    <h4 className="text-xl font-bold text-[#0B1120] mb-2 tracking-tight group-hover:text-[#E86C14] transition-colors duration-300">{step.title}</h4>
                    <p className="text-sm text-gray-500 px-2 leading-relaxed max-w-[190px]">{step.desc}</p>
                  </div>
                ))}
              </div>
            </div>
            <p className="text-gray-700 text-lg leading-relaxed max-w-none mx-auto mt-16 lg:whitespace-nowrap">
              This means addressing immediate technical problems while also looking at how the overall IT environment can work better for the business.
            </p>
          </div>

          <div className="border-t border-gray-200 pt-16 text-center">
            <p className="text-4xl sm:text-5xl lg:text-6xl font-bold text-black tracking-tight leading-[1.1] mb-8">
              Technology Should <span className="text-[#E86C14]">Enable Growth</span>,<br />Not Get in the Way
            </p>
            <div className="text-gray-700 space-y-4 text-lg leading-relaxed max-w-3xl mx-auto text-justify">
              <p>When IT works properly, employees can focus on their work, customers can receive better service, and businesses can operate with greater confidence.</p>
              <p>Our goal is to help create that environment by providing dependable technical support across the systems and infrastructure your business relies on.</p>
              <p>Whether you're dealing with an urgent technical issue, planning an IT upgrade, moving to the cloud, improving network performance, strengthening cybersecurity, or looking for ongoing IT management, Elite Global IT Services is built to support your technology needs.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 relative overflow-hidden bg-gradient-to-br from-orange-600 via-[#D95F12] to-orange-900">
        <div className="absolute inset-0 bg-[url('/images/noise.png')] opacity-10 mix-blend-overlay" />
        
        <div className="container relative z-10 mx-auto px-6 md:px-12 lg:px-24 text-center max-w-5xl">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.1] text-white">
            Let's Build a Better IT Experience for Your Business
          </h2>
          <p className="text-xl text-white/90 max-w-3xl mx-auto my-8 leading-relaxed">
            Your technology is an essential part of how your business operates. With the right support, it can become a reliable foundation for productivity, security, and growth.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button size="lg" className="rounded-full font-semibold px-8 bg-white text-orange-600 hover:bg-gray-100 shadow-xl" asChild>
              <Link href="/book" className="flex items-center gap-2">
                Talk to an IT Expert <ArrowRight className="w-4 h-4" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" className="rounded-full font-semibold px-8 border-2 border-white text-white hover:bg-white/10 hover:text-white" asChild>
              <Link href="/services">
                Explore Our Services
              </Link>
            </Button>
          </div>
          
          <p className="mt-8 text-white/80 font-medium text-lg">
            Reliable Technology. Responsive Support. Better Business.
          </p>
        </div>
      </section>
    </div>
  );
}
