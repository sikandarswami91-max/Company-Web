import React, { useState } from 'react';
import {
  Code2,
  Cloud,
  Smartphone,
  Layers,
  BrainCircuit,
  ShieldCheck,
  ArrowRight,
} from 'lucide-react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { SERVICES, type ServiceItem } from '../data/companyData';
import {
  SectionReveal,
  SectionHeading,
  TiltCard,
  STAGGER_GRID_VARIANTS,
  STAGGER_CARD_VARIANTS,
  NATURAL_EASE,
} from './MotionPrimitives';

interface ServicesSectionProps {
  onSelectService: (serviceTitle: string) => void;
}

const CATEGORIES: Array<'All Services' | ServiceItem['category']> = [
  'All Services',
  'Engineering',
  'Cloud & Data',
  'Design & AI',
];

const ICON_MAP = {
  Code2,
  Cloud,
  Smartphone,
  Layers,
  BrainCircuit,
  ShieldCheck,
};

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onSelectService }) => {
  const [activeCategory, setActiveCategory] = useState<'All Services' | ServiceItem['category']>(
    'All Services'
  );
  const prefersReducedMotion = useReducedMotion();

  const visibleServices =
    activeCategory === 'All Services'
      ? SERVICES
      : SERVICES.filter((service) => service.category === activeCategory);

  return (
    <section id="services" className="bg-[#EAF2FF] py-20 sm:py-24 lg:py-28 overflow-x-clip">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionReveal className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12">
          <SectionHeading
            kicker="Our Services"
            title="End-to-end software capabilities built for enterprise reliability."
            subtitle="From clean-sheet product builds to cloud modernization, every engagement is structured around concrete performance outcomes."
          />

          {/* Interactive Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter services by capability"
            className="inline-flex flex-wrap items-center gap-1.5 p-1.5 bg-white/90 backdrop-blur-sm border border-[#DCEBFF] rounded-xl self-start lg:self-auto"
          >
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${
                    isActive
                      ? 'bg-[#2563EB] text-white shadow-xs'
                      : 'text-[#475569] hover:text-[#172554] hover:bg-[#F5F8FF]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </SectionReveal>

        {/* Asymmetric Bento Grid with Staggered Variants, 3D Hover Tilt & Animated Icons */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={prefersReducedMotion ? 'visible' : 'hidden'}
            whileInView="visible"
            viewport={{ once: true, amount: 0.08 }}
            exit={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -6 }}
            variants={STAGGER_GRID_VARIANTS}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {visibleServices.map((service) => {
              const Icon = ICON_MAP[service.iconName];
              const isWide = activeCategory === 'All Services' && service.featured;

              return (
                <motion.div
                  key={service.id}
                  variants={
                    prefersReducedMotion
                      ? { hidden: { opacity: 1 }, visible: { opacity: 1 } }
                      : STAGGER_CARD_VARIANTS
                  }
                  className={isWide ? 'lg:col-span-2' : 'lg:col-span-1'}
                >
                  <TiltCard className="h-full">
                    <article className="group h-full bg-white hover:bg-gradient-to-br hover:from-white hover:to-[#F5F8FF] rounded-2xl p-6 sm:p-7 border border-[#DCEBFF] hover:border-[#2563EB]/45 shadow-[0_10px_30px_-14px_rgba(23,37,84,0.1)] hover:shadow-[0_22px_44px_-14px_rgba(37,99,235,0.22)] transition-all duration-200 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-4 mb-5">
                        <div className="w-12 h-12 rounded-xl bg-[#F5F8FF] group-hover:bg-[#2563EB] border border-[#DCEBFF] group-hover:border-[#2563EB] flex items-center justify-center text-[#2563EB] group-hover:text-white transition-colors duration-200 shrink-0">
                          <Icon
                            className="w-6 h-6 transition-transform duration-200 group-hover:scale-110"
                            aria-hidden="true"
                          />
                        </div>
                        <span className="font-mono text-sm font-semibold text-[#64748B] group-hover:text-[#2563EB] transition-colors tabular-nums">
                          {service.index}
                        </span>
                      </div>

                      <div className="text-xs font-medium text-[#06B6D4] mb-1.5">
                        {service.category}
                      </div>

                      <h3 className="text-xl font-bold text-[#172554] tracking-tight">
                        {service.title}
                      </h3>

                      <p className="mt-3 text-sm sm:text-base text-[#475569] leading-relaxed">
                        {service.summary}
                      </p>

                      <div className="mt-5 pt-4 border-t border-[#EAF2FF]">
                        <p className="text-xs font-semibold text-[#172554]">
                          Measured Outcome:{' '}
                          <span className="font-normal text-[#475569]">{service.outcome}</span>
                        </p>
                      </div>
                    </div>

                    <div className="mt-6 flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-[#F5F8FF]">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-[#64748B]">
                        {service.deliverables.map((item, itemIdx) => (
                          <React.Fragment key={item}>
                            <span>{item}</span>
                            {itemIdx < service.deliverables.length - 1 && (
                              <span aria-hidden="true" className="text-[#CBD5E1]">
                                ·
                              </span>
                            )}
                          </React.Fragment>
                        ))}
                      </div>

                      <button
                        type="button"
                        onClick={() => onSelectService(service.title)}
                        className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] rounded py-1"
                      >
                        <span>Discuss Scope</span>
                        <ArrowRight
                          className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-1"
                          aria-hidden="true"
                        />
                      </button>
                    </div>
                    </article>
                  </TiltCard>
                </motion.div>
              );
            })}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};
