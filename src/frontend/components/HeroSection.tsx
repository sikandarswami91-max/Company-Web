import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, ArrowUpRight, ShieldCheck, Activity } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ResilientImage } from './ResilientImage';
import { NATURAL_EASE } from './MotionPrimitives';

gsap.registerPlugin(ScrollTrigger);

interface HeroSectionProps {
  onScheduleClick: () => void;
  onPortfolioClick: () => void;
}

const HEADLINE_LINES = [
  'Dependable digital platforms',
  'engineered for measurable growth.',
];

export const HeroSection: React.FC<HeroSectionProps> = ({
  onScheduleClick,
  onPortfolioClick,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const heroRef = useRef<HTMLElement | null>(null);
  const parallaxMediaRef = useRef<HTMLDivElement | null>(null);
  const [pointerOffset, setPointerOffset] = useState<{ x: number; y: number; active: boolean }>({
    x: 0,
    y: 0,
    active: false,
  });

  // Desktop-only subtle GSAP ScrollTrigger parallax on hero studio frame
  useEffect(() => {
    if (prefersReducedMotion || !heroRef.current || !parallaxMediaRef.current) return;

    const mm = gsap.matchMedia();
    mm.add('(min-width: 1024px)', () => {
      gsap.to(parallaxMediaRef.current, {
        y: -26,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.6,
        },
      });
    });

    return () => mm.revert();
  }, [prefersReducedMotion]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (prefersReducedMotion) return;
    if (typeof window !== 'undefined' && !window.matchMedia('(pointer: fine)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    setPointerOffset({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    });
  };

  return (
    <section
      id="top"
      ref={heroRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setPointerOffset((prev) => ({ ...prev, active: false }))}
      className="relative overflow-hidden bg-[#F5F8FF] pt-10 pb-16 sm:pt-14 sm:pb-24 lg:pt-20 lg:pb-28"
    >
      {/* Subtle architectural grid pattern inspired by modern tech platforms */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.45]"
        style={{
          backgroundImage: 'radial-gradient(#2563EB 0.75px, transparent 0.75px)',
          backgroundSize: '28px 28px',
          maskImage: 'radial-gradient(ellipse 75% 70% at 65% 35%, #000 30%, transparent 100%)',
          WebkitMaskImage: 'radial-gradient(ellipse 75% 70% at 65% 35%, #000 30%, transparent 100%)',
        }}
      />

      {/* Subtle desktop-only ambient pointer glow */}
      {!prefersReducedMotion && pointerOffset.active && (
        <div
          aria-hidden="true"
          style={{
            transform: `translate3d(${pointerOffset.x - 180}px, ${pointerOffset.y - 180}px, 0)`,
          }}
          className="hidden lg:block pointer-events-none absolute top-0 left-0 w-[360px] h-[360px] rounded-full bg-radial from-[#2563EB]/10 via-[#06B6D4]/5 to-transparent blur-2xl transition-opacity duration-300"
        />
      )}

      {/* Animated decorative gradient background washes (GPU transform only) */}
      <motion.div
        aria-hidden="true"
        animate={
          prefersReducedMotion
            ? undefined
            : { x: [0, 18, 0], y: [0, -14, 0] }
        }
        transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -top-32 -left-24 w-[460px] h-[460px] rounded-full bg-[#DCEBFF]/80 blur-3xl"
      />
      <motion.div
        aria-hidden="true"
        animate={
          prefersReducedMotion
            ? undefined
            : { x: [0, -16, 0], y: [0, 16, 0] }
        }
        transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut', delay: 1.5 }}
        className="pointer-events-none absolute top-12 right-0 w-[420px] h-[420px] rounded-full bg-[#E6FAFC]/90 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-1/3 w-[380px] h-[380px] rounded-full bg-[#F0EBFF]/75 blur-3xl"
      />

      {/* Subtle floating geometric accent shapes */}
      <motion.div
        aria-hidden="true"
        animate={prefersReducedMotion ? undefined : { y: [0, -10, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        className="hidden lg:block pointer-events-none absolute top-24 left-[47%] w-12 h-12 rounded-2xl border border-[#2563EB]/20 bg-white/50 backdrop-blur-xs rotate-12"
      />
      <motion.div
        aria-hidden="true"
        animate={prefersReducedMotion ? undefined : { y: [0, 10, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        className="hidden lg:block pointer-events-none absolute bottom-16 right-[46%] w-8 h-8 rounded-full border border-[#06B6D4]/30 bg-[#E6FAFC]/70"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Directional Staggered Text + Animated Dual CTAs */}
          <div className="lg:col-span-6 flex flex-col items-start">
            <motion.p
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.45, ease: NATURAL_EASE }}
              className="text-sm font-semibold tracking-wide text-[#2563EB] mb-4"
            >
              Enterprise Software &amp; Cloud Engineering Partner
            </motion.p>

            <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold tracking-tight text-[#172554] leading-[1.1] max-w-2xl">
              {HEADLINE_LINES.map((line, idx) => (
                <motion.span
                  key={line}
                  initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, x: -28 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    duration: 0.5,
                    delay: 0.08 + idx * 0.1,
                    ease: NATURAL_EASE,
                  }}
                  className="block"
                >
                  {line}
                </motion.span>
              ))}
            </h1>

            <motion.p
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.26, ease: NATURAL_EASE }}
              className="mt-5 text-base sm:text-lg text-[#475569] leading-relaxed max-w-xl"
            >
              We design, build, and modernize mission-critical web portals, mobile field apps,
              and cloud data systems—helping ambitious enterprises ship faster with zero
              operational friction.
            </motion.p>

            {/* Two Animated CTA Buttons */}
            <motion.div
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.32, ease: NATURAL_EASE }}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <motion.button
                type="button"
                whileHover={prefersReducedMotion ? undefined : { y: -2, scale: 1.02 }}
                whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
                transition={{ duration: 0.15 }}
                onClick={onScheduleClick}
                className="group inline-flex items-center gap-2.5 px-6 py-3.5 text-sm sm:text-base font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-xl shadow-[0_12px_24px_-6px_rgba(37,99,235,0.45)] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#2563EB]"
              >
                <span>Schedule Discovery Call</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </motion.button>

              <motion.button
                type="button"
                whileHover={prefersReducedMotion ? undefined : { y: -2, scale: 1.02 }}
                whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
                transition={{ duration: 0.15 }}
                onClick={onPortfolioClick}
                className="group inline-flex items-center gap-2 px-6 py-3.5 text-sm sm:text-base font-semibold text-[#172554] bg-white hover:bg-[#EAF2FF] border border-[#DCEBFF] hover:border-[#2563EB]/40 rounded-xl shadow-xs transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
              >
                <span>Explore Our Work</span>
                <ArrowUpRight
                  className="w-4 h-4 text-[#2563EB] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </motion.button>
            </motion.div>

            {/* Clean unboxed trust strip */}
            <motion.div
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4, ease: NATURAL_EASE }}
              className="mt-10 pt-6 border-t border-[#DCEBFF] w-full flex flex-wrap items-center gap-x-4 gap-y-2 text-xs sm:text-sm font-medium text-[#475569]"
            >
              <span>Bengaluru · Austin · London</span>
              <span aria-hidden="true" className="text-[#94A3B8]">
                /
              </span>
              <span>ISO 27001 &amp; SOC 2 Aligned</span>
              <span aria-hidden="true" className="text-[#94A3B8]">
                /
              </span>
              <span className="tabular-nums">180+ Production Launches</span>
            </motion.div>
          </div>

          {/* Right Column: Parallax Hero Visual + Glassmorphic Floating Cards */}
          <div ref={parallaxMediaRef} className="lg:col-span-6 relative">
            <motion.div
              initial={
                prefersReducedMotion
                  ? { opacity: 1 }
                  : { opacity: 0, x: 32, scale: 0.96 }
              }
              animate={{ opacity: 1, x: 0, scale: 1 }}
              transition={{ duration: 0.65, delay: 0.14, ease: NATURAL_EASE }}
              className="relative rounded-2xl bg-white/95 backdrop-blur-sm p-2.5 sm:p-3 border border-[#DCEBFF] shadow-[0_24px_60px_-15px_rgba(23,37,84,0.14)]"
            >
              <div className="overflow-hidden rounded-xl aspect-[16/10] bg-[#EAF2FF]">
                <ResilientImage
                  src="/src/assets/images/hero_tech_studio_1797252484381.jpg"
                  alt="Bluecrest Technologies senior software architects and UX designers collaborating in a bright modern engineering studio"
                  className="w-full h-full object-cover"
                  fallbackTitle="Bluecrest Engineering Studio"
                  fallbackSubtitle="Enterprise Product Architecture & Cloud Delivery"
                />
              </div>
            </motion.div>

            {/* Floating Glass Card 1: Top-Right */}
            <motion.div
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
              animate={
                prefersReducedMotion
                  ? { opacity: 1 }
                  : { opacity: 1, y: [0, -6, 0] }
              }
              transition={{
                opacity: { duration: 0.45, delay: 0.35 },
                y: { duration: 5.2, repeat: Infinity, ease: 'easeInOut' },
              }}
              className="hidden sm:flex items-center gap-3 absolute -top-5 -right-3 lg:-right-5 bg-white/85 backdrop-blur-md border border-white/90 rounded-xl px-4 py-3 shadow-[0_14px_34px_-10px_rgba(23,37,84,0.18)]"
            >
              <div className="w-10 h-10 rounded-lg bg-[#E6FAFC] flex items-center justify-center text-[#06B6D4] shrink-0">
                <Activity className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs font-medium text-[#64748B]">Sprint Reliability</p>
                <p className="text-base font-bold text-[#172554] tabular-nums">
                  98.4% On-Time
                </p>
              </div>
            </motion.div>

            {/* Floating Glass Card 2: Bottom-Left */}
            <motion.div
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
              animate={
                prefersReducedMotion
                  ? { opacity: 1 }
                  : { opacity: 1, y: [0, 6, 0] }
              }
              transition={{
                opacity: { duration: 0.45, delay: 0.45 },
                y: { duration: 5.8, repeat: Infinity, ease: 'easeInOut', delay: 0.6 },
              }}
              className="hidden sm:flex items-center gap-3 absolute -bottom-5 -left-3 lg:-left-6 bg-white/85 backdrop-blur-md border border-white/90 rounded-xl px-4 py-3 shadow-[0_14px_34px_-10px_rgba(23,37,84,0.18)]"
            >
              <div className="w-10 h-10 rounded-lg bg-[#EAF2FF] flex items-center justify-center text-[#2563EB] shrink-0">
                <ShieldCheck className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs font-medium text-[#64748B]">Production SLA</p>
                <p className="text-base font-bold text-[#172554] tabular-nums">
                  99.98% Uptime
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
