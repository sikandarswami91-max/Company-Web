import React, { useState } from 'react';
import { Plus, Minus, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { FAQS } from '../data/companyData';
import {
  SectionReveal,
  SectionHeading,
  StaggerGrid,
  StaggerCardItem,
  NATURAL_EASE,
} from './MotionPrimitives';

interface FaqSectionProps {
  onContactClick: () => void;
}

export const FaqSection: React.FC<FaqSectionProps> = ({ onContactClick }) => {
  const [openId, setOpenId] = useState<string | null>(FAQS[0].id);
  const prefersReducedMotion = useReducedMotion();

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="faq" className="bg-[#EAF2FF] py-20 sm:py-24 lg:py-28 overflow-x-clip">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Intro */}
          <SectionReveal direction="left" className="lg:col-span-5">
            <SectionHeading
              kicker="Frequently Asked Questions"
              title="Practical answers on onboarding, IP ownership, and support."
              subtitle="Everything technical leaders and procurement teams typically review before kicking off a discovery sprint."
            />

            <div className="mt-8 bg-white rounded-2xl border border-[#DCEBFF] p-6 shadow-[0_10px_28px_-16px_rgba(23,37,84,0.1)]">
              <p className="text-sm font-bold text-[#172554]">
                Have a specific architecture or compliance question?
              </p>
              <p className="mt-1.5 text-sm text-[#475569] leading-relaxed">
                Speak directly with a Principal Solutions Architect—no scripted sales handoffs.
              </p>
              <motion.button
                type="button"
                whileHover={prefersReducedMotion ? undefined : { scale: 1.02 }}
                whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
                onClick={onContactClick}
                className="group mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] rounded py-1"
              >
                <span>Ask our engineering team</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </motion.button>
            </div>
          </SectionReveal>

          {/* Right Staggered Accordion */}
          <StaggerGrid className="lg:col-span-7 space-y-3.5">
            {FAQS.map((faq) => {
              const isOpen = openId === faq.id;
              return (
                <StaggerCardItem key={faq.id}>
                  <motion.div
                    whileHover={prefersReducedMotion ? undefined : { y: -2, scale: 1.008 }}
                    transition={{ duration: 0.18, ease: NATURAL_EASE }}
                    className="bg-white rounded-2xl border border-[#DCEBFF] hover:border-[#2563EB]/35 overflow-hidden shadow-[0_6px_20px_-12px_rgba(23,37,84,0.08)] hover:shadow-[0_14px_30px_-14px_rgba(37,99,235,0.16)] transition-all duration-200"
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${faq.id}`}
                      onClick={() => toggleItem(faq.id)}
                      className="w-full text-left px-6 py-5 flex items-center justify-between gap-4 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#2563EB]"
                    >
                      <span className="text-base sm:text-lg font-bold text-[#172554] leading-snug">
                        {faq.question}
                      </span>
                      <span
                        aria-hidden="true"
                        className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
                          isOpen
                            ? 'bg-[#2563EB] text-white'
                            : 'bg-[#F5F8FF] text-[#172554] border border-[#DCEBFF]'
                        }`}
                      >
                        {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={`faq-panel-${faq.id}`}
                          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -4 }}
                          transition={{ duration: 0.2, ease: NATURAL_EASE }}
                          className="px-6 pb-5 pt-0 border-t border-[#F5F8FF]"
                        >
                          <p className="pt-4 text-sm sm:text-base text-[#475569] leading-relaxed">
                            {faq.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                </StaggerCardItem>
              );
            })}
          </StaggerGrid>
        </div>
      </div>
    </section>
  );
};
