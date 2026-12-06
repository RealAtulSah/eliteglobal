import { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Search,
  Activity,
  Wrench,
  TrendingUp,
  LifeBuoy,
  ShieldCheck,
  Lightbulb,
  Layers,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { InteractiveServices } from "@/components/about/InteractiveServices";
import { SupportModelCards } from "@/components/about/SupportModelCards";

export const metadata: Metadata = {
  title: "About Us | Elite Global IT Services",
  description:
    "Learn more about Elite Global IT Services, your reliable IT partner for hardware, software, networks, cloud, cybersecurity, and managed IT services.",
};

const growthPillars = [
  {
    title: "Understanding Requirements",
    icon: ShieldCheck,
    desc: "We understand that every business has different technology requirements. A small business may need dependable day-to-day IT assistance, while a growing company may require network management, cloud solutions, security, and ongoing technical support.",
  },
  {
    title: "Practical Solutions",
    icon: Lightbulb,
    desc: "Our approach focuses on understanding what your business needs, identifying the actual technical challenge, and delivering a practical solution that fits your environment and budget.",
  },
  {
    title: "Flexible Structures",
    icon: Layers,
    desc: "Our support can be structured around ongoing monthly requirements, managed retainers, or one-time infrastructure projects depending on the nature and scope of the work.",
  },
];

const philosophySteps = [
  { title: "Understand", icon: Search, desc: "Analyze the core requirements." },
  { title: "Diagnose", icon: Activity, desc: "Identify root technical causes." },
  { title: "Resolve", icon: Wrench, desc: "Implement the correct fix." },
  { title: "Improve", icon: TrendingUp, desc: "Enhance system reliability." },
  { title: "Support", icon: LifeBuoy, desc: "Provide continuous care." },
];

export default function AboutPage() {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      {/* -- HERO (100% White Light Theme) -- */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#FFFFFF] via-[#F4F7FB] to-[#E8F2FC] pt-28 pb-20 lg:pt-36 lg:pb-24 border-b border-slate-200/80">
        <div
          className="absolute inset-0 pointer-events-none opacity-60"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(13,37,71,0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(13,37,71,0.035) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />
        <div className="absolute -top-28 -right-28 w-[440px] h-[440px] rounded-full bg-[#0768C7]/[0.08] blur-3xl pointer-events-none" />

        <div className="container relative z-10 mx-auto px-6 md:px-12 lg:px-16">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-[#0768C7]/25 text-[#0768C7] text-xs font-bold uppercase tracking-wider shadow-xs mb-6">
              <Sparkles className="w-3.5 h-3.5" />
              About Elite Global IT Services
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.08] text-[#0D2547] mb-6">
              Your Technology.{" "}
              <span className="text-[#0768C7]">Our Expertise.</span>
              <br />
              One Reliable IT Partner.
            </h1>

            <p className="text-base sm:text-lg md:text-xl text-slate-600 leading-relaxed max-w-3xl mx-auto mb-10">
              At Elite Global IT Services, our approach is simple: make technology easier to manage, more secure, and easier to rely on across every stage of your business growth.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button
                size="lg"
                asChild
                className="w-full sm:w-auto text-base px-8 py-6 bg-[#0768C7] hover:bg-[#0553A1] text-white shadow-[0_10px_28px_rgba(7,104,199,0.28)] border-0"
              >
                <Link href="/services">
                  Explore Our Services <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                asChild
                className="w-full sm:w-auto text-base px-8 py-6 bg-white border-slate-300 text-[#0D2547] hover:bg-[#F4F7FB] hover:border-[#0768C7] hover:text-[#0768C7]"
              >
                <Link href="/book">Talk to an IT Expert</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* -- WHO WE ARE SECTION -- */}
      <section className="relative overflow-hidden bg-white pt-14 mt-0 z-20">
        <div className="container relative z-10 mx-auto px-4 flex justify-center mb-[-70px] md:mb-[-110px]">
          <div className="w-full max-w-4xl">
            <div className="relative w-full h-[280px] md:h-[460px]">
              <Image
                src="/images/about-who-we-are.png"
                alt="Who We Are"
                fill
                className="object-contain object-bottom"
              />
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-b from-[#F4F7FB] to-[#E8F2FC] border-y border-slate-200 relative z-0 pt-24 md:pt-32 pb-20 px-6 text-center">
          <div className="max-w-4xl mx-auto flex flex-col items-center">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-[1.12] text-[#0D2547] mb-6">
              Built for Modern Business{" "}
              <span className="text-[#0768C7]">Reliability</span>
            </h2>

            <div className="bg-white text-[#0D2547] border border-[#0768C7]/20 font-semibold px-6 py-3 rounded-full text-sm md:text-base mb-10 shadow-sm">
              At Elite Global IT Services, our approach is simple: make technology easier to manage and easier to rely on.
            </div>

            <div className="space-y-5 text-slate-700 text-base sm:text-lg leading-relaxed max-w-3xl mx-auto text-left sm:text-center">
              <p>
                Modern businesses depend on technology at every level, from the workstations employees use every day to the networks, cloud environments, applications, and security systems operating behind the scenes.
              </p>
              <p>
                We provide a broad range of IT support and technology services that help businesses address everyday technical problems, maintain their IT environments, improve performance, and adapt to changing technology requirements.
              </p>
              <p>
                Whether you need help with a single technical issue, ongoing IT support, infrastructure upgrades, or a larger technology project, our services are designed to deliver the right level of assistance for your organization.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* -- WHAT WE DO SECTION -- */}
      <InteractiveServices />

      {/* -- COMMITTED TO EVERY STAGE OF YOUR GROWTH (WHITE LIGHT THEME) -- */}
      <section className="py-24 md:py-28 bg-white relative overflow-hidden border-t border-slate-200/80">
        <div className="container relative z-10 mx-auto px-6 max-w-7xl">
          <div className="text-center mb-16">
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#E8F2FC] text-[#0768C7] text-xs font-bold uppercase tracking-wider mb-4">
              Our Approach
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#0D2547] mb-4">
              Committed to Every Stage of{" "}
              <span className="text-[#0768C7]">Your Growth</span>
            </h2>
            <p className="text-slate-600 font-medium text-lg lg:text-xl">
              IT Support Built Around Your Business
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
            {growthPillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="group relative rounded-[28px] p-8 md:p-10 flex flex-col text-left h-full bg-[#F4F7FB] hover:bg-white border border-slate-200/90 hover:border-[#0768C7]/40 hover:shadow-[0_20px_45px_rgba(7,104,199,0.12)] hover:-translate-y-1 transition-all duration-300"
                >
                  <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-[#0768C7] to-[#0D2547] text-white shadow-[0_10px_25px_rgba(7,104,199,0.28)] mb-7 flex items-center justify-center group-hover:scale-105 transition-transform duration-300">
                    <Icon className="w-9 h-9" />
                  </div>
                  <h3 className="text-2xl font-bold text-[#0D2547] mb-4 tracking-tight group-hover:text-[#0768C7] transition-colors">
                    {pillar.title}
                  </h3>
                  <p className="text-slate-600 leading-relaxed text-base">
                    {pillar.desc}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="flex justify-center md:justify-end mt-12">
            <Button
              asChild
              className="rounded-full bg-[#0768C7] hover:bg-[#0553A1] text-white font-bold px-8 py-6 text-sm uppercase tracking-wider shadow-[0_8px_24px_rgba(7,104,199,0.25)] transition-all border-0"
            >
              <Link href="/book">
                Contact Us <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* -- OUR SUPPORT MODEL SECTION -- */}
      <section className="py-16 md:py-24 relative bg-[#F4F7FB] border-t border-slate-200/80 overflow-hidden text-[#0D2547]">
        <div className="container mx-auto px-4 max-w-5xl text-center mb-10 md:mb-12">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#0D2547] mb-4 leading-[1.12]">
            Remote When You Need It. <br className="hidden md:block" />
            <span className="text-[#0768C7]">On-Site When It Matters.</span>
          </h2>

          <div className="space-y-2 text-slate-600 max-w-2xl mx-auto text-base sm:text-lg leading-relaxed">
            <p>
              Not every IT problem requires a technician at your location, and not every problem can be solved remotely.
            </p>
            <p className="font-semibold text-[#0D2547]">
              That is where our flexible support model comes in.
            </p>
          </div>
        </div>

        <SupportModelCards />

        <div className="container mx-auto px-4 max-w-5xl text-center mt-10">
          <p className="font-semibold text-[#0D2547] text-base sm:text-lg">
            This Remote + On-Site approach is a core part of how Elite Global IT Services supports its customers.
          </p>
        </div>
      </section>

      {/* -- OUR SERVICE PHILOSOPHY & BUSINESS GOALS -- */}
      <section className="py-20 md:py-28 relative bg-white border-t border-slate-200/80">
        <div className="container mx-auto px-4 max-w-7xl text-center">
          <div className="mb-16">
            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-[#0D2547] mx-auto mb-8 tracking-tight leading-[1.1]">
              Solve the Problem. Strengthen the Environment.
              <br />
              <span className="text-[#0768C7]">Support the Business.</span>
            </h2>
            <div className="text-slate-600 space-y-4 text-lg leading-relaxed max-w-3xl mx-auto">
              <p>
                We believe good IT support should not only focus on fixing what is broken.
              </p>
              <p>
                It should also help businesses understand their technology, reduce recurring problems, improve reliability, and prepare for future requirements.
              </p>
            </div>

            <div className="my-20 relative w-full">
              <div className="hidden md:block absolute top-[43px] left-[10%] right-[10%] h-[2px] bg-slate-200 z-0" />

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-10 md:gap-4 relative z-10">
                {philosophySteps.map((step) => (
                  <div
                    key={step.title}
                    className="flex flex-col items-center text-center group"
                  >
                    <div className="relative mb-6">
                      <div className="absolute inset-0 rounded-[26px] bg-gradient-to-b from-[#3B95F2] to-[#0768C7] blur-xl opacity-25 group-hover:opacity-60 group-hover:scale-125 transition-all duration-500 -z-10 pointer-events-none" />

                      <div className="w-[86px] h-[86px] rounded-[26px] bg-gradient-to-b from-[#2B8AF0] via-[#0768C7] to-[#0D2547] border-t border-white/35 flex items-center justify-center relative z-10 shadow-[inset_0_1.5px_1px_rgba(255,255,255,0.45),0_14px_28px_-6px_rgba(7,104,199,0.42)] group-hover:-translate-y-2 group-hover:scale-105 group-hover:shadow-[inset_0_1.5px_1px_rgba(255,255,255,0.55),0_22px_36px_-6px_rgba(7,104,199,0.55)] transition-all duration-300">
                        <step.icon className="w-9 h-9 text-white stroke-[2.2] group-hover:scale-110 transition-transform duration-300" />
                      </div>
                    </div>

                    <h3 className="text-xl font-bold text-[#0D2547] mb-2 tracking-tight group-hover:text-[#0768C7] transition-colors duration-300">
                      {step.title}
                    </h3>
                    <p className="text-sm text-slate-600 px-2 leading-relaxed max-w-[190px]">
                      {step.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <p className="text-slate-600 text-lg leading-relaxed max-w-3xl mx-auto mt-10">
              This means addressing immediate technical problems while also looking at how the overall IT environment can work better for the business.
            </p>
          </div>

          <div className="border-t border-slate-200 pt-16 text-center">
            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-[#0D2547] tracking-tight leading-[1.1] mb-8">
              Technology Should{" "}
              <span className="text-[#0768C7]">Enable Growth</span>,
              <br />
              Not Get in the Way
            </h2>
            <div className="text-slate-600 space-y-4 text-lg leading-relaxed max-w-3xl mx-auto">
              <p>
                When IT works properly, employees can focus on their work, customers receive better service, and businesses operate with greater confidence.
              </p>
              <p>
                Our goal is to help create that environment by providing dependable technical support across the systems and infrastructure your business relies on.
              </p>
              <p>
                Whether you are dealing with an urgent technical issue, planning an IT upgrade, moving to the cloud, improving network performance, strengthening cybersecurity, or looking for ongoing IT management, Elite Global IT Services is built to support your technology needs.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* -- FINAL CTA (WHITE LIGHT THEME) -- */}
      <section className="py-20 bg-[#F4F7FB] border-t border-slate-200/80">
        <div className="container mx-auto px-6 md:px-12 lg:px-16 max-w-5xl">
          <div className="rounded-[32px] bg-gradient-to-br from-[#FFFFFF] via-[#F4F7FB] to-[#E8F2FC] border border-slate-200 p-10 md:p-16 text-center shadow-[0_20px_50px_rgba(13,37,71,0.06)]">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-[1.12] text-[#0D2547]">
              Let&apos;s Build a Better IT Experience{" "}
              <span className="text-[#0768C7]">for Your Business</span>
            </h2>
            <p className="text-lg sm:text-xl text-slate-600 max-w-3xl mx-auto my-7 leading-relaxed">
              Your technology is an essential part of how your business operates. With the right support, it becomes a reliable foundation for productivity, security, and growth.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button
                size="lg"
                className="rounded-full font-bold px-8 py-6 bg-[#0768C7] hover:bg-[#0553A1] text-white shadow-[0_8px_24px_rgba(7,104,199,0.25)] border-0"
                asChild
              >
                <Link href="/book" className="flex items-center gap-2">
                  Talk to an IT Expert <ArrowRight className="w-4 h-4" />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="rounded-full font-bold px-8 py-6 bg-white border-slate-300 text-[#0D2547] hover:border-[#0768C7] hover:text-[#0768C7] hover:bg-white"
                asChild
              >
                <Link href="/services">Explore Our Services</Link>
              </Button>
            </div>

            <p className="mt-8 text-[#0768C7] font-semibold text-base sm:text-lg">
              Reliable Technology. Responsive Support. Better Business.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
