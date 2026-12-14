import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ACHIEVEMENT_STATS, CLIENT_PARTNERS } from '../data/companyData';
import {
  SectionReveal,
  SectionHeading,
  AnimatedCounter,
  StaggerGrid,
  StaggerCardItem,
  NATURAL_EASE,
} from './MotionPrimitives';

export const StatsSection: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="achievements" className="bg-[#DCEBFF] py-20 sm:py-24 overflow-x-clip">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12">
          <SectionHeading
            kicker="Track Record"
            title="Verified delivery metrics across seven years of enterprise builds."
          />
          <SectionReveal direction="right" delay={0.08}>
            <p className="text-sm text-[#475569] max-w-md leading-relaxed">
              Audited sprint delivery records and long-term platform uptime figures across our active
              North American, European, and APAC client engagements.
            </p>
          </SectionReveal>
        </div>

        {/* 4-Column KPI Row with Staggered Slide-Up, Counters & Smooth Progress Indicators */}
        <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {ACHIEVEMENT_STATS.map((stat, idx) => (
            <StaggerCardItem key={stat.id}>
              <motion.div
                whileHover={prefersReducedMotion ? undefined : { y: -5, scale: 1.015 }}
                transition={{ duration: 0.2, ease: NATURAL_EASE }}
                className="h-full bg-white rounded-2xl p-6 border border-white shadow-[0_10px_28px_-14px_rgba(23,37,84,0.12)] hover:shadow-[0_20px_38px_-14px_rgba(37,99,235,0.22)] transition-shadow duration-200 flex flex-col justify-between"
              >
                <div>
                  <p className="font-display text-4xl sm:text-5xl font-extrabold text-[#2563EB] tracking-tight tabular-nums">
                    <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                  </p>
                  <h3 className="mt-3 text-base font-bold text-[#172554]">{stat.label}</h3>
                  <p className="mt-1.5 text-xs sm:text-sm text-[#475569] leading-relaxed">
                    {stat.context}
                  </p>
                </div>

                {/* Smooth Scroll-Triggered Progress Bar */}
                <div className="mt-5 pt-4 border-t border-[#F5F8FF]">
                  <div className="h-1.5 w-full rounded-full bg-[#EAF2FF] overflow-hidden">
                    <motion.div
                      initial={
                        prefersReducedMotion
                          ? { scaleX: stat.progressPercent / 100 }
                          : { scaleX: 0 }
                      }
                      whileInView={{ scaleX: stat.progressPercent / 100 }}
                      viewport={{ once: true, amount: 0.4 }}
                      transition={{
                        duration: 0.85,
                        delay: 0.12 + idx * 0.08,
                        ease: NATURAL_EASE,
                      }}
                      className="h-full w-full bg-gradient-to-r from-[#2563EB] to-[#06B6D4] origin-left rounded-full"
                    />
                  </div>
                </div>
              </motion.div>
            </StaggerCardItem>
          ))}
        </StaggerGrid>

        {/* Clean Partner Roster Strip */}
        <div className="mt-12 pt-8 border-t border-[#C3DAFF]">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <SectionReveal direction="left">
              <p className="text-xs font-semibold text-[#172554] shrink-0">
                Trusted by Engineering &amp; Operations Teams At
              </p>
            </SectionReveal>
            <StaggerGrid className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 flex-1">
              {CLIENT_PARTNERS.map((partner) => (
                <StaggerCardItem key={partner}>
                  <motion.div
                    whileHover={prefersReducedMotion ? undefined : { y: -3, scale: 1.02 }}
                    transition={{ duration: 0.16, ease: NATURAL_EASE }}
                    className="bg-white/80 hover:bg-white transition-colors border border-white rounded-xl px-3 py-2.5 text-center text-xs sm:text-sm font-semibold text-[#172554] truncate shadow-xs"
                  >
                    {partner}
                  </motion.div>
                </StaggerCardItem>
              ))}
            </StaggerGrid>
          </div>
        </div>
      </div>
    </section>
  );
};
