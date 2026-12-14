import React, { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { WhyChooseUsSection } from './components/WhyChooseUsSection';
import { ExpertiseSection } from './components/ExpertiseSection';
import { PortfolioSection } from './components/PortfolioSection';
import { ProcessSection } from './components/ProcessSection';
import { StatsSection } from './components/StatsSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { FaqSection } from './components/FaqSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { LoginPage } from './components/LoginPage';
import { NATURAL_EASE } from './components/MotionPrimitives';

type PageRoute = 'home' | 'login';

const getInitialRoute = (): PageRoute => {
  if (typeof window === 'undefined') return 'home';
  if (window.location.pathname === '/login' || window.location.hash === '#login') {
    return 'login';
  }
  return 'home';
};

export const CorporateWebsite: React.FC = () => {
  const [route, setRoute] = useState<PageRoute>(getInitialRoute);
  const [preselectedTopic, setPreselectedTopic] = useState<string | undefined>(undefined);
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const syncRoute = () => setRoute(getInitialRoute());
    window.addEventListener('popstate', syncRoute);
    window.addEventListener('hashchange', syncRoute);
    return () => {
      window.removeEventListener('popstate', syncRoute);
      window.removeEventListener('hashchange', syncRoute);
    };
  }, []);

  useEffect(() => {
    const onScroll = () => setShowBackToTop(window.scrollY > 640);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navigateTo = (nextRoute: PageRoute) => {
    setRoute(nextRoute);
    if (nextRoute === 'login') {
      window.history.pushState({}, '', '/login');
    } else {
      window.history.pushState({}, '', '/');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToId = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectTopicAndScroll = (topic: string) => {
    setPreselectedTopic(topic);
    scrollToId('contact');
  };

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence mode="wait">
        {route === 'login' ? (
          <LoginPage key="login-page" onBackHome={() => navigateTo('home')} />
        ) : (
          <motion.div
            key="home-page"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: NATURAL_EASE }}
            className="min-h-screen flex flex-col bg-[#F5F8FF] text-[#172554]"
          >
            <Navbar
              onContactClick={() => scrollToId('contact')}
              onLoginClick={() => navigateTo('login')}
            />

            <main className="flex-1">
              <HeroSection
                onScheduleClick={() => scrollToId('contact')}
                onPortfolioClick={() => scrollToId('portfolio')}
              />

              <AboutSection onMeetTeamClick={() => scrollToId('process')} />

              <ServicesSection onSelectService={handleSelectTopicAndScroll} />

              <WhyChooseUsSection onContactClick={() => scrollToId('contact')} />

              <ExpertiseSection />

              <PortfolioSection onStartSimilarProject={handleSelectTopicAndScroll} />

              <ProcessSection />

              <StatsSection />

              <TestimonialsSection />

              <FaqSection onContactClick={() => scrollToId('contact')} />

              <ContactSection preselectedTopic={preselectedTopic} />
            </main>

            <Footer
              onSelectService={handleSelectTopicAndScroll}
              onLoginClick={() => navigateTo('login')}
            />

            {/* Desktop-only quick Back-to-Top control */}
            <AnimatePresence>
              {showBackToTop && (
                <motion.button
                  type="button"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 12 }}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  transition={{ duration: 0.18, ease: NATURAL_EASE }}
                  onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                  aria-label="Back to top"
                  className="hidden sm:inline-flex fixed bottom-6 right-6 z-40 w-11 h-11 rounded-xl bg-gradient-to-br from-[#2563EB] via-[#06B6D4] to-[#6366F1] hover:from-[#1D4ED8] hover:via-[#0891B2] hover:to-[#4F46E5] text-white border border-white/40 shadow-[0_12px_28px_-6px_rgba(37,99,235,0.5)] items-center justify-center transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#2563EB]"
                >
                  <ArrowUp className="w-5 h-5" aria-hidden="true" />
                </motion.button>
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
    </MotionConfig>
  );
};
