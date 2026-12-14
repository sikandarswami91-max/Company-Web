import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Quote, Pause, Play } from 'lucide-react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { TESTIMONIALS } from '../data/companyData';
import {
  SectionReveal,
  SectionHeading,
  StaggerGrid,
  StaggerCardItem,
  NATURAL_EASE,
} from './MotionPrimitives';

const AUTO_SLIDE_MS = 5500;

export const TestimonialsSection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [slideDirection, setSlideDirection] = useState(1);
  const [isPaused, setIsPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const active = TESTIMONIALS[activeIndex];

  const handlePrev = () => {
    setSlideDirection(-1);
    setActiveIndex((prev) => (prev === 0 ? TESTIMONIALS.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setSlideDirection(1);
    setActiveIndex((prev) => (prev === TESTIMONIALS.length - 1 ? 0 : prev + 1));
  };

  const handleSelect = (idx: number) => {
    setSlideDirection(idx >= activeIndex ? 1 : -1);
    setActiveIndex(idx);
  };

  useEffect(() => {
    if (prefersReducedMotion || isPaused || isHovered) return;

    const timer = window.setInterval(() => {
      setSlideDirection(1);
      setActiveIndex((prev) => (prev === TESTIMONIALS.length - 1 ? 0 : prev + 1));
    }, AUTO_SLIDE_MS);

    return () => window.clearInterval(timer);
  }, [prefersReducedMotion, isPaused, isHovered]);

  return (
    <section id="testimonials" className="bg-[#F0EBFF] py-20 sm:py-24 lg:py-28 overflow-x-clip">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <SectionHeading
            kicker="Client Perspectives"
            title="What engineering and operations leaders say after launch."
          />

          <SectionReveal direction="right" className="flex items-center gap-2.5 self-start md:self-auto">
            <motion.button
              type="button"
              whileHover={prefersReducedMotion ? undefined : { scale: 1.02 }}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
              onClick={() => setIsPaused((prev) => !prev)}
              aria-label={isPaused ? 'Resume testimonial auto-slide' : 'Pause testimonial auto-slide'}
              className="h-11 px-3.5 rounded-xl bg-white border border-[#E2D9FF] text-xs font-semibold text-[#475569] hover:text-[#172554] hover:border-[#2563EB]/40 transition-colors inline-flex items-center gap-1.5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
            >
              {isPaused ? (
                <>
                  <Play className="w-3.5 h-3.5 text-[#2563EB]" aria-hidden="true" />
                  <span>Resume</span>
                </>
              ) : (
                <>
                  <Pause className="w-3.5 h-3.5 text-[#2563EB]" aria-hidden="true" />
                  <span>{isHovered ? 'Paused' : 'Auto'}</span>
                </>
              )}
            </motion.button>
            <motion.button
              type="button"
              whileHover={prefersReducedMotion ? undefined : { scale: 1.04 }}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.95 }}
              onClick={handlePrev}
              aria-label="Previous testimonial"
              className="w-11 h-11 rounded-xl bg-white border border-[#E2D9FF] text-[#172554] hover:bg-[#2563EB] hover:text-white hover:border-[#2563EB] transition-colors flex items-center justify-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
            >
              <ChevronLeft className="w-5 h-5" />
            </motion.button>
            <motion.button
              type="button"
              whileHover={prefersReducedMotion ? undefined : { scale: 1.04 }}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.95 }}
              onClick={handleNext}
              aria-label="Next testimonial"
              className="w-11 h-11 rounded-xl bg-white border border-[#E2D9FF] text-[#172554] hover:bg-[#2563EB] hover:text-white hover:border-[#2563EB] transition-colors flex items-center justify-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
            >
              <ChevronRight className="w-5 h-5" />
            </motion.button>
          </SectionReveal>
        </div>

        {/* Featured Spotlight + Selector Grid (Pauses auto-slide on hover/focus) */}
        <div
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onFocus={() => setIsHovered(true)}
          onBlur={() => setIsHovered(false)}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch"
        >
          <SectionReveal
            direction="left"
            className="lg:col-span-7 bg-white rounded-2xl border border-[#E2D9FF] p-7 sm:p-10 shadow-[0_14px_38px_-16px_rgba(23,37,84,0.12)] flex flex-col justify-between overflow-hidden"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={
                  prefersReducedMotion
                    ? { opacity: 1 }
                    : { opacity: 0, x: slideDirection >= 0 ? 24 : -24 }
                }
                animate={{ opacity: 1, x: 0 }}
                exit={
                  prefersReducedMotion
                    ? { opacity: 1 }
                    : { opacity: 0, x: slideDirection >= 0 ? -24 : 24 }
                }
                transition={{ duration: 0.28, ease: NATURAL_EASE }}
              >
                <div className="w-11 h-11 rounded-xl bg-[#F0EBFF] text-[#2563EB] flex items-center justify-center mb-6">
                  <Quote className="w-5 h-5" aria-hidden="true" />
                </div>

                <blockquote className="text-lg sm:text-xl font-medium text-[#172554] leading-relaxed">
                  &ldquo;{active.quote}&rdquo;
                </blockquote>

                <div className="mt-8 pt-6 border-t border-[#F5F8FF] flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <div className="w-12 h-12 rounded-xl bg-[#2563EB] text-white font-display font-bold text-sm flex items-center justify-center shrink-0">
                      {active.initials}
                    </div>
                    <div>
                      <p className="text-base font-bold text-[#172554]">{active.name}</p>
                      <p className="text-xs sm:text-sm text-[#475569]">
                        {active.role} · {active.organization}
                      </p>
                    </div>
                  </div>

                  <div className="text-xs sm:text-sm font-semibold text-[#2563EB] tabular-nums">
                    {active.outcome}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Subtle Auto-Slide Indicator Bar */}
            <div className="mt-6 h-1 w-full rounded-full bg-[#F5F8FF] overflow-hidden">
              {!prefersReducedMotion && !isPaused && !isHovered && (
                <motion.div
                  key={`progress-${active.id}`}
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: AUTO_SLIDE_MS / 1000, ease: 'linear' }}
                  className="h-full w-full bg-gradient-to-r from-[#2563EB] to-[#06B6D4] origin-left rounded-full"
                />
              )}
            </div>
          </SectionReveal>

          {/* Right Column: Staggered Selectable Animated Client Cards */}
          <StaggerGrid className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3.5">
            {TESTIMONIALS.map((item, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <StaggerCardItem key={item.id}>
                  <motion.button
                    type="button"
                    whileHover={prefersReducedMotion ? undefined : { x: 4, scale: 1.015 }}
                    whileTap={prefersReducedMotion ? undefined : { scale: 0.99 }}
                    transition={{ duration: 0.16, ease: NATURAL_EASE }}
                    onClick={() => handleSelect(idx)}
                    className={`w-full text-left rounded-xl p-4 border transition-all duration-150 flex items-center justify-between gap-4 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${
                      isSelected
                        ? 'bg-white border-[#2563EB]/50 shadow-sm'
                        : 'bg-white/65 border-white hover:bg-white hover:shadow-xs'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div
                        className={`w-10 h-10 rounded-lg font-display font-bold text-xs flex items-center justify-center shrink-0 transition-colors ${
                          isSelected
                            ? 'bg-[#2563EB] text-white'
                            : 'bg-[#EAF2FF] text-[#172554]'
                        }`}
                      >
                        {item.initials}
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-bold text-[#172554] truncate">{item.name}</p>
                        <p className="text-xs text-[#475569] truncate">{item.organization}</p>
                      </div>
                    </div>
                    <span className="text-xs font-semibold text-[#2563EB] whitespace-nowrap shrink-0 tabular-nums hidden sm:inline">
                      {item.outcome.split(' ')[0]}
                    </span>
                  </motion.button>
                </StaggerCardItem>
              );
            })}
          </StaggerGrid>
        </div>
      </div>
    </section>
  );
};
