import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from 'motion/react';
import BioPage from './components/BioPage';
import { HeroSection } from './components/HeroSection';
import { HeroVideoBackground } from './components/HeroVideoBackground';
import { LaunchLayerRibbon } from './components/LaunchLayerRibbon';
import { Navbar, type EnquiryTopic } from './components/Navbar';
import OfflineFooter from './components/OfflineFooter';
import { PhilosophyRevealSection } from './components/PhilosophyRevealSection';
import PricingSection from './components/PricingSection';
import { ProjectEnquiryDrawer } from './components/ProjectEnquiryDrawer';
import { ProjectsSection } from './components/ProjectsSection';
import { StudioEditorialCarousel } from './components/StudioEditorialCarousel';
import { TesseloEntrance } from './components/TesseloEntrance';

type AppPage = 'home' | 'bio';

function readPageFromHash(): AppPage {
  if (typeof window === 'undefined') return 'home';
  const h = window.location.hash.toLowerCase();
  return h === '#about' || h === '#bio' ? 'bio' : 'home';
}

export default function App() {
  const prefersReducedMotion = !!useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  const [currentPage, setCurrentPage] = useState<AppPage>(() => readPageFromHash());
  const [entranceDone, setEntranceDone] = useState(() => readPageFromHash() === 'bio');
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [enquiryTopic, setEnquiryTopic] = useState<EnquiryTopic>('General');
  const [enquiryTier, setEnquiryTier] = useState<string | undefined>(undefined);
  const [requestedSlide, setRequestedSlide] = useState<{ index: number; nonce: number } | null>(
    null
  );

  useEffect(() => {
    const syncFromLocation = () => {
      const next = readPageFromHash();
      setCurrentPage(next);
      if (next === 'bio') {
        setEntranceDone(true);
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    };
    window.addEventListener('hashchange', syncFromLocation);
    window.addEventListener('popstate', syncFromLocation);
    return () => {
      window.removeEventListener('hashchange', syncFromLocation);
      window.removeEventListener('popstate', syncFromLocation);
    };
  }, []);

  const navigateToPage = useCallback((page: AppPage, targetSectionId?: string) => {
    setCurrentPage(page);
    setEntranceDone(true);

    if (page === 'bio') {
      if (window.location.hash !== '#about') {
        window.history.pushState(null, '', '#about');
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (window.location.hash === '#about' || window.location.hash === '#bio') {
      const nextUrl = targetSectionId ? `#${targetSectionId}` : window.location.pathname + window.location.search;
      window.history.pushState(null, '', nextUrl);
    }

    if (targetSectionId) {
      window.setTimeout(() => {
        document.getElementById(targetSectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 120);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const handleOpenEnquiry = (topic: EnquiryTopic = 'General', tierId?: string) => {
    setEnquiryTopic(topic);
    setEnquiryTier(tierId);
    setEnquiryOpen(true);
  };

  const handleNavigatePresentation = (slideIndex: number) => {
    setRequestedSlide({ index: slideIndex, nonce: Date.now() });
  };

  return (
    <div className="w-full bg-black font-body text-white">
      {!entranceDone && <TesseloEntrance onComplete={() => setEntranceDone(true)} />}

      {/* Subtle top sapphire-ice scroll horizon filament */}
      {entranceDone && !prefersReducedMotion && (
        <motion.div
          aria-hidden="true"
          style={{ scaleX }}
          className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[2px] origin-left bg-gradient-to-r from-[#5E92CC] via-[#74B1E2] to-[#F0F6FF]"
        />
      )}

      {/* Skip-to-content link for keyboard & screen reader users */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:bg-white focus:px-4 focus:py-2.5 focus:text-[13px] focus:font-medium focus:text-black focus:shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black"
      >
        Skip to main content
      </a>

      <Navbar
        onOpenEnquiry={handleOpenEnquiry}
        onNavigatePresentation={handleNavigatePresentation}
        onNavigatePage={navigateToPage}
        currentPage={currentPage}
        entranceDone={entranceDone}
      />

      <AnimatePresence mode="wait">
        {currentPage === 'bio' ? (
          <div key="bio-view">
            <BioPage
              onBackHome={(sectionId) => navigateToPage('home', sectionId)}
              onOpenEnquiry={handleOpenEnquiry}
            />
          </div>
        ) : (
          <motion.div
            key="home-view"
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0 }}
            transition={{ duration: 0.28 }}
          >
            {/* Hero Wrapper with WebGL prism background */}
            <div className="relative -mt-[76px] flex min-h-svh w-full flex-col overflow-x-clip bg-black pt-[76px] sm:-mt-[88px] sm:min-h-dvh sm:pt-[88px]">
              <HeroVideoBackground entranceDone={entranceDone} />

              <HeroSection onOpenEnquiry={handleOpenEnquiry} entranceDone={entranceDone} />
            </div>

            {/* Primary Page Landmarks */}
            <main
              id="main-content"
              aria-label="Studio showcase and pricing"
              tabIndex={-1}
              className="focus:outline-none"
            >
              {/* Interactive 3D Cylindrical Website Preview Ribbon */}
              <LaunchLayerRibbon id="work" />

              {/* Editorial Scroll-Driven Text Reveal */}
              <PhilosophyRevealSection />

              {/* Tesselo Scroll-Driven SVG Journey Showcase */}
              <StudioEditorialCarousel
                onOpenEnquiry={handleOpenEnquiry}
                requestedSlide={requestedSlide}
              />

              {/* Tesselo Pricing Section */}
              <PricingSection
                onSelectPackage={(topic, tierId) => handleOpenEnquiry(topic, tierId)}
              />

              {/* Selected Client Projects Showcase */}
              <ProjectsSection onOpenEnquiry={handleOpenEnquiry} />
            </main>

            <OfflineFooter
              onOpenEnquiry={handleOpenEnquiry}
              onOpenBioPage={() => navigateToPage('bio')}
              onNavigateSection={(sectionId) => navigateToPage('home', sectionId)}
            />
          </motion.div>
        )}
      </AnimatePresence>

      <ProjectEnquiryDrawer
        isOpen={enquiryOpen}
        initialTopic={enquiryTopic}
        initialTier={enquiryTier}
        onClose={() => setEnquiryOpen(false)}
      />
    </div>
  );
}
