import React from 'react';
import { ArrowRight, Globe2, Award, Compass } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { ABOUT_COUNTERS } from '../data/companyData';
import {
  SectionReveal,
  SectionHeading,
  ImageRevealFrame,
  AnimatedCounter,
  StaggerGrid,
  StaggerCardItem,
  NATURAL_EASE,
} from './MotionPrimitives';
import { ResilientImage } from './ResilientImage';

interface AboutSectionProps {
  onMeetTeamClick: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ onMeetTeamClick }) => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#FFFFFF] py-20 sm:py-24 lg:py-28 border-t border-[#EAF2FF]"
    >
      {/* Subtle decorative floating geometric shape */}
      <motion.div
        aria-hidden="true"
        animate={prefersReducedMotion ? undefined : { y: [0, -10, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        className="hidden lg:block pointer-events-none absolute top-14 right-12 w-20 h-20 rounded-2xl border border-[#DCEBFF] bg-[#F5F8FF]/60 rotate-12"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          {/* Left: Image Reveal Frame Sliding from Left + Stat Strip */}
          <SectionReveal direction="left" className="lg:col-span-6 flex">
            <div className="relative w-full rounded-2xl bg-[#F5F8FF] p-3 border border-[#DCEBFF] flex flex-col">
              <ImageRevealFrame
                direction="left"
                className="overflow-hidden rounded-xl flex-1 min-h-[280px] sm:min-h-[360px]"
              >
                <ResilientImage
                  src="/src/assets/images/about_team_collaboration_1797252485843.jpg"
                  alt="Senior engineers and solution architects mapping out distributed cloud architecture"
                  className="w-full h-full object-cover"
                  fallbackTitle="Engineering Leadership"
                  fallbackSubtitle="Collaborative Architecture & Product Design"
                />
              </ImageRevealFrame>

              {/* Animated About Statistics Counters */}
              <div className="mt-3 grid grid-cols-3 gap-2.5">
                {ABOUT_COUNTERS.map((counter) => (
                  <div
                    key={counter.id}
                    className="bg-white rounded-xl border border-[#DCEBFF] px-3 py-3 text-center"
                  >
                    <p className="font-display text-xl sm:text-2xl font-extrabold text-[#2563EB] tabular-nums">
                      <AnimatedCounter target={counter.value} suffix={counter.suffix} />
                    </p>
                    <p className="text-[11px] sm:text-xs font-medium text-[#475569] mt-0.5 leading-tight">
                      {counter.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </SectionReveal>

          {/* Right: Editorial Company Story & Pillars Sliding from Right */}
          <SectionReveal direction="right" delay={0.08} className="lg:col-span-6 flex flex-col justify-center">
            <SectionHeading
              kicker="About Bluecrest"
              title="Engineering clarity for complex, high-growth organizations."
              subtitle="Bluecrest Technologies bridges strategic product thinking and disciplined systems engineering. We partner with mid-market leaders and enterprise innovation teams to replace fragile legacy workflows with software built to last."
            />

            <p className="mt-4 text-base text-[#475569] leading-relaxed">
              Operating across Bengaluru, Austin, and London, our cross-functional engineering pods
              integrate directly with your internal stakeholders—combining transparent sprint cadence,
              human-centered UX design, and rigorous cloud reliability standards.
            </p>

            {/* 3 Staggered Company Pillars */}
            <StaggerGrid className="mt-8 pt-8 border-t border-[#EAF2FF] grid grid-cols-1 sm:grid-cols-3 gap-6">
              <StaggerCardItem>
                <div className="w-10 h-10 rounded-xl bg-[#EAF2FF] text-[#2563EB] flex items-center justify-center mb-3">
                  <Compass className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="text-sm font-bold text-[#172554]">Outcome First</h3>
                <p className="mt-1 text-sm text-[#475569] leading-relaxed">
                  Every roadmap milestone is tied to measurable speed, revenue, or cost targets.
                </p>
              </StaggerCardItem>

              <StaggerCardItem>
                <div className="w-10 h-10 rounded-xl bg-[#E6FAFC] text-[#06B6D4] flex items-center justify-center mb-3">
                  <Award className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="text-sm font-bold text-[#172554]">Principal Ownership</h3>
                <p className="mt-1 text-sm text-[#475569] leading-relaxed">
                  Senior architects remain hands-on from discovery blueprints through production scale.
                </p>
              </StaggerCardItem>

              <StaggerCardItem>
                <div className="w-10 h-10 rounded-xl bg-[#F0EBFF] text-[#2563EB] flex items-center justify-center mb-3">
                  <Globe2 className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="text-sm font-bold text-[#172554]">Follow-the-Sun</h3>
                <p className="mt-1 text-sm text-[#475569] leading-relaxed">
                  Overlapping engineering hours across North America, Europe, and APAC time zones.
                </p>
              </StaggerCardItem>
            </StaggerGrid>

            <div className="mt-8">
              <motion.button
                type="button"
                whileHover={prefersReducedMotion ? undefined : { x: 2 }}
                whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
                transition={{ duration: 0.15, ease: NATURAL_EASE }}
                onClick={onMeetTeamClick}
                className="group inline-flex items-center gap-2 text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] rounded py-1"
              >
                <span>See how our delivery pods work</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </motion.button>
            </div>
          </SectionReveal>
        </div>
      </div>
    </section>
  );
};
