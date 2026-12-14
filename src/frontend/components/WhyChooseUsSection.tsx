import React from 'react';
import { CheckCircle2, Zap, Lock, Users, ArrowRight } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { WHY_CHOOSE_US } from '../data/companyData';
import {
  SectionReveal,
  SectionHeading,
  StaggerGrid,
  StaggerCardItem,
  NATURAL_EASE,
} from './MotionPrimitives';

interface WhyChooseUsSectionProps {
  onContactClick: () => void;
}

const ICON_MAP = {
  CheckCircle2,
  Zap,
  Lock,
  Users,
};

export const WhyChooseUsSection: React.FC<WhyChooseUsSectionProps> = ({ onContactClick }) => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="why-us" className="bg-[#F0EBFF] py-20 sm:py-24 lg:py-28 overflow-x-clip">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Narrative + Clean Architectural Blueprint SVG */}
          <SectionReveal direction="left" className="lg:col-span-5">
            <SectionHeading
              kicker="Why Choose Bluecrest"
              title="Built like an internal engineering team, accountable like a partner."
              subtitle="We eliminate the common agency friction—junior handoffs, vague timelines, and opaque pricing—with disciplined pods and full code ownership."
            />

            <div className="mt-8 rounded-2xl bg-white/85 border border-white p-6 shadow-[0_12px_32px_-12px_rgba(23,37,84,0.08)]">
              <div className="flex items-center justify-between text-xs font-semibold text-[#172554] mb-4">
                <span>Delivery Governance Model</span>
                <span className="font-mono text-[#2563EB]">Sprint 0 → Scale</span>
              </div>
              {/* Clean geometric SVG system diagram */}
              <svg
                viewBox="0 0 360 120"
                className="w-full h-auto"
                role="img"
                aria-label="Engineering governance diagram connecting Architecture, Bi-Weekly Builds, and Automated Security"
              >
                <rect x="6" y="20" width="96" height="80" rx="12" fill="#EAF2FF" stroke="#2563EB" strokeWidth="1.5" />
                <text x="54" y="56" textAnchor="middle" fill="#172554" fontSize="11" fontWeight="700">
                  Architecture
                </text>
                <text x="54" y="74" textAnchor="middle" fill="#475569" fontSize="9.5">
                  Principal Lead
                </text>

                <path d="M104 60H130" stroke="#06B6D4" strokeWidth="2" strokeDasharray="3 3" />

                <rect x="132" y="20" width="96" height="80" rx="12" fill="#E6FAFC" stroke="#06B6D4" strokeWidth="1.5" />
                <text x="180" y="56" textAnchor="middle" fill="#172554" fontSize="11" fontWeight="700">
                  2-Week Sprints
                </text>
                <text x="180" y="74" textAnchor="middle" fill="#475569" fontSize="9.5">
                  Live Staging
                </text>

                <path d="M230 60H256" stroke="#2563EB" strokeWidth="2" strokeDasharray="3 3" />

                <rect x="258" y="20" width="96" height="80" rx="12" fill="#F5F8FF" stroke="#2563EB" strokeWidth="1.5" />
                <text x="306" y="56" textAnchor="middle" fill="#172554" fontSize="11" fontWeight="700">
                  100% IP Rights
                </text>
                <text x="306" y="74" textAnchor="middle" fill="#475569" fontSize="9.5">
                  Client Repo
                </text>
              </svg>
            </div>

            <div className="mt-7">
              <motion.button
                type="button"
                whileHover={prefersReducedMotion ? undefined : { y: -2, scale: 1.02 }}
                whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
                transition={{ duration: 0.15, ease: NATURAL_EASE }}
                onClick={onContactClick}
                className="group inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#172554] hover:bg-[#2563EB] rounded-xl transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
              >
                <span>Request Architecture Review</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </motion.button>
            </div>
          </SectionReveal>

          {/* Right Column: Staggered 2x2 Differentiator Cards */}
          <StaggerGrid className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {WHY_CHOOSE_US.map((item) => {
              const Icon = ICON_MAP[item.iconName];
              return (
                <StaggerCardItem key={item.id}>
                  <motion.div
                    whileHover={prefersReducedMotion ? undefined : { y: -4, scale: 1.015 }}
                    transition={{ duration: 0.18, ease: NATURAL_EASE }}
                    className="h-full bg-white rounded-2xl p-6 border border-[#E2D9FF] shadow-[0_10px_28px_-14px_rgba(23,37,84,0.1)] hover:shadow-[0_20px_40px_-14px_rgba(37,99,235,0.18)] transition-shadow duration-200 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <div className="w-11 h-11 rounded-xl bg-[#F0EBFF] text-[#2563EB] flex items-center justify-center">
                          <Icon className="w-5 h-5" aria-hidden="true" />
                        </div>
                        <span className="font-mono text-xs font-semibold text-[#64748B] tabular-nums">
                          {item.index}
                        </span>
                      </div>
                      <h3 className="text-lg font-bold text-[#172554]">{item.title}</h3>
                      <p className="mt-2.5 text-sm text-[#475569] leading-relaxed">
                        {item.description}
                      </p>
                    </div>

                    <div className="mt-5 pt-4 border-t border-[#F5F8FF] text-xs font-semibold text-[#2563EB] tabular-nums">
                      {item.metric}
                    </div>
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
