import React, { useState } from 'react';
import { Check, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { PROCESS_STEPS } from '../data/companyData';
import {
  SectionReveal,
  SectionHeading,
  StaggerGrid,
  StaggerCardItem,
  NATURAL_EASE,
} from './MotionPrimitives';

export const ProcessSection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const currentStep = PROCESS_STEPS[activeIndex];
  const prefersReducedMotion = useReducedMotion();
  const progressRatio = (activeIndex + 1) / PROCESS_STEPS.length;

  const selectStage = (nextIndex: number) => {
    setDirection(nextIndex >= activeIndex ? 1 : -1);
    setActiveIndex(nextIndex);
  };

  return (
    <section
      id="process"
      className="bg-[#FFFFFF] py-20 sm:py-24 lg:py-28 border-t border-[#EAF2FF] overflow-x-clip"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <SectionHeading
            kicker="Our Working Process"
            title="Five transparent stages from architecture blueprint to production scale."
            subtitle="Every project follows a structured cadence so engineering velocity never compromises security, UX clarity, or budget predictability."
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Staggered Step List */}
          <div
            role="tablist"
            aria-label="Working Process Steps"
            className="lg:col-span-5"
          >
            <StaggerGrid className="flex flex-col gap-2.5">
              {PROCESS_STEPS.map((step, idx) => {
                const isSelected = idx === activeIndex;
                return (
                  <StaggerCardItem key={step.id}>
                    <motion.button
                      role="tab"
                      type="button"
                      aria-selected={isSelected}
                      whileHover={prefersReducedMotion ? undefined : { x: 4, scale: 1.01 }}
                      whileTap={prefersReducedMotion ? undefined : { scale: 0.99 }}
                      transition={{ duration: 0.16, ease: NATURAL_EASE }}
                      onClick={() => selectStage(idx)}
                      className={`w-full text-left rounded-xl p-4 border transition-colors duration-150 flex items-center justify-between gap-4 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${
                        isSelected
                          ? 'bg-[#EAF2FF] border-[#2563EB]/40 shadow-xs'
                          : 'bg-[#F5F8FF]/60 border-[#DCEBFF] hover:bg-[#F5F8FF]'
                      }`}
                    >
                      <div className="flex items-center gap-3.5 min-w-0">
                        <span
                          className={`w-9 h-9 rounded-lg font-mono text-sm font-bold flex items-center justify-center shrink-0 tabular-nums transition-colors ${
                            isSelected
                              ? 'bg-[#2563EB] text-white'
                              : 'bg-white text-[#172554] border border-[#DCEBFF]'
                          }`}
                        >
                          {step.step}
                        </span>
                        <div className="min-w-0">
                          <p className="text-sm sm:text-base font-bold text-[#172554] truncate">
                            {step.title}
                          </p>
                          <p className="text-xs text-[#64748B] mt-0.5">{step.duration}</p>
                        </div>
                      </div>
                      <ChevronRight
                        className={`w-4 h-4 shrink-0 transition-transform ${
                          isSelected ? 'text-[#2563EB] translate-x-0.5' : 'text-[#94A3B8]'
                        }`}
                        aria-hidden="true"
                      />
                    </motion.button>
                  </StaggerCardItem>
                );
              })}
            </StaggerGrid>
          </div>

          {/* Right: Active Stage Details + Animated Progress Bar */}
          <SectionReveal direction="right" className="lg:col-span-7">
            <div className="bg-[#F5F8FF] rounded-2xl border border-[#DCEBFF] p-6 sm:p-8 lg:p-10 shadow-[0_14px_34px_-20px_rgba(23,37,84,0.16)]">
              {/* Stage Progress Indicator */}
              <div className="mb-6">
                <div className="flex items-center justify-between text-xs font-semibold text-[#475569] mb-2">
                  <span className="tabular-nums">
                    Phase {activeIndex + 1} of {PROCESS_STEPS.length}
                  </span>
                  <span className="tabular-nums text-[#2563EB]">
                    {Math.round(progressRatio * 100)}% Workflow Progression
                  </span>
                </div>
                <div className="h-1.5 w-full rounded-full bg-[#DCEBFF] overflow-hidden">
                  <motion.div
                    initial={false}
                    animate={{ scaleX: progressRatio }}
                    transition={{ duration: 0.35, ease: NATURAL_EASE }}
                    className="h-full w-full bg-gradient-to-r from-[#2563EB] to-[#06B6D4] origin-left rounded-full"
                  />
                </div>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={currentStep.id}
                  initial={
                    prefersReducedMotion
                      ? { opacity: 1 }
                      : { opacity: 0, x: direction >= 0 ? 20 : -20 }
                  }
                  animate={{ opacity: 1, x: 0 }}
                  exit={
                    prefersReducedMotion
                      ? { opacity: 1 }
                      : { opacity: 0, x: direction >= 0 ? -16 : 16 }
                  }
                  transition={{ duration: 0.24, ease: NATURAL_EASE }}
                >
                  <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-[#DCEBFF]">
                    <span className="font-mono text-sm font-semibold text-[#2563EB] tabular-nums">
                      Stage {currentStep.step} · {currentStep.duration}
                    </span>
                    <span className="text-xs font-medium text-[#475569]">
                      Milestone: {currentStep.touchpoint}
                    </span>
                  </div>

                  <h3 className="mt-6 text-2xl sm:text-3xl font-bold text-[#172554]">
                    {currentStep.title}
                  </h3>

                  <p className="mt-3 text-base text-[#475569] leading-relaxed">
                    {currentStep.summary}
                  </p>

                  <div className="mt-7 bg-white rounded-xl border border-[#DCEBFF] p-5">
                    <p className="text-xs font-semibold text-[#172554] mb-3.5">
                      Key Stage Deliverables
                    </p>
                    <ul className="space-y-2.5">
                      {currentStep.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-center gap-3 text-sm font-medium text-[#172554]"
                        >
                          <span className="w-5 h-5 rounded-md bg-[#E6FAFC] text-[#06B6D4] flex items-center justify-center shrink-0">
                            <Check className="w-3.5 h-3.5" aria-hidden="true" />
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              </AnimatePresence>

              <div className="mt-6 flex items-center justify-between pt-2">
                <motion.button
                  type="button"
                  disabled={activeIndex === 0}
                  whileHover={
                    prefersReducedMotion || activeIndex === 0 ? undefined : { scale: 1.02 }
                  }
                  whileTap={
                    prefersReducedMotion || activeIndex === 0 ? undefined : { scale: 0.97 }
                  }
                  onClick={() => selectStage(Math.max(0, activeIndex - 1))}
                  className="px-4 py-2 text-xs sm:text-sm font-semibold text-[#172554] bg-white border border-[#DCEBFF] rounded-lg disabled:opacity-40 hover:bg-[#EAF2FF] transition-colors cursor-pointer disabled:cursor-not-allowed"
                >
                  Previous Stage
                </motion.button>
                <motion.button
                  type="button"
                  disabled={activeIndex === PROCESS_STEPS.length - 1}
                  whileHover={
                    prefersReducedMotion || activeIndex === PROCESS_STEPS.length - 1
                      ? undefined
                      : { scale: 1.02 }
                  }
                  whileTap={
                    prefersReducedMotion || activeIndex === PROCESS_STEPS.length - 1
                      ? undefined
                      : { scale: 0.97 }
                  }
                  onClick={() => selectStage(Math.min(PROCESS_STEPS.length - 1, activeIndex + 1))}
                  className="px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-[#2563EB] rounded-lg disabled:opacity-40 hover:bg-[#1D4ED8] transition-colors cursor-pointer disabled:cursor-not-allowed"
                >
                  Next Stage
                </motion.button>
              </div>
            </div>
          </SectionReveal>
        </div>
      </div>
    </section>
  );
};
