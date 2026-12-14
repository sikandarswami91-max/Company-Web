import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, AlertCircle } from 'lucide-react';
import { FaLinkedinIn, FaXTwitter, FaGithub, FaYoutube } from 'react-icons/fa6';
import { motion, useReducedMotion } from 'motion/react';
import { NAV_LINKS, SERVICES } from '../data/companyData';
import { SectionReveal, StaggerGrid, StaggerCardItem, NATURAL_EASE } from './MotionPrimitives';

interface FooterProps {
  onSelectService: (serviceTitle: string) => void;
  onLoginClick: () => void;
}

const SOCIAL_LINKS = [
  { label: 'LinkedIn', href: '#contact', Icon: FaLinkedinIn },
  { label: 'X (Twitter)', href: '#contact', Icon: FaXTwitter },
  { label: 'GitHub', href: '#portfolio', Icon: FaGithub },
  { label: 'YouTube', href: '#process', Icon: FaYoutube },
];

export const Footer: React.FC<FooterProps> = ({ onSelectService, onLoginClick }) => {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterError, setNewsletterError] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(newsletterEmail.trim())) {
      setNewsletterError('Enter a valid email address.');
      return;
    }
    setNewsletterError('');
    setSubscribed(true);
    setNewsletterEmail('');
  };

  const scrollToSection = (href: string) => {
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <footer className="bg-[#172554] text-[#F5F8FF] pt-16 pb-10 overflow-x-clip">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/15">
          {/* Column 1: Brand Identity + Animated Social Icons */}
          <StaggerCardItem className="lg:col-span-4">
            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-2.5"
            >
              <svg
                width="30"
                height="30"
                viewBox="0 0 32 32"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <rect width="32" height="32" rx="8" fill="#2563EB" />
                <path
                  d="M9 11.5L16 7.5L23 11.5V20.5L16 24.5L9 20.5V11.5Z"
                  stroke="#FFFFFF"
                  strokeWidth="2"
                  strokeLinejoin="round"
                />
                <path
                  d="M16 7.5V16M16 16L23 11.5M16 16L9 11.5"
                  stroke="#06B6D4"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span className="font-display text-xl font-bold tracking-tight text-white">
                Bluecrest Technologies
              </span>
            </a>

            <p className="mt-4 text-sm text-[#CBD5E1] leading-relaxed max-w-sm">
              Enterprise software engineering, cloud modernization, and digital product design for
              ambitious organizations across North America, Europe, and APAC.
            </p>

            <p className="mt-4 text-xs text-[#94A3B8]">
              Bengaluru · Austin · London
            </p>

            {/* Animated Social Media Icons (react-icons) */}
            <div className="mt-5 flex items-center gap-2.5">
              {SOCIAL_LINKS.map(({ label, href, Icon }) => (
                <motion.a
                  key={label}
                  href={href}
                  aria-label={`Bluecrest on ${label}`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(href);
                  }}
                  whileHover={prefersReducedMotion ? undefined : { y: -3, scale: 1.05 }}
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.95 }}
                  transition={{ duration: 0.15, ease: NATURAL_EASE }}
                  className="w-10 h-10 rounded-xl bg-white/10 border border-white/15 text-[#F5F8FF] hover:bg-[#2563EB] hover:border-[#2563EB] hover:text-white flex items-center justify-center transition-colors duration-150"
                >
                  <Icon className="w-4 h-4" aria-hidden="true" />
                </motion.a>
              ))}
            </div>
          </StaggerCardItem>

          {/* Column 2: Navigation */}
          <StaggerCardItem className="lg:col-span-2">
            <h3 className="text-sm font-bold text-white mb-4">Company</h3>
            <ul className="space-y-2.5 text-sm text-[#CBD5E1]">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(link.href);
                    }}
                    className="inline-block hover:text-[#06B6D4] hover:translate-x-0.5 transition-all duration-150"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#why-us"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection('#why-us');
                  }}
                  className="inline-block hover:text-[#06B6D4] hover:translate-x-0.5 transition-all duration-150"
                >
                  Why Choose Us
                </a>
              </li>
              <li>
                <a
                  href="#login"
                  onClick={(e) => {
                    e.preventDefault();
                    onLoginClick();
                  }}
                  className="inline-block hover:text-[#06B6D4] hover:translate-x-0.5 transition-all duration-150"
                >
                  Client Login
                </a>
              </li>
            </ul>
          </StaggerCardItem>

          {/* Column 3: Services */}
          <StaggerCardItem className="lg:col-span-3">
            <h3 className="text-sm font-bold text-white mb-4">Capabilities</h3>
            <ul className="space-y-2.5 text-sm text-[#CBD5E1]">
              {SERVICES.slice(0, 5).map((service) => (
                <li key={service.id}>
                  <button
                    type="button"
                    onClick={() => onSelectService(service.title)}
                    className="text-left hover:text-[#06B6D4] hover:translate-x-0.5 transition-all duration-150 cursor-pointer"
                  >
                    {service.title}
                  </button>
                </li>
              ))}
            </ul>
          </StaggerCardItem>

          {/* Column 4: Quarterly Engineering Dispatch */}
          <StaggerCardItem className="lg:col-span-3">
            <h3 className="text-sm font-bold text-white mb-3">Engineering Briefings</h3>
            <p className="text-sm text-[#CBD5E1] leading-relaxed mb-4">
              Occasional notes on cloud architecture, platform reliability, and enterprise product
              delivery.
            </p>

            {subscribed ? (
              <div className="rounded-xl bg-white/10 border border-[#06B6D4]/40 p-3.5 flex items-center gap-2.5 text-xs text-white">
                <CheckCircle2 className="w-4 h-4 text-[#06B6D4] shrink-0" aria-hidden="true" />
                <span>Subscribed to Bluecrest quarterly engineering notes.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} noValidate className="space-y-2">
                <div className="flex items-stretch gap-2">
                  <label htmlFor="footer-newsletter" className="sr-only">
                    Email address for engineering briefings
                  </label>
                  <input
                    id="footer-newsletter"
                    type="email"
                    value={newsletterEmail}
                    onChange={(e) => {
                      setNewsletterEmail(e.target.value);
                      if (newsletterError) setNewsletterError('');
                    }}
                    placeholder="you@company.com"
                    className="min-w-0 flex-1 px-3.5 py-2.5 text-sm text-white placeholder-[#94A3B8] bg-white/10 border border-white/20 rounded-xl focus:outline-none focus:border-[#06B6D4] transition-colors"
                  />
                  <motion.button
                    type="submit"
                    whileHover={prefersReducedMotion ? undefined : { scale: 1.04 }}
                    whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
                    aria-label="Subscribe to newsletter"
                    className="px-3.5 py-2.5 bg-[#2563EB] hover:bg-[#06B6D4] text-white rounded-xl transition-colors flex items-center justify-center shrink-0 cursor-pointer"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </motion.button>
                </div>
                {newsletterError && (
                  <p className="flex items-center gap-1.5 text-xs text-red-300">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{newsletterError}</span>
                  </p>
                )}
              </form>
            )}
          </StaggerCardItem>
        </StaggerGrid>

        {/* Bottom Copyright Row */}
        <SectionReveal yOffset={12} className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#94A3B8]">
          <p>&copy; {new Date().getFullYear()} Bluecrest Technologies Pvt. Ltd. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('#contact');
              }}
              className="hover:text-white transition-colors"
            >
              Security &amp; Compliance
            </a>
            <a
              href="#faq"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('#faq');
              }}
              className="hover:text-white transition-colors"
            >
              Engagement Terms
            </a>
          </div>
        </SectionReveal>
      </div>
    </footer>
  );
};
