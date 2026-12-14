import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { NAV_LINKS } from '../data/companyData';
import { NATURAL_EASE, ScrollProgressBar } from './MotionPrimitives';

interface NavbarProps {
  onContactClick: () => void;
  onLoginClick: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onContactClick, onLoginClick }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeHref, setActiveHref] = useState<string>('');
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = [...NAV_LINKS.slice(0, 4).map((l) => l.href.replace('#', '')), 'contact'];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveHref(`#${entry.target.id}`);
          }
        });
      },
      { rootMargin: '-40% 0px -50% 0px', threshold: 0.01 }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleLinkClick = (href: string) => {
    setMobileOpen(false);
    setActiveHref(href);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <motion.header
      initial={prefersReducedMotion ? { opacity: 1 } : { y: -18, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.45, ease: NATURAL_EASE }}
      className={`sticky top-0 z-50 w-full transition-all duration-200 ${
        scrolled
          ? 'bg-white/90 backdrop-blur-md border-b border-[#DCEBFF] shadow-[0_6px_26px_-10px_rgba(23,37,84,0.1)]'
          : 'bg-[#F5F8FF]/90 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Logo */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            setActiveHref('');
            window.scrollTo({ top: 0, behavior: 'smooth' });
            setMobileOpen(false);
          }}
          className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] rounded-lg py-1 group"
          aria-label="Bluecrest Technologies Home"
        >
          <motion.svg
            whileHover={prefersReducedMotion ? undefined : { scale: 1.05 }}
            transition={{ duration: 0.16, ease: NATURAL_EASE }}
            width="32"
            height="32"
            viewBox="0 0 32 32"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            className="shrink-0"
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
          </motion.svg>
          <span className="font-display text-xl font-bold tracking-tight text-[#172554]">
            Bluecrest
          </span>
        </a>

        {/* Zone 2: Center Navigation Links */}
        <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-7">
          {NAV_LINKS.slice(0, 4).map((link) => {
            const isActive = activeHref === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(link.href);
                }}
                className={`group relative py-1.5 text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] rounded ${
                  isActive ? 'text-[#2563EB] font-semibold' : 'text-[#475569] hover:text-[#172554]'
                }`}
              >
                <span>{link.label}</span>
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 bottom-0 h-0.5 bg-[#2563EB] origin-left transition-transform duration-200 rounded-full ${
                    isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                  }`}
                />
              </a>
            );
          })}
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              setMobileOpen(false);
              setActiveHref('#contact');
              onContactClick();
            }}
            className={`group relative py-1.5 text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] rounded ${
              activeHref === '#contact'
                ? 'text-[#2563EB] font-semibold'
                : 'text-[#475569] hover:text-[#172554]'
            }`}
          >
            <span>Contact Us</span>
            <span
              aria-hidden="true"
              className={`absolute inset-x-0 bottom-0 h-0.5 bg-[#2563EB] origin-left transition-transform duration-200 rounded-full ${
                activeHref === '#contact' ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
              }`}
            />
          </a>
        </nav>

        {/* Zone 3: Right Primary Action (Login) + Mobile Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <motion.button
            type="button"
            whileHover={prefersReducedMotion ? undefined : { y: -1, scale: 1.02 }}
            whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
            transition={{ duration: 0.14 }}
            onClick={() => {
              setMobileOpen(false);
              onLoginClick();
            }}
            className="hidden md:inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-gradient-to-r from-[#2563EB] via-[#06B6D4] to-[#4F46E5] hover:from-[#1D4ED8] hover:via-[#0891B2] hover:to-[#4338CA] rounded-xl shadow-[0_8px_20px_-4px_rgba(37,99,235,0.45)] transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#2563EB] group"
          >
            <span>Login</span>
            <ArrowRight
              className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </motion.button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl border border-[#DCEBFF] bg-white text-[#172554] hover:bg-[#EAF2FF] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Scroll Progress Hairline */}
      <ScrollProgressBar />

      {/* Mobile Navigation Drawer with smooth slide animation */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, x: -24 }}
            transition={{ duration: 0.24, ease: NATURAL_EASE }}
            className="md:hidden bg-white/95 backdrop-blur-md border-b border-[#DCEBFF] shadow-lg overflow-hidden"
          >
            <nav aria-label="Mobile Navigation" className="px-4 py-4 flex flex-col gap-1">
              {NAV_LINKS.map((link, idx) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.22, delay: idx * 0.04, ease: NATURAL_EASE }}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(link.href);
                  }}
                  className="px-3 py-3 text-base font-medium text-[#172554] hover:bg-[#EAF2FF] rounded-lg transition-colors min-h-[44px] flex items-center"
                >
                  {link.label}
                </motion.a>
              ))}
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  setMobileOpen(false);
                  onContactClick();
                }}
                className="px-3 py-3 text-base font-medium text-[#172554] hover:bg-[#EAF2FF] rounded-lg transition-colors min-h-[44px] flex items-center"
              >
                Contact Us
              </a>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onLoginClick();
                }}
                className="mt-2 w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-base font-semibold text-white bg-gradient-to-r from-[#2563EB] via-[#06B6D4] to-[#4F46E5] hover:from-[#1D4ED8] hover:via-[#0891B2] hover:to-[#4338CA] rounded-xl transition-all min-h-[44px] cursor-pointer"
              >
                <span>Login</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};
