import { useState } from 'react';
import { motion, useReducedMotion, useScroll, useSpring } from 'motion/react';
import { HeroSection } from './components/HeroSection';
import { HeroVideoBackground } from './components/HeroVideoBackground';
import { LaunchLayerRibbon } from './components/LaunchLayerRibbon';
import { Navbar, type EnquiryTopic } from './components/Navbar';
import OfflineFooter from './components/OfflineFooter';
import { PhilosophyRevealSection } from './components/PhilosophyRevealSection';
import PricingSection from './components/PricingSection';
import { ProjectEnquiryDrawer } from './components/ProjectEnquiryDrawer';
import { StudioEditorialCarousel } from './components/StudioEditorialCarousel';
import { TesseloEntrance } from './components/TesseloEntrance';

export default function App() {
  const prefersReducedMotion = !!useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  const [entranceDone, setEntranceDone] = useState(false);
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [enquiryTopic, setEnquiryTopic] = useState<EnquiryTopic>('General');
  const [enquiryTier, setEnquiryTier] = useState<string | undefined>(undefined);
  const [requestedSlide, setRequestedSlide] = useState<{ index: number; nonce: number } | null>(
    null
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

      {/* Subtle top sapphire-ice scroll horizon filament */}
      {entranceDone && !prefersReducedMotion && (
        <motion.div
          aria-hidden="true"
          style={{ scaleX }}
          className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[2px] origin-left bg-gradient-to-r from-[#5E92CC] via-[#74B1E2] to-[#F0F6FF] shadow-[0_0_12px_rgba(116,177,226,0.78)]"
        />
      )}

      {/* Skip-to-content link for keyboard & screen reader users */}
      <a
        href="#top"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:bg-white focus:px-4 focus:py-2.5 focus:text-[13px] focus:font-medium focus:text-black focus:shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black"
      >
        Skip to main content
      </a>

      <Navbar
        onOpenEnquiry={handleOpenEnquiry}
        onNavigatePresentation={handleNavigatePresentation}
        entranceDone={entranceDone}
      />

      {/* Hero Wrapper with video background */}
      <div className="relative -mt-[78px] flex min-h-dvh w-full flex-col overflow-x-clip bg-black pt-[78px] sm:-mt-[84px] sm:pt-[84px]">
        <HeroVideoBackground entranceDone={entranceDone} />

        <HeroSection onOpenEnquiry={handleOpenEnquiry} entranceDone={entranceDone} />
      </div>

      {/* Primary Page Landmarks */}
      <main id="main-content" aria-label="Studio showcase and pricing" tabIndex={-1} className="focus:outline-none">
        {/* Interactive 3D Cylindrical Website Preview Ribbon */}
        <LaunchLayerRibbon id="work" />

        {/* Editorial Scroll-Driven Text Reveal */}
        <PhilosophyRevealSection />

        {/* Tesselo Scroll-to-Traverse Editorial Studio Carousel */}
        <StudioEditorialCarousel
          onOpenEnquiry={handleOpenEnquiry}
          requestedSlide={requestedSlide}
        />

        {/* Tesselo Pricing Section */}
        <PricingSection onSelectPackage={(topic, tierId) => handleOpenEnquiry(topic, tierId)} />
      </main>

      <OfflineFooter onOpenEnquiry={handleOpenEnquiry} />

      <ProjectEnquiryDrawer
        isOpen={enquiryOpen}
        initialTopic={enquiryTopic}
        initialTier={enquiryTier}
        onClose={() => setEnquiryOpen(false)}
      />
    </div>
  );
}
