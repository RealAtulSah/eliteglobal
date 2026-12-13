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
      {/* -- HERO (White Light Theme) -- */}
      <section className="bg-gradient-to-b from-[#FFFFFF] to-[#F4F7FB] pt-24 pb-12 sm:pt-28 sm:pb-16 lg:pt-36 lg:pb-24 border-b border-slate-200">
        <div className="container mx-auto px-4 sm:px-6 md:px-12 lg:px-16">
          <div className="max-w-4xl mx-auto text-left sm:text-center">
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.08] text-[#0D2547] mb-5 sm:mb-6">
              Your Technology.{" "}
              <span className="text-[#0768C7]">Our Expertise.</span>{" "}
              <br className="hidden sm:block" />
              One Reliable IT Partner.
            </h1>

            <p className="text-base sm:text-lg md:text-xl text-slate-600 leading-relaxed max-w-3xl sm:mx-auto mb-8 sm:mb-10">
              At Elite Global IT Services, our approach is direct: make technology easier to manage, more secure, and easier to rely on across every stage of your business growth.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4">
              <Button
                size="lg"
                asChild
                className="w-full sm:w-auto min-h-[48px] text-base px-8 py-3.5 bg-[#0768C7] hover:bg-[#0553A1] text-white border-0 shadow-xs"
              >
                <Link href="/services">
                  Explore Our Services <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                asChild
                className="w-full sm:w-auto min-h-[48px] text-base px-8 py-3.5 bg-white border-slate-300 text-[#0D2547] hover:bg-[#F4F7FB] hover:border-[#0768C7] hover:text-[#0768C7]"
              >
                <Link href="/book">Talk to an IT Expert</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* -- WHO WE ARE SECTION -- */}
      <section className="relative overflow-hidden bg-white pt-10 sm:pt-14 mt-0 z-20">
        <div className="container relative z-10 mx-auto px-4 flex justify-center mb-[-48px] sm:mb-[-70px] md:mb-[-110px]">
          <div className="w-full max-w-4xl">
            <div className="relative w-full h-[210px] sm:h-[280px] md:h-[460px]">
              <Image
                src="/images/about-who-we-are.webp"
                alt="Who We Are"
                fill
                className="object-contain object-bottom"
              />
            </div>
          </div>
        </div>

        <div className="bg-[#F4F7FB] border-y border-slate-200 relative z-0 pt-20 sm:pt-24 md:pt-32 pb-12 md:pb-20 px-4 sm:px-6 text-left sm:text-center">
          <div className="max-w-4xl mx-auto flex flex-col sm:items-center">
            <h2 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-[1.12] text-[#0D2547] mb-5 sm:mb-6">
              Built for Modern Business{" "}
              <span className="text-[#0768C7]">Reliability</span>
            </h2>

            <p className="text-base sm:text-lg md:text-xl font-semibold text-[#0D2547] max-w-2xl mb-6 sm:mb-8">
              Make technology easier to manage and easier to rely on across workstations, networks, and cloud systems.
            </p>

            <div className="space-y-4 sm:space-y-5 text-slate-700 text-base sm:text-lg leading-relaxed max-w-3xl sm:mx-auto text-left sm:text-center">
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

      {/* -- COMMITTED TO EVERY STAGE OF YOUR GROWTH -- */}
      <section className="py-12 md:py-20 lg:py-24 bg-white border-t border-slate-200">
        <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
          <div className="text-left sm:text-center mb-10 md:mb-14 max-w-2xl sm:mx-auto">
            <h2 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#0D2547] mb-3">
              Committed to Every Stage of{" "}
              <span className="text-[#0768C7]">Your Growth</span>
            </h2>
            <p className="text-slate-600 text-base sm:text-lg">
              Practical IT operations structured around your environment, team size, and operational budget.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 lg:gap-8 items-stretch">
            {growthPillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="group rounded-2xl p-6 sm:p-8 flex flex-col text-left h-full bg-[#F4F7FB] hover:bg-white border border-slate-200 hover:border-[#0768C7]/40 transition-colors duration-200"
                >
                  <div className="w-12 h-12 rounded-xl bg-white border border-slate-200 text-[#0768C7] mb-5 sm:mb-6 flex items-center justify-center">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold text-[#0D2547] mb-3 tracking-tight group-hover:text-[#0768C7] transition-colors">
                    {pillar.title}
                  </h3>
                  <p className="text-slate-600 leading-relaxed text-base">
                    {pillar.desc}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="flex justify-center md:justify-end mt-8 sm:mt-10">
            <Button
              asChild
              className="w-full sm:w-auto min-h-[48px] rounded-full bg-[#0768C7] hover:bg-[#0553A1] text-white font-bold px-8 py-3.5 text-sm transition-colors border-0 shadow-xs"
            >
              <Link href="/book">
                Contact Us <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* -- OUR SUPPORT MODEL SECTION -- */}
      <section className="py-12 md:py-20 relative bg-[#F4F7FB] border-t border-slate-200/80 overflow-hidden text-[#0D2547]">
        <div className="container mx-auto px-4 max-w-5xl text-left sm:text-center mb-8 md:mb-12">
          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#0D2547] mb-4 leading-[1.12]">
            Remote When You Need It. <br className="hidden md:block" />
            <span className="text-[#0768C7]">On-Site When It Matters.</span>
          </h2>

          <div className="space-y-2 text-slate-600 max-w-2xl sm:mx-auto text-base sm:text-lg leading-relaxed">
            <p>
              Not every IT problem requires a technician at your location, and not every problem can be solved remotely.
            </p>
            <p className="font-semibold text-[#0D2547]">
              That is where our flexible support model comes in.
            </p>
          </div>
        </div>

        <SupportModelCards />

        <div className="container mx-auto px-4 max-w-5xl text-left sm:text-center mt-8 sm:mt-10">
          <p className="font-semibold text-[#0D2547] text-base sm:text-lg">
            This Remote + On-Site approach is a core part of how Elite Global IT Services supports its customers.
          </p>
        </div>
      </section>

      {/* -- OUR SERVICE PHILOSOPHY & BUSINESS GOALS -- */}
      <section className="py-12 md:py-24 relative bg-white border-t border-slate-200/80">
        <div className="container mx-auto px-4 max-w-7xl text-left sm:text-center">
          <div className="mb-12 md:mb-16">
            <h2 className="text-2xl sm:text-5xl lg:text-6xl font-extrabold text-[#0D2547] sm:mx-auto mb-6 sm:mb-8 tracking-tight leading-[1.1]">
              Solve the Problem. Strengthen the Environment.{" "}
              <br className="hidden sm:block" />
              <span className="text-[#0768C7]">Support the Business.</span>
            </h2>
            <div className="text-slate-600 space-y-4 text-base sm:text-lg leading-relaxed max-w-3xl sm:mx-auto">
              <p>
                We believe good IT support should not only focus on fixing what is broken.
              </p>
              <p>
                It should also help businesses understand their technology, reduce recurring problems, improve reliability, and prepare for future requirements.
              </p>
            </div>

            <div className="my-10 md:my-16 relative w-full">
              <div className="hidden md:block absolute top-8 left-[10%] right-[10%] h-px bg-slate-200 z-0" />

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-6 md:gap-4 relative z-10">
                {philosophySteps.map((step) => (
                  <div
                    key={step.title}
                    className="flex flex-col items-center text-center group"
                  >
                    <div className="w-16 h-16 rounded-2xl bg-[#0768C7] group-hover:bg-[#0553A1] text-white flex items-center justify-center relative z-10 mb-4 sm:mb-5 transition-colors duration-200">
                      <step.icon className="w-7 h-7 stroke-[2]" />
                    </div>

                    <h3 className="text-lg font-bold text-[#0D2547] mb-1.5 tracking-tight group-hover:text-[#0768C7] transition-colors">
                      {step.title}
                    </h3>
                    <p className="text-sm text-slate-600 px-2 leading-relaxed max-w-[220px]">
                      {step.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <p className="text-slate-600 text-base sm:text-lg leading-relaxed max-w-3xl sm:mx-auto mt-8 sm:mt-10">
              This means addressing immediate technical problems while also looking at how the overall IT environment can work better for the business.
            </p>
          </div>

          <div className="border-t border-slate-200 pt-12 md:pt-16 text-left sm:text-center">
            <h2 className="text-2xl sm:text-5xl lg:text-6xl font-extrabold text-[#0D2547] tracking-tight leading-[1.1] mb-6 sm:mb-8">
              Technology Should{" "}
              <span className="text-[#0768C7]">Enable Growth</span>,{" "}
              <br className="hidden sm:block" />
              Not Get in the Way
            </h2>
            <div className="text-slate-600 space-y-4 text-base sm:text-lg leading-relaxed max-w-3xl sm:mx-auto">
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
      <section className="py-12 md:py-20 bg-[#F4F7FB] border-t border-slate-200">
        <div className="container mx-auto px-4 sm:px-6 md:px-12 lg:px-16 max-w-5xl">
          <div className="rounded-2xl bg-white border border-slate-200 p-6 sm:p-10 md:p-14 text-center">
            <h2 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-[1.12] text-[#0D2547]">
              Let&apos;s Build a Better IT Experience{" "}
              <span className="text-[#0768C7]">for Your Business</span>
            </h2>
            <p className="text-base sm:text-xl text-slate-600 max-w-3xl mx-auto my-6 sm:my-7 leading-relaxed">
              Your technology is an essential part of how your business operates. With the right support, it becomes a reliable foundation for productivity, security, and growth.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-stretch sm:items-center">
              <Button
                size="lg"
                className="w-full sm:w-auto min-h-[48px] rounded-full font-bold px-8 py-3.5 bg-[#0768C7] hover:bg-[#0553A1] text-white border-0 shadow-xs"
                asChild
              >
                <Link href="/book" className="flex items-center justify-center gap-2">
                  Talk to an IT Expert <ArrowRight className="w-4 h-4" />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="w-full sm:w-auto min-h-[48px] rounded-full font-bold px-8 py-3.5 bg-white border-slate-300 text-[#0D2547] hover:border-[#0768C7] hover:text-[#0768C7] hover:bg-white"
                asChild
              >
                <Link href="/services">Explore Our Services</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
