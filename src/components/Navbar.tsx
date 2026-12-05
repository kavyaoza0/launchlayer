import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import type { AppPage } from '../App';
import { TesseloMark, TesseloWordmark } from './TesseloMark';

export type EnquiryTopic = 'General' | 'Work' | 'Services' | 'Pricing' | 'Studio' | 'Contact';

interface NavbarProps {
  onOpenEnquiry: (topic?: EnquiryTopic) => void;
  onNavigatePresentation?: (slideIndex: number) => void;
  onNavigatePage?: (page: AppPage, targetSectionId?: string) => void;
  currentPage?: AppPage;
  entranceDone?: boolean;
}

const NAV_ITEMS: {
  label: string;
  topic: EnquiryTopic;
  sectionId: string;
  page?: Exclude<AppPage, 'home'>;
}[] = [
  { label: 'Projects', topic: 'Work', sectionId: 'projects', page: 'projects' },
  { label: 'Studio', topic: 'Studio', sectionId: 'studio' },
  { label: 'Process', topic: 'Services', sectionId: 'presentation' },
  { label: 'Pricing', topic: 'Pricing', sectionId: 'pricing' },
  { label: 'About', topic: 'Studio', sectionId: 'about', page: 'bio' },
];

const EASE = [0.16, 1, 0.3, 1] as const;
const FOCUS_RING =
  'focus:outline-none focus-visible:ring-2 focus-visible:ring-[#94CAF2] focus-visible:ring-offset-2 focus-visible:ring-offset-black';

export function Navbar({
  onOpenEnquiry,
  onNavigatePresentation,
  onNavigatePage,
  currentPage = 'home',
  entranceDone = true,
}: NavbarProps) {
  const prefersReducedMotion = !!useReducedMotion();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const headerRef = useRef<HTMLElement | null>(null);
  const menuTriggerRef = useRef<HTMLButtonElement | null>(null);
  const firstMobileLinkRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (currentPage === 'bio') {
      setActiveSection('about');
      return;
    }
    if (currentPage === 'projects') {
      setActiveSection('projects');
      return;
    }

    const sectionIds = NAV_ITEMS.filter((item) => !item.page).map((item) => item.sectionId);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) {
      setActiveSection(null);
      return;
    }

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
  }, [currentPage]);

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
    const onPointerDown = (e: PointerEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('pointerdown', onPointerDown);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('pointerdown', onPointerDown);
    };
  }, [mobileMenuOpen]);

  const handleNavAction = (item: (typeof NAV_ITEMS)[number]) => {
    const scrollBehavior: ScrollBehavior = prefersReducedMotion ? 'auto' : 'smooth';
    setMobileMenuOpen(false);
    if (item.page) {
      onNavigatePage?.(item.page);
      return;
    }
    if (currentPage !== 'home' && onNavigatePage) {
      onNavigatePage('home', item.sectionId);
      return;
    }
    if (item.topic === 'Studio') {
      document.getElementById('studio')?.scrollIntoView({ behavior: scrollBehavior });
      return;
    }
    if (item.topic === 'Services') {
      onNavigatePresentation?.(0);
      return;
    }
    if (item.topic === 'Pricing') {
      document.getElementById('pricing')?.scrollIntoView({ behavior: scrollBehavior });
      return;
    }
    onOpenEnquiry(item.topic);
  };

  return (
    <motion.header
      ref={headerRef}
      initial={prefersReducedMotion ? false : { opacity: 0, y: -12 }}
      animate={entranceDone || prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: -12 }}
      transition={{ duration: prefersReducedMotion ? 0 : 0.72, ease: EASE }}
      className="ll-container pointer-events-none relative z-40 pt-4 sm:pt-6"
    >
      <div className="apple-liquid-pill pointer-events-auto flex items-center justify-between gap-3 rounded-full px-3.5 py-1.5 sm:px-6 md:gap-8 md:py-2.5">
        {/* Zone 1: Brand Lockup */}
        <a
          href="#top"
          aria-label="Tesselo — Back to home"
          aria-current={currentPage === 'home' ? 'page' : undefined}
          onClick={(e) => {
            e.preventDefault();
            setMobileMenuOpen(false);
            if (currentPage !== 'home' && onNavigatePage) {
              onNavigatePage('home');
            } else {
              window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
            }
          }}
          className={`group inline-flex min-h-[44px] items-center gap-2 rounded-sm whitespace-nowrap shrink-0 transition-opacity hover:opacity-90 sm:gap-2.5 ${FOCUS_RING}`}
        >
          <TesseloMark className="h-[17px] w-auto drop-shadow-[0_4px_12px_rgba(116,177,226,0.34)] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105 sm:h-[23px]" />
          <TesseloWordmark className="h-[11px] w-auto sm:h-[15px]" />
          <span className="sr-only">Tesselo</span>
        </a>

        {/* Zone 2: Clean typographic navigation links */}
        <nav aria-label="Primary" className="hidden items-center gap-7 md:flex lg:gap-10">
          {NAV_ITEMS.map((item) => {
            const isCurrent = item.page
              ? currentPage === item.page
              : currentPage === 'home' && activeSection === item.sectionId;
            return (
              <button
                key={item.label}
                type="button"
                onClick={() => handleNavAction(item)}
                aria-current={isCurrent ? (item.page ? 'page' : 'location') : undefined}
                className={`group relative inline-flex min-h-[44px] items-center rounded-sm px-1 font-body text-[14px] font-medium tracking-[0.015em] transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer ${FOCUS_RING} ${
                  isCurrent ? 'text-[#F5F8FF]' : 'text-white/80 hover:text-[#F5F8FF]'
                }`}
              >
                <span>{item.label}</span>
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-1 bottom-2.5 h-px origin-left bg-gradient-to-r from-[#94CAF2] to-[#DCE9F9]/55 transition-transform duration-250 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    isCurrent ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                  }`}
                />
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action + accessible 44px mobile menu trigger */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <motion.button
            type="button"
            whileHover={prefersReducedMotion ? undefined : { scale: 1.03 }}
            whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 420, damping: 28 }}
            onClick={() => onOpenEnquiry('General')}
            className={`hidden min-h-[44px] items-center gap-1.5 rounded-full bg-[#F0F6FF] px-5 py-2 font-body text-[13.5px] font-medium tracking-[0.01em] text-[#071122] shadow-[0_8px_22px_rgba(0,0,0,0.78),inset_0_0_12px_rgba(116,177,226,0.28)] transition-colors duration-200 hover:bg-white whitespace-nowrap shrink-0 cursor-pointer sm:inline-flex ${FOCUS_RING}`}
          >
            <span>Start a project</span>
          </motion.button>

          <button
            type="button"
            onClick={() => onOpenEnquiry('General')}
            className={`inline-flex min-h-[44px] items-center rounded-full bg-[#F0F6FF] px-4 py-2 font-body text-[12.5px] font-medium text-[#071122] shadow-[0_8px_22px_rgba(0,0,0,0.78),inset_0_0_12px_rgba(116,177,226,0.28)] transition-colors hover:bg-white whitespace-nowrap shrink-0 cursor-pointer sm:hidden ${FOCUS_RING}`}
          >
            Start project
          </button>

          <button
            ref={menuTriggerRef}
            type="button"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-primary-nav"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className={`apple-liquid-pill flex h-11 w-11 items-center justify-center rounded-full text-white transition-transform duration-150 active:scale-95 md:hidden cursor-pointer ${FOCUS_RING}`}
          >
            {mobileMenuOpen ? (
              <X className="h-4.5 w-4.5" aria-hidden="true" />
            ) : (
              <Menu className="h-4.5 w-4.5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Accessible floating Apple-glass mobile menu with outside-click & Esc dismissal */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.nav
            id="mobile-primary-nav"
            aria-label="Mobile Primary"
            initial={prefersReducedMotion ? false : { opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.24, ease: EASE }}
            className="apple-liquid-glass pointer-events-auto mt-3 rounded-[24px] p-4 md:hidden"
          >
            <div className="flex flex-col divide-y divide-white/10">
              {NAV_ITEMS.map((item, idx) => {
                const isCurrent = item.page
                  ? currentPage === item.page
                  : currentPage === 'home' && activeSection === item.sectionId;
                return (
                  <motion.button
                    key={item.label}
                    ref={idx === 0 ? firstMobileLinkRef : undefined}
                    type="button"
                    aria-current={isCurrent ? (item.page ? 'page' : 'location') : undefined}
                    initial={prefersReducedMotion ? false : { opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      duration: prefersReducedMotion ? 0 : 0.25,
                      delay: prefersReducedMotion ? 0 : idx * 0.04,
                      ease: EASE,
                    }}
                    onClick={() => handleNavAction(item)}
                    className={`flex min-h-[50px] w-full items-center justify-between rounded-xl px-3 py-3 text-left font-body text-[16px] font-medium transition-colors hover:bg-[#74B1E2]/12 hover:text-[#94CAF2] cursor-pointer ${FOCUS_RING} ${
                      isCurrent ? 'text-[#94CAF2]' : 'text-white/95'
                    }`}
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="h-4 w-4 text-[#94CAF2]/85" aria-hidden="true" />
                  </motion.button>
                );
              })}
            </div>
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 px-3 pt-2 font-space-mono text-[12px] text-white/75">
              <span>Ahmedabad · Worldwide</span>
              <a
                href="mailto:tesselo.studio@gmail.com"
                className={`inline-flex min-h-[44px] items-center rounded-sm text-[#94CAF2] underline-offset-4 hover:underline ${FOCUS_RING}`}
              >
                tesselo.studio@gmail.com
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
