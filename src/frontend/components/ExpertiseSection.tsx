import React, { useState } from 'react';
import { Check, Cpu } from 'lucide-react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { EXPERTISE_DOMAINS } from '../data/companyData';
import {
  SectionReveal,
  SectionHeading,
  STAGGER_GRID_VARIANTS,
  STAGGER_CARD_VARIANTS,
  NATURAL_EASE,
} from './MotionPrimitives';

export const ExpertiseSection: React.FC = () => {
  const [selectedId, setSelectedId] = useState(EXPERTISE_DOMAINS[0].id);
  const prefersReducedMotion = useReducedMotion();
  const activeDomain =
    EXPERTISE_DOMAINS.find((domain) => domain.id === selectedId) ?? EXPERTISE_DOMAINS[0];

  return (
    <section id="expertise" className="bg-[#E6FAFC] py-20 sm:py-24 lg:py-28 overflow-x-clip">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionReveal className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-10">
          <SectionHeading
            kicker="Our Expertise"
            title="Modern technical stacks tuned for speed, security, and maintainability."
            subtitle="Explore how our specialists architect cloud platforms, enterprise interfaces, mobile field apps, and data workflows."
          />

          {/* Interactive Domain Switcher */}
          <div
            role="tablist"
            aria-label="Technical Expertise Domains"
            className="inline-flex flex-wrap gap-1.5 p-1.5 bg-white/95 border border-[#BAE6FD] rounded-xl self-start lg:self-auto"
          >
            {EXPERTISE_DOMAINS.map((domain) => {
              const isSelected = domain.id === activeDomain.id;
              return (
                <button
                  key={domain.id}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => setSelectedId(domain.id)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${
                    isSelected
                      ? 'bg-[#172554] text-white shadow-xs'
                      : 'text-[#475569] hover:text-[#172554] hover:bg-[#E6FAFC]'
                  }`}
                >
                  {domain.label}
                </button>
              );
            })}
          </div>
        </SectionReveal>

        {/* Active Domain Showcase Panel */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeDomain.id}
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, x: -20 }}
            transition={{ duration: 0.24, ease: NATURAL_EASE }}
            className="bg-white rounded-2xl border border-[#BAE6FD] p-6 sm:p-8 lg:p-10 shadow-[0_16px_42px_-16px_rgba(23,37,84,0.1)]"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
              {/* Left Summary + Benchmark + Stack */}
              <div className="lg:col-span-5 flex flex-col justify-between">
                <div>
                  <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#06B6D4] mb-3">
                    <Cpu className="w-4 h-4" aria-hidden="true" />
                    <span>{activeDomain.label} Practice</span>
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-bold text-[#172554] tracking-tight leading-snug">
                    {activeDomain.headline}
                  </h3>
                  <p className="mt-3 text-sm sm:text-base text-[#475569] leading-relaxed">
                    {activeDomain.description}
                  </p>
                </div>

                <div className="mt-6 pt-6 border-t border-[#E6FAFC]">
                  <p className="text-xs font-semibold text-[#64748B] mb-1.5">
                    Verified Benchmark
                  </p>
                  <p className="text-sm sm:text-base font-bold text-[#2563EB] tabular-nums">
                    {activeDomain.benchmark}
                  </p>

                  <p className="text-xs font-semibold text-[#64748B] mt-6 mb-2.5">
                    Core Production Stack
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {activeDomain.stack.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1.5 text-xs font-mono font-medium text-[#172554] bg-[#F5F8FF] border border-[#DCEBFF] rounded-lg"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right 2x2 Staggered Capabilities Grid */}
              <motion.div
                initial={prefersReducedMotion ? 'visible' : 'hidden'}
                animate="visible"
                variants={STAGGER_GRID_VARIANTS}
                className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4"
              >
                {activeDomain.capabilities.map((cap) => (
                  <motion.div
                    key={cap.name}
                    variants={
                      prefersReducedMotion
                        ? { hidden: { opacity: 1 }, visible: { opacity: 1 } }
                        : STAGGER_CARD_VARIANTS
                    }
                    whileHover={prefersReducedMotion ? undefined : { y: -3, scale: 1.01 }}
                    transition={{ duration: 0.16, ease: NATURAL_EASE }}
                    className="rounded-xl bg-[#F5F8FF] border border-[#DCEBFF] p-5 flex flex-col justify-start shadow-xs hover:shadow-md transition-shadow"
                  >
                    <div className="flex items-start gap-2.5">
                      <span className="mt-0.5 w-5 h-5 rounded-md bg-[#E6FAFC] text-[#06B6D4] flex items-center justify-center shrink-0">
                        <Check className="w-3.5 h-3.5" aria-hidden="true" />
                      </span>
                      <h4 className="text-base font-bold text-[#172554]">{cap.name}</h4>
                    </div>
                    <p className="mt-2.5 text-sm text-[#475569] leading-relaxed pl-7">
                      {cap.detail}
                    </p>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};
