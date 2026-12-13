"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type FocusEvent,
  type KeyboardEvent,
  type TouchEvent,
} from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { cn } from "@/lib/utils";

interface HeroSlide {
  id: string;
  eyebrow: string;
  headlineLead: string;
  headlineAccent: string;
  headline: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  isCutout?: boolean;
}

const HERO_SLIDES: HeroSlide[] = [
  {
    id: "managed-it",
    eyebrow: "01 / 05 | Managed IT Support",
    headlineLead: "Complete Managed IT Support:",
    headlineAccent: "From Setup to Scale",
    headline: "Complete Managed IT Support: From Setup to Scale",
    subtitle:
      "Expert proactive monitoring, desktop support, server management, and user helpdesk keeping your daily operations seamless.",
    image: "/images/managed-it.webp",
    imageAlt:
      "Managed IT support engineers monitoring workstations, servers, and helpdesk operations",
  },
  {
    id: "networking",
    eyebrow: "02 / 05 | Networking & Cabling",
    headlineLead: "Advanced Networking",
    headlineAccent: "& Structured Cabling",
    headline: "Advanced Networking & Structured Cabling",
    subtitle:
      "Robust Wi-Fi deployments, high-performance switches, routers, firewalls, and certified cabling for zero-downtime connectivity.",
    image: "/images/network-management.webp",
    imageAlt:
      "Enterprise network switches, structured cabling, routers, and wireless access points",
  },
  {
    id: "cloud-servers",
    eyebrow: "03 / 05 | Hybrid Cloud & Servers",
    headlineLead: "Hybrid Cloud &",
    headlineAccent: "Server Infrastructure",
    headline: "Hybrid Cloud & Server Infrastructure",
    subtitle:
      "Seamless Microsoft 365, Google Workspace, AWS/Azure integration, file servers, Active Directory, and automated backups.",
    image: "/images/cloud-services.webp",
    imageAlt:
      "Hybrid cloud infrastructure with enterprise servers, storage, and automated backups",
  },
  {
    id: "cybersecurity",
    eyebrow: "04 / 05 | Cybersecurity & Defense",
    headlineLead: "Enterprise Cybersecurity &",
    headlineAccent: "Endpoint Protection",
    headline: "Enterprise Cybersecurity & Endpoint Protection",
    subtitle:
      "Multi-layered defense, continuous malware protection, firewalls, threat monitoring, and proactive vulnerability assessments.",
    image: "/images/cybersecurity.webp",
    imageAlt:
      "Multi-layered cybersecurity defense shield, firewall protection, and threat monitoring",
  },
  {
    id: "web-engineering",
    eyebrow: "05 / 05 | Web & App Engineering",
    headlineLead: "Custom Web & Business",
    headlineAccent: "Application Engineering",
    headline: "Custom Web & Business Application Engineering",
    subtitle:
      "Responsive websites, online e-commerce platforms, custom web applications, and mobile solutions tailored to your brand.",
    image: "/images/web_design_overview.webp",
    imageAlt:
      "Custom responsive websites, e-commerce platforms, and business application engineering",
    isCutout: true,
  },
];

const AUTOPLAY_INTERVAL_MS = 5000;
const SWIPE_THRESHOLD_PX = 48;

function subscribeReducedMotion(callback: () => void) {
  if (typeof window === "undefined" || !window.matchMedia) return () => {};
  const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  mediaQuery.addEventListener("change", callback);
  return () => mediaQuery.removeEventListener("change", callback);
}

function getReducedMotionSnapshot() {
  if (typeof window === "undefined" || !window.matchMedia) return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function getReducedMotionServerSnapshot() {
  return false;
}

const slideVariants = {
  enter: ({ dir, reduced }: { dir: number; reduced: boolean }) => ({
    opacity: reduced ? 1 : 0,
    x: reduced ? 0 : dir >= 0 ? 24 : -24,
  }),
  center: {
    opacity: 1,
    x: 0,
  },
  exit: ({ dir, reduced }: { dir: number; reduced: boolean }) => ({
    opacity: reduced ? 1 : 0,
    x: reduced ? 0 : dir >= 0 ? -24 : 24,
  }),
};

/**
 * Accessible 5-slide hero carousel showcasing core IT service pillars with
 * autoplay pause controls, keyboard/touch navigation, and stable layout bounds.
 */
export function HeroSlider() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isPaused, setIsPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocusedWithin, setIsFocusedWithin] = useState(false);
  const [liveAnnouncement, setLiveAnnouncement] = useState("");

  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const prefersReducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );

  const shouldAutoplay =
    !isPaused && !isHovered && !isFocusedWithin && !prefersReducedMotion;

  useEffect(() => {
    if (!shouldAutoplay) return;
    const timer = window.setInterval(() => {
      setDirection(1);
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, AUTOPLAY_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [shouldAutoplay]);

  const goToSlide = useCallback(
    (nextIndex: number, dir: number) => {
      const normalized =
        (nextIndex + HERO_SLIDES.length) % HERO_SLIDES.length;
      if (normalized === activeIndex) return;
      setDirection(dir);
      setActiveIndex(normalized);
      setLiveAnnouncement(
        `Slide ${normalized + 1} of ${HERO_SLIDES.length}: ${HERO_SLIDES[normalized].headline}`
      );
    },
    [activeIndex]
  );

  const handlePrev = useCallback(() => {
    goToSlide(activeIndex - 1, -1);
  }, [activeIndex, goToSlide]);

  const handleNext = useCallback(() => {
    goToSlide(activeIndex + 1, 1);
  }, [activeIndex, goToSlide]);

  const handleBlurCapture = (e: FocusEvent<HTMLDivElement>) => {
    if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
      setIsFocusedWithin(false);
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      handlePrev();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      handleNext();
    }
  };

  const handleTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    if (e.touches.length !== 1) return;
    touchStartRef.current = {
      x: e.touches[0].clientX,
      y: e.touches[0].clientY,
    };
  };

  const handleTouchEnd = (e: TouchEvent<HTMLDivElement>) => {
    if (!touchStartRef.current || e.changedTouches.length !== 1) {
      touchStartRef.current = null;
      return;
    }

    const dx = e.changedTouches[0].clientX - touchStartRef.current.x;
    const dy = e.changedTouches[0].clientY - touchStartRef.current.y;
    touchStartRef.current = null;

    if (
      Math.abs(dx) >= SWIPE_THRESHOLD_PX &&
      Math.abs(dx) > Math.abs(dy) * 1.2
    ) {
      if (dx < 0) {
        handleNext();
      } else {
        handlePrev();
      }
    }
  };

  const activeSlide = HERO_SLIDES[activeIndex];

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Featured IT Services"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocusCapture={() => setIsFocusedWithin(true)}
      onBlurCapture={handleBlurCapture}
      onKeyDown={handleKeyDown}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="relative touch-pan-y"
    >
      {/* Polite live region announces user-triggered slide changes only */}
      <div className="sr-only" aria-live="polite" aria-atomic="true">
        {liveAnnouncement}
      </div>

      {/* Active Slide Content */}
      <AnimatePresence
        mode="wait"
        initial={false}
        custom={{ dir: direction, reduced: prefersReducedMotion }}
      >
        <motion.div
          key={activeSlide.id}
          custom={{ dir: direction, reduced: prefersReducedMotion }}
          variants={slideVariants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={
            prefersReducedMotion
              ? { duration: 0.01 }
              : { duration: 0.3, ease: [0.22, 1, 0.36, 1] }
          }
          role="group"
          aria-roledescription="slide"
          aria-label={`${activeIndex + 1} of ${HERO_SLIDES.length}`}
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-12 items-center"
        >
          {/* Left Balanced Rectangular Copy */}
          <div className="lg:col-span-7 text-left min-h-[248px] sm:min-h-[224px] lg:min-h-[244px] flex flex-col justify-center">
            <p className="text-xs font-bold uppercase tracking-widest text-[#0768C7] mb-3 sm:mb-4">
              {activeSlide.eyebrow}
            </p>

            <h1 className="text-3xl sm:text-5xl lg:text-[52px] xl:text-[56px] font-extrabold tracking-tight text-[#0D2547] mb-4 sm:mb-5 leading-[1.12] sm:leading-[1.08]">
              {activeSlide.headlineLead}{" "}
              <span className="text-[#0768C7]">
                {activeSlide.headlineAccent}
              </span>
            </h1>

            <p className="text-base sm:text-lg text-slate-600 max-w-2xl leading-relaxed text-left">
              {activeSlide.subtitle}
            </p>
          </div>

          {/* Right Column Visual */}
          <div className="lg:col-span-5">
            <div className="bg-white rounded-2xl p-2.5 sm:p-3.5 border border-slate-200 shadow-xs">
              <div
                className={cn(
                  "relative aspect-[3/2] w-full rounded-xl overflow-hidden border border-slate-200",
                  activeSlide.isCutout ? "bg-[#E8F2FC]/45" : "bg-[#F4F7FB]"
                )}
              >
                <Image
                  src={activeSlide.image}
                  alt={activeSlide.imageAlt}
                  fill
                  preload={activeIndex === 0}
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className={cn(
                    activeSlide.isCutout
                      ? "object-contain object-bottom pt-2 px-3"
                      : "object-cover object-center"
                  )}
                />
              </div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Slider Controls Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 mt-5 sm:mt-6">
        {/* Bottom Dot Indicators */}
        <div
          className="flex items-center gap-1"
          role="group"
          aria-label="Slide selection"
        >
          {HERO_SLIDES.map((slide, idx) => {
            const isActive = idx === activeIndex;
            const dir = idx >= activeIndex ? 1 : -1;
            return (
              <button
                key={slide.id}
                type="button"
                onClick={() => goToSlide(idx, dir)}
                aria-label={`Go to slide ${idx + 1}: ${slide.headline}`}
                aria-current={isActive ? "true" : undefined}
                className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0768C7] focus-visible:ring-offset-2"
              >
                <span
                  className={cn(
                    "h-2.5 rounded-full transition-all duration-300",
                    isActive
                      ? "w-8 bg-[#0768C7] ring-2 ring-[#0768C7]/35 ring-offset-2"
                      : "w-2.5 bg-slate-300 hover:bg-slate-400"
                  )}
                />
              </button>
            );
          })}
        </div>

        {/* Pause/Play & Prev/Next Controls */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setIsPaused((prev) => !prev)}
            aria-pressed={isPaused}
            aria-label="Pause slide rotation"
            className="min-h-[44px] min-w-[44px] h-11 w-11 rounded-full bg-white hover:bg-[#E8F2FC] text-[#0D2547] hover:text-[#0768C7] border border-slate-300 hover:border-[#0768C7] inline-flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0768C7] focus-visible:ring-offset-2"
          >
            {isPaused ? (
              <Play className="w-4 h-4" />
            ) : (
              <Pause className="w-4 h-4" />
            )}
          </button>

          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous slide"
            className="min-h-[44px] min-w-[44px] h-11 w-11 rounded-full bg-white hover:bg-[#0768C7] text-[#0D2547] hover:text-white border border-slate-300 hover:border-[#0768C7] inline-flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0768C7] focus-visible:ring-offset-2"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Next slide"
            className="min-h-[44px] min-w-[44px] h-11 w-11 rounded-full bg-white hover:bg-[#0768C7] text-[#0D2547] hover:text-white border border-slate-300 hover:border-[#0768C7] inline-flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0768C7] focus-visible:ring-offset-2"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
