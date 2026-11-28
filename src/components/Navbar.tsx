import { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';

export type EnquiryTopic = 'General' | 'Work' | 'Services' | 'Pricing' | 'Studio' | 'Contact';

interface NavbarProps {
  onOpenEnquiry: (topic?: EnquiryTopic) => void;
  onNavigatePresentation?: (slideIndex: number) => void;
  entranceDone?: boolean;
}

const NAV_ITEMS: { label: string; topic: EnquiryTopic }[] = [
  { label: 'Work', topic: 'Work' },
  { label: 'How we work', topic: 'Services' },
  { label: 'Pricing', topic: 'Pricing' },
  { label: 'About', topic: 'Studio' },
];

export function Navbar({ onOpenEnquiry, onNavigatePresentation, entranceDone = true }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const menuTriggerRef = useRef<HTMLButtonElement | null>(null);
  const firstMobileLinkRef = useRef<HTMLButtonElement | null>(null);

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
    <header
      className={`relative z-20 mx-auto w-full max-w-[1440px] px-4 pt-3.5 sm:px-8 sm:pt-5 lg:px-14 transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        entranceDone ? 'translate-y-0 opacity-100' : '-translate-y-2 opacity-0'
      }`}
    >
      <div className="apple-liquid-pill mx-auto flex max-w-[1260px] items-center justify-between gap-4 rounded-full px-5 py-2 sm:px-6 md:gap-8 md:py-2.5">
        {/* Zone 1: Single-element Brand Wordmark */}
        <a
          href="#top"
          aria-label="Tesselo — Back to top"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="inline-flex min-h-[44px] items-center font-heading text-[24px] leading-none tracking-[-0.015em] text-white whitespace-nowrap shrink-0 transition-opacity hover:opacity-85 sm:text-[26px] focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black rounded-sm"
        >
          Tesselo<span className="italic text-[#E8D8BE]">.</span>
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav aria-label="Primary" className="hidden md:flex items-center gap-7 lg:gap-9">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => handleNavAction(item.topic)}
              className="group relative inline-flex min-h-[44px] items-center px-1 font-body text-[14px] font-medium tracking-[0.01em] text-white/82 transition-colors duration-200 hover:text-white whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black rounded-sm"
            >
              <span>{item.label}</span>
              <span
                aria-hidden="true"
                className="absolute inset-x-1 bottom-2 h-px origin-left scale-x-0 bg-gradient-to-r from-[#F3E7D2] to-white/40 transition-transform duration-250 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100"
              />
            </button>
          ))}
        </nav>

        {/* Zone 3: Single primary action + accessible mobile menu trigger */}
        <div className="flex items-center gap-2 shrink-0 sm:gap-2.5">
          <button
            type="button"
            onClick={() => onOpenEnquiry('General')}
            className="min-h-[40px] rounded-full bg-[#F7F2EA] px-4 py-2 font-body text-[13px] font-medium tracking-[0.01em] text-[#11100E] shadow-[0_6px_18px_rgba(0,0,0,0.35)] transition-transform duration-200 hover:scale-[1.03] hover:bg-white active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer sm:min-h-[42px] sm:px-5 sm:text-[13.5px] focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black"
          >
            Start a project
          </button>

          <button
            ref={menuTriggerRef}
            type="button"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-primary-nav"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/[0.08] text-white transition-transform duration-150 active:scale-95 md:hidden cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black"
          >
            {mobileMenuOpen ? <X className="h-4.5 w-4.5" aria-hidden="true" /> : <Menu className="h-4.5 w-4.5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Accessible floating Apple-glass mobile menu */}
      {mobileMenuOpen && (
        <nav
          id="mobile-primary-nav"
          aria-label="Mobile Primary"
          className="apple-liquid-glass mx-4 mt-2 mb-3 rounded-[24px] px-4 py-2.5 md:hidden"
        >
          <div className="flex flex-col divide-y divide-white/10">
            {NAV_ITEMS.map((item, idx) => (
              <button
                key={item.label}
                ref={idx === 0 ? firstMobileLinkRef : undefined}
                type="button"
                onClick={() => handleNavAction(item.topic)}
                className="flex min-h-[48px] w-full items-center justify-between rounded-xl px-3 py-3 text-left font-body text-[16px] font-medium text-white/95 transition-colors hover:bg-white/[0.06] hover:text-white cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <span>{item.label}</span>
              </button>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
