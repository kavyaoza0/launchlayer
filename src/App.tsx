import { useCallback, useEffect, useRef, useState } from 'react';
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
import ProjectsPage from './components/ProjectsPage';
import { ProjectsSection } from './components/ProjectsSection';
import { StudioEditorialCarousel } from './components/StudioEditorialCarousel';
import { TesseloEntrance } from './components/TesseloEntrance';

export type AppPage = 'home' | 'projects' | 'bio';

const PAGE_TITLES: Record<AppPage, string> = {
  home: 'Tesselo — Web Design & Development Studio',
  projects: 'Selected Projects — Tesselo Studio',
  bio: 'About — Tesselo Studio',
};

const PAGE_ANNOUNCEMENTS: Record<AppPage, string> = {
  home: 'Navigated to Tesselo home page.',
  projects: 'Navigated to Selected Projects page.',
  bio: 'Navigated to About Tesselo page.',
};

function readPageFromHash(): AppPage {
  if (typeof window === 'undefined') return 'home';
  const h = window.location.hash.toLowerCase();
  if (h === '#about' || h === '#bio') return 'bio';
  if (h === '#projects' || h === '#project') return 'projects';
  return 'home';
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
  const [entranceDone, setEntranceDone] = useState(() => readPageFromHash() !== 'home');
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [enquiryTopic, setEnquiryTopic] = useState<EnquiryTopic>('General');
  const [enquiryTier, setEnquiryTier] = useState<string | undefined>(undefined);
  const [requestedSlide, setRequestedSlide] = useState<{ index: number; nonce: number } | null>(
    null
  );
  const [routeAnnouncement, setRouteAnnouncement] = useState('');
  const isFirstRenderRef = useRef(true);

  const focusMainLandmark = useCallback(() => {
    window.setTimeout(() => {
      const mainEl = document.getElementById('main-content');
      mainEl?.focus({ preventScroll: true });
    }, 80);
  }, []);

  // Sync document.title and announce SPA route changes for screen-reader users
  useEffect(() => {
    document.title = PAGE_TITLES[currentPage];
    if (isFirstRenderRef.current) {
      isFirstRenderRef.current = false;
      return;
    }
    setRouteAnnouncement(PAGE_ANNOUNCEMENTS[currentPage]);
  }, [currentPage]);

  useEffect(() => {
    const syncFromLocation = () => {
      const next = readPageFromHash();
      setCurrentPage(next);
      if (next !== 'home') {
        setEntranceDone(true);
        window.scrollTo({ top: 0, behavior: 'auto' });
        focusMainLandmark();
      }
    };
    window.addEventListener('hashchange', syncFromLocation);
    window.addEventListener('popstate', syncFromLocation);
    return () => {
      window.removeEventListener('hashchange', syncFromLocation);
      window.removeEventListener('popstate', syncFromLocation);
    };
  }, [focusMainLandmark]);

  const navigateToPage = useCallback(
    (page: AppPage, targetSectionId?: string) => {
      const scrollBehavior: ScrollBehavior = prefersReducedMotion ? 'auto' : 'smooth';
      setCurrentPage(page);
      setEntranceDone(true);

      if (page === 'bio') {
        if (window.location.hash !== '#about') {
          window.history.pushState(null, '', '#about');
        }
        window.scrollTo({ top: 0, behavior: scrollBehavior });
        focusMainLandmark();
        return;
      }

      if (page === 'projects') {
        if (window.location.hash !== '#projects') {
          window.history.pushState(null, '', '#projects');
        }
        window.scrollTo({ top: 0, behavior: scrollBehavior });
        focusMainLandmark();
        return;
      }

      const currentHash = window.location.hash.toLowerCase();
      if (
        currentHash === '#about' ||
        currentHash === '#bio' ||
        currentHash === '#projects' ||
        currentHash === '#project'
      ) {
        const nextUrl = targetSectionId
          ? `#${targetSectionId}`
          : window.location.pathname + window.location.search;
        window.history.pushState(null, '', nextUrl);
      }

      if (targetSectionId) {
        window.setTimeout(() => {
          const section = document.getElementById(targetSectionId);
          section?.scrollIntoView({ behavior: scrollBehavior, block: 'start' });
        }, 120);
      } else {
        window.scrollTo({ top: 0, behavior: scrollBehavior });
        focusMainLandmark();
      }
    },
    [focusMainLandmark, prefersReducedMotion]
  );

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

      {/* Live route announcement region for assistive technology */}
      <div className="sr-only" role="status" aria-live="polite" aria-atomic="true">
        {routeAnnouncement}
      </div>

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
        onClick={(e) => {
          const mainEl = document.getElementById('main-content');
          if (mainEl) {
            e.preventDefault();
            mainEl.focus();
            mainEl.scrollIntoView({
              behavior: prefersReducedMotion ? 'auto' : 'smooth',
              block: 'start',
            });
          }
        }}
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:inline-flex focus:min-h-[44px] focus:items-center focus:rounded-full focus:bg-[#F0F6FF] focus:px-5 focus:py-2.5 focus:text-[13.5px] focus:font-medium focus:text-[#071122] focus:shadow-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#94CAF2] focus-visible:ring-offset-2 focus-visible:ring-offset-black"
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
        {currentPage === 'projects' ? (
          <div key="projects-view">
            <ProjectsPage
              onBackHome={(sectionId) => navigateToPage('home', sectionId)}
              onOpenBioPage={() => navigateToPage('bio')}
              onOpenEnquiry={handleOpenEnquiry}
            />
          </div>
        ) : currentPage === 'bio' ? (
          <div key="bio-view">
            <BioPage
              onBackHome={(sectionId) => navigateToPage('home', sectionId)}
              onOpenProjectsPage={() => navigateToPage('projects')}
              onOpenEnquiry={handleOpenEnquiry}
            />
          </div>
        ) : (
          <motion.div
            key="home-view"
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.28 }}
          >
            {/* Primary Page Landmark encompassing Hero + Showcase + Pricing + Projects Portal */}
            <main
              id="main-content"
              aria-label="Tesselo studio showcase and pricing"
              tabIndex={-1}
              className="focus:outline-none"
            >
              {/* Hero Wrapper with WebGL prism background */}
              <div className="relative -mt-[76px] flex min-h-svh w-full flex-col overflow-x-clip bg-black pt-[76px] sm:-mt-[88px] sm:min-h-dvh sm:pt-[88px]">
                <HeroVideoBackground entranceDone={entranceDone} />

                <HeroSection onOpenEnquiry={handleOpenEnquiry} entranceDone={entranceDone} />
              </div>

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

              {/* Compact Portal Preview linking to Dedicated Projects Page */}
              <ProjectsSection
                onOpenEnquiry={handleOpenEnquiry}
                onOpenProjectsPage={() => navigateToPage('projects')}
              />
            </main>

            <OfflineFooter
              onOpenEnquiry={handleOpenEnquiry}
              onOpenBioPage={() => navigateToPage('bio')}
              onOpenProjectsPage={() => navigateToPage('projects')}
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
