import React, { useState, useEffect } from 'react';
import { ArrowUpRight, X, CheckCircle2, ArrowRight, Eye } from 'lucide-react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { CASE_STUDIES, type CaseStudy } from '../data/companyData';
import {
  SectionReveal,
  SectionHeading,
  TiltCard,
  ImageRevealFrame,
  STAGGER_GRID_VARIANTS,
  STAGGER_CARD_VARIANTS,
  NATURAL_EASE,
} from './MotionPrimitives';
import { ResilientImage } from './ResilientImage';

interface PortfolioSectionProps {
  onStartSimilarProject: (projectName: string) => void;
}

const INDUSTRIES: Array<'All Case Studies' | CaseStudy['industry']> = [
  'All Case Studies',
  'FinTech',
  'AgriTech & Supply',
  'Healthcare',
  'Enterprise SaaS',
];

const EnterpriseSaasSvgVisual: React.FC = () => (
  <div className="w-full h-full bg-gradient-to-br from-[#EAF2FF] via-[#F5F8FF] to-[#E6FAFC] p-5 sm:p-6 flex flex-col justify-between select-none transition-transform duration-500 ease-out group-hover:scale-[1.03]">
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-2">
        <span className="w-2.5 h-2.5 rounded-full bg-[#2563EB]" />
        <span className="text-xs font-semibold text-[#172554]">Northstar Talent Graph</span>
      </div>
      <span className="font-mono text-[11px] font-medium text-[#2563EB] bg-white px-2.5 py-1 rounded-md border border-[#DCEBFF]">
        110ms query
      </span>
    </div>

    <div className="my-4 grid grid-cols-3 gap-3">
      <div className="bg-white rounded-xl p-3 border border-[#DCEBFF] shadow-xs">
        <p className="text-[11px] text-[#64748B]">Active Profiles</p>
        <p className="text-lg font-bold text-[#172554] tabular-nums mt-0.5">114,200</p>
      </div>
      <div className="bg-white rounded-xl p-3 border border-[#DCEBFF] shadow-xs">
        <p className="text-[11px] text-[#64748B]">Match Score</p>
        <p className="text-lg font-bold text-[#2563EB] tabular-nums mt-0.5">94.8%</p>
      </div>
      <div className="bg-white rounded-xl p-3 border border-[#DCEBFF] shadow-xs">
        <p className="text-[11px] text-[#64748B]">Cloud Cost</p>
        <p className="text-lg font-bold text-[#06B6D4] tabular-nums mt-0.5">-38%</p>
      </div>
    </div>

    <div className="bg-white rounded-xl p-3.5 border border-[#DCEBFF] flex items-center justify-between gap-3">
      <div className="flex-1 space-y-2">
        <div className="h-2 rounded-full bg-[#EAF2FF] overflow-hidden">
          <div className="h-full w-4/5 bg-[#2563EB] rounded-full" />
        </div>
        <div className="h-2 rounded-full bg-[#E6FAFC] overflow-hidden">
          <div className="h-full w-2/3 bg-[#06B6D4] rounded-full" />
        </div>
      </div>
      <span className="text-xs font-semibold text-[#172554] whitespace-nowrap tabular-nums">
        +68% Velocity
      </span>
    </div>
  </div>
);

export const PortfolioSection: React.FC<PortfolioSectionProps> = ({
  onStartSimilarProject,
}) => {
  const [selectedIndustry, setSelectedIndustry] = useState<
    'All Case Studies' | CaseStudy['industry']
  >('All Case Studies');
  const [activeCaseStudy, setActiveCaseStudy] = useState<CaseStudy | null>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveCaseStudy(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const filteredStudies =
    selectedIndustry === 'All Case Studies'
      ? CASE_STUDIES
      : CASE_STUDIES.filter((study) => study.industry === selectedIndustry);

  const staticCardVariant = { hidden: { opacity: 1 }, visible: { opacity: 1 } };

  return (
    <section id="portfolio" className="bg-[#F5F8FF] py-20 sm:py-24 lg:py-28 overflow-x-clip">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12">
          <SectionHeading
            kicker="Our Work"
            title="Selected platforms delivered with measurable business impact."
            subtitle="Inspect real engineering architectures, operational turnarounds, and verified production outcomes across industries."
          />

          {/* Industry Filter Buttons */}
          <SectionReveal direction="right">
            <div
              role="tablist"
              aria-label="Filter portfolio by industry"
              className="inline-flex flex-wrap items-center gap-1.5 p-1.5 bg-white border border-[#DCEBFF] rounded-xl self-start lg:self-auto"
            >
              {INDUSTRIES.map((industry) => {
                const active = selectedIndustry === industry;
                return (
                  <motion.button
                    key={industry}
                    role="tab"
                    type="button"
                    aria-selected={active}
                    whileHover={prefersReducedMotion ? undefined : { scale: 1.02 }}
                    whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
                    onClick={() => setSelectedIndustry(industry)}
                    className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${
                      active
                        ? 'bg-[#2563EB] text-white shadow-xs'
                        : 'text-[#475569] hover:text-[#172554] hover:bg-[#EAF2FF]'
                    }`}
                  >
                    {industry}
                  </motion.button>
                );
              })}
            </div>
          </SectionReveal>
        </div>

        {/* Portfolio Grid with Staggered Slide-Up & Hover Overlays */}
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedIndustry}
            initial={prefersReducedMotion ? 'visible' : 'hidden'}
            whileInView="visible"
            viewport={{ once: true, amount: 0.08 }}
            exit={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
            variants={STAGGER_GRID_VARIANTS}
            className="grid grid-cols-1 md:grid-cols-2 gap-8"
          >
            {filteredStudies.map((study, index) => (
              <motion.div
                key={study.id}
                variants={prefersReducedMotion ? staticCardVariant : STAGGER_CARD_VARIANTS}
              >
                <TiltCard className="h-full" maxTilt={3.5}>
                  <article className="group h-full bg-white rounded-2xl border border-[#DCEBFF] hover:border-[#2563EB]/40 overflow-hidden shadow-[0_12px_32px_-16px_rgba(23,37,84,0.12)] hover:shadow-[0_24px_48px_-16px_rgba(37,99,235,0.22)] transition-all duration-200 flex flex-col">
                    {/* Visual Frame with Alternating Left/Right Slide Reveal + Zoom Overlay */}
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#EAF2FF] border-b border-[#DCEBFF]">
                      <ImageRevealFrame
                        direction={index % 2 === 0 ? 'left' : 'right'}
                        delay={0.05}
                        className="w-full h-full"
                      >
                        {study.image ? (
                          <ResilientImage
                            src={study.image}
                            alt={study.imageAlt}
                            className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                            fallbackTitle={study.title}
                            fallbackSubtitle={study.client}
                          />
                        ) : (
                          <EnterpriseSaasSvgVisual />
                        )}
                      </ImageRevealFrame>

                      {/* Attractive Hover Overlay (Measured Scrim) */}
                      <div
                        className="absolute inset-0 bg-gradient-to-t from-[#172554]/85 via-[#172554]/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-250 flex items-end justify-between p-5 pointer-events-none group-hover:pointer-events-auto"
                      >
                        <div className="text-white translate-y-2 group-hover:translate-y-0 transition-transform duration-250">
                          <p className="text-xs font-medium text-[#BAE6FD]">
                            {study.client} · {study.year}
                          </p>
                          <p className="text-sm font-bold mt-0.5 tabular-nums">
                            {study.headlineMetric}
                          </p>
                        </div>

                        <motion.button
                          type="button"
                          whileHover={prefersReducedMotion ? undefined : { scale: 1.03 }}
                          whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
                          onClick={() => setActiveCaseStudy(study)}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/95 text-[#172554] text-xs font-semibold shadow-md translate-y-2 group-hover:translate-y-0 transition-all duration-250 hover:bg-[#2563EB] hover:text-white cursor-pointer"
                        >
                          <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Inspect Project</span>
                        </motion.button>
                      </div>
                    </div>

                    {/* Card Content */}
                    <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#64748B]">
                          <span className="text-[#2563EB] font-semibold">{study.industry}</span>
                          <span aria-hidden="true">·</span>
                          <span>{study.client}</span>
                          <span aria-hidden="true">·</span>
                          <span className="tabular-nums">{study.year}</span>
                        </div>

                        <h3 className="mt-2.5 text-xl sm:text-2xl font-bold text-[#172554] tracking-tight">
                          {study.title}
                        </h3>

                        <p className="mt-2.5 text-sm sm:text-base text-[#475569] leading-relaxed">
                          {study.summary}
                        </p>
                      </div>

                      <div className="mt-6 pt-5 border-t border-[#EAF2FF] flex flex-wrap items-center justify-between gap-4">
                        <div>
                          <p className="text-base font-bold text-[#172554] tabular-nums">
                            {study.headlineMetric}
                          </p>
                          <p className="text-xs text-[#64748B] tabular-nums mt-0.5">
                            {study.secondaryMetric}
                          </p>
                        </div>

                        <motion.button
                          type="button"
                          whileHover={prefersReducedMotion ? undefined : { scale: 1.02 }}
                          whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
                          onClick={() => setActiveCaseStudy(study)}
                          className="group/btn inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-semibold text-[#172554] bg-[#F5F8FF] hover:bg-[#2563EB] hover:text-white border border-[#DCEBFF] hover:border-[#2563EB] rounded-xl transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
                        >
                          <span>Read Case Study</span>
                          <ArrowUpRight
                            className="w-4 h-4 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                            aria-hidden="true"
                          />
                        </motion.button>
                      </div>
                    </div>
                  </article>
                </TiltCard>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Case Study Detail Modal */}
      <AnimatePresence>
        {activeCaseStudy && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#172554]/55 backdrop-blur-xs flex items-center justify-center p-4"
            onClick={() => setActiveCaseStudy(null)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="case-study-modal-title"
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.2, ease: NATURAL_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-white rounded-2xl border border-[#DCEBFF] shadow-2xl p-6 sm:p-8"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 text-xs font-medium text-[#64748B]">
                    <span className="font-semibold text-[#2563EB]">
                      {activeCaseStudy.industry}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{activeCaseStudy.client}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{activeCaseStudy.year}</span>
                  </div>
                  <h3
                    id="case-study-modal-title"
                    className="mt-2 text-2xl font-bold text-[#172554]"
                  >
                    {activeCaseStudy.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveCaseStudy(null)}
                  aria-label="Close case study details"
                  className="w-10 h-10 rounded-xl bg-[#F5F8FF] hover:bg-[#EAF2FF] text-[#172554] flex items-center justify-center shrink-0 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4 bg-[#F5F8FF] rounded-xl p-4 border border-[#DCEBFF]">
                <div>
                  <p className="text-xs text-[#64748B]">Primary Outcome</p>
                  <p className="text-lg font-bold text-[#2563EB] tabular-nums">
                    {activeCaseStudy.headlineMetric}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-[#64748B]">Scale &amp; Reliability</p>
                  <p className="text-lg font-bold text-[#172554] tabular-nums">
                    {activeCaseStudy.secondaryMetric}
                  </p>
                </div>
              </div>

              <div className="mt-6 space-y-5">
                <div>
                  <h4 className="text-sm font-bold text-[#172554]">The Operational Challenge</h4>
                  <p className="mt-1.5 text-sm sm:text-base text-[#475569] leading-relaxed">
                    {activeCaseStudy.challenge}
                  </p>
                </div>

                <div>
                  <h4 className="text-sm font-bold text-[#172554]">Engineered Solution</h4>
                  <p className="mt-1.5 text-sm sm:text-base text-[#475569] leading-relaxed">
                    {activeCaseStudy.solution}
                  </p>
                </div>

                <div>
                  <h4 className="text-sm font-bold text-[#172554]">Verified Results</h4>
                  <ul className="mt-2 space-y-2">
                    {activeCaseStudy.impact.map((bullet, idx) => (
                      <motion.li
                        key={bullet}
                        initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, x: -6 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.2, delay: idx * 0.05 }}
                        className="flex items-start gap-2.5 text-sm text-[#475569]"
                      >
                        <CheckCircle2
                          className="w-4 h-4 text-[#06B6D4] mt-0.5 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{bullet}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-8 pt-5 border-t border-[#EAF2FF] flex flex-wrap items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setActiveCaseStudy(null)}
                  className="px-4 py-2.5 text-sm font-semibold text-[#475569] hover:text-[#172554] rounded-xl cursor-pointer"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const projectTitle = activeCaseStudy.title;
                    setActiveCaseStudy(null);
                    onStartSimilarProject(projectTitle);
                  }}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-xl transition-colors cursor-pointer"
                >
                  <span>Build a Similar Platform</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
