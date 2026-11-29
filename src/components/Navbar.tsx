import { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { TesseloMark } from './TesseloMark';

export type EnquiryTopic = 'General' | 'Work' | 'Services' | 'Pricing' | 'Studio' | 'Contact';

interface NavbarProps {
  onOpenEnquiry: (topic?: EnquiryTopic) => void;
  onNavigatePresentation?: (slideIndex: number) => void;
  entranceDone?: boolean;
}

const NAV_ITEMS: { label: string; topic: EnquiryTopic; sectionId: string }[] = [
  { label: 'Work', topic: 'Work', sectionId: 'work' },
  { label: 'How we work', topic: 'Services', sectionId: 'presentation' },
  { label: 'Pricing', topic: 'Pricing', sectionId: 'pricing' },
  { label: 'About', topic: 'Studio', sectionId: 'studio' },
];

const EASE = [0.16, 1, 0.3, 1] as const;

export function Navbar({ onOpenEnquiry, onNavigatePresentation, entranceDone = true }: NavbarProps) {
  const prefersReducedMotion = !!useReducedMotion();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const menuTriggerRef = useRef<HTMLButtonElement | null>(null);
  const firstMobileLinkRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.sectionId);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        } else if (window.scrollY < 260) {
          setActiveSection(null);
        }
      },
      { rootMargin: '-25% 0px -45% 0px', threshold: [0.05, 0.25, 0.5] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const focusTimer = window.setTimeout(() => {
      firstMobileLinkRef.current?.focus();
    }, 20);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
        menuTriggerRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileMenuOpen]);

  const handleNavAction = (topic: EnquiryTopic) => {
    setMobileMenuOpen(false);
    if (topic === 'Work') {
      document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' });
      return;
    }
    if (topic === 'Studio') {
      document.getElementById('studio')?.scrollIntoView({ behavior: 'smooth' });
      return;
    }
    if (topic === 'Services') {
      onNavigatePresentation?.(0);
      return;
    }
    if (topic === 'Pricing') {
      document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' });
      return;
    }
    onOpenEnquiry(topic);
  };

  return (
    <motion.header
      initial={prefersReducedMotion ? false : { opacity: 0, y: -14 }}
      animate={entranceDone || prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: -14 }}
      transition={{ duration: 0.72, ease: EASE }}
      className="pointer-events-none sticky top-0 z-40 mx-auto w-full max-w-[1440px] px-4 pt-3.5 sm:px-8 sm:pt-4 lg:px-14"
    >
      <div
        className={`apple-liquid-pill pointer-events-auto mx-auto flex max-w-[1280px] items-center justify-between gap-4 rounded-full px-5 py-2 transition-shadow duration-300 sm:px-6 md:gap-8 md:py-2.5 ${
          scrolled
            ? 'shadow-[0_18px_48px_rgba(0,0,0,0.88),0_0_38px_rgba(116,177,226,0.34),inset_0_1px_1px_rgba(220,233,249,0.62)]'
            : ''
        }`}
      >
        {/* Zone 1: Brand Lockup */}
        <a
          href="#top"
          aria-label="Tesselo — Back to top"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="group inline-flex min-h-[44px] items-center gap-2.5 font-heading text-[24px] leading-none tracking-[-0.015em] text-[#F5F8FF] whitespace-nowrap shrink-0 transition-opacity hover:opacity-90 sm:text-[26px] focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black rounded-sm"
        >
          <TesseloMark className="h-[18px] w-auto transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105 sm:h-[20px]" />
          <span>
            Tesselo<span className="ll-remarkable-text italic">.</span>
          </span>
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav aria-label="Primary" className="hidden md:flex items-center gap-7 lg:gap-9">
          {NAV_ITEMS.map((item) => {
            const isCurrent = activeSection === item.sectionId;
            return (
              <button
                key={item.label}
                type="button"
                onClick={() => handleNavAction(item.topic)}
                aria-current={isCurrent ? 'location' : undefined}
                className={`group relative inline-flex min-h-[44px] items-center px-1 font-body text-[14px] font-medium tracking-[0.01em] transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black rounded-sm ${
                  isCurrent ? 'text-[#F5F8FF]' : 'text-white/75 hover:text-[#F5F8FF]'
                }`}
              >
                <span>{item.label}</span>
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-1 bottom-2 h-px origin-left bg-gradient-to-r from-[#74B1E2] to-[#DCE9F9]/55 transition-transform duration-250 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    isCurrent ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                  }`}
                />
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action + accessible mobile menu trigger */}
        <div className="flex items-center gap-2 shrink-0 sm:gap-2.5">
          <motion.button
            type="button"
            whileHover={prefersReducedMotion ? undefined : { scale: 1.03 }}
            whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 420, damping: 28 }}
            onClick={() => onOpenEnquiry('General')}
            className="min-h-[40px] rounded-full bg-[#F0F6FF] px-4.5 py-2 font-body text-[13px] font-medium tracking-[0.01em] text-[#071122] shadow-[0_6px_26px_rgba(116,177,226,0.42)] transition-colors duration-200 hover:bg-white whitespace-nowrap shrink-0 cursor-pointer sm:min-h-[42px] sm:px-5 sm:text-[13.5px] focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black"
          >
            Start a project
          </motion.button>

          <button
            ref={menuTriggerRef}
            type="button"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-primary-nav"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="apple-liquid-pill flex h-10 w-10 items-center justify-center rounded-full text-white transition-transform duration-150 active:scale-95 md:hidden cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black"
          >
            {mobileMenuOpen ? <X className="h-4.5 w-4.5" aria-hidden="true" /> : <Menu className="h-4.5 w-4.5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Accessible floating Apple-glass mobile menu with smooth AnimatePresence */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.nav
            id="mobile-primary-nav"
            aria-label="Mobile Primary"
            initial={prefersReducedMotion ? false : { opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.24, ease: EASE }}
            className="apple-liquid-glass pointer-events-auto mx-2 mt-2.5 mb-3 rounded-[24px] px-4 py-2.5 md:hidden"
          >
            <div className="flex flex-col divide-y divide-white/10">
              {NAV_ITEMS.map((item, idx) => (
                <motion.button
                  key={item.label}
                  ref={idx === 0 ? firstMobileLinkRef : undefined}
                  type="button"
                  initial={prefersReducedMotion ? false : { opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.25, delay: idx * 0.04, ease: EASE }}
                  onClick={() => handleNavAction(item.topic)}
                  className="flex min-h-[48px] w-full items-center justify-between rounded-xl px-3 py-3 text-left font-body text-[16px] font-medium text-white/95 transition-colors hover:bg-[#74B1E2]/12 hover:text-[#74B1E2] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <span>{item.label}</span>
                </motion.button>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
