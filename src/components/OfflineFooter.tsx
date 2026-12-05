import { useEffect, useRef, useState, type PointerEvent } from 'react';
import { ArrowUp, ArrowUpRight, Check, Copy } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import type { EnquiryTopic } from './Navbar';
import { TesseloMark, TesseloWordmark } from './TesseloMark';

interface OfflineFooterProps {
  onOpenEnquiry: (topic?: EnquiryTopic, tierId?: string) => void;
  onOpenBioPage?: () => void;
  onOpenProjectsPage?: () => void;
  onNavigateSection?: (sectionId: string) => void;
}

type PolicyKind = 'privacy' | 'cookies' | null;

const EASE = [0.16, 1, 0.3, 1] as const;
const SPRING = { type: 'spring', stiffness: 300, damping: 28, mass: 0.9 } as const;

const STUDIO_COLUMN = [
  { label: 'Our Work', target: 'work' },
  { label: 'Studio Belief', target: 'studio' },
  { label: 'How We Work', target: 'presentation' },
  { label: 'Pricing', target: 'pricing' },
  { label: 'Projects', target: 'projects' },
] as const;

const PACKAGE_TIERS = [
  { id: 'starter', label: 'Starter · $249' },
  { id: 'business', label: 'Business · $599' },
  { id: 'signature', label: 'Signature · $1,199' },
  { id: 'bespoke', label: 'Bespoke · $2,000+' },
] as const;

const SOCIAL_CARDS = [
  {
    id: 'instagram',
    label: 'Instagram',
    handle: '@tesselo.studio',
    meta: 'Visual drops',
    href: 'https://www.instagram.com/tesselo.studio?cnvx=MWxxcGpqY2VlZHFudg==',
    ariaLabel: 'Instagram (opens in a new tab)',
  },
] as const;

function scrollToTarget(id: string) {
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

export function OfflineFooter({
  onOpenEnquiry,
  onOpenBioPage,
  onOpenProjectsPage,
  onNavigateSection,
}: OfflineFooterProps) {
  const shouldReduceMotion = !!useReducedMotion();
  const [activePolicy, setActivePolicy] = useState<PolicyKind>(null);
  const [emailCopied, setEmailCopied] = useState(false);

  const policyCloseRef = useRef<HTMLButtonElement | null>(null);
  const lastPolicyTriggerRef = useRef<HTMLElement | null>(null);
  const spotRafRef = useRef(0);
  const spotPendingRef = useRef<{ el: HTMLElement; x: number; y: number } | null>(null);

  useEffect(() => {
    if (!emailCopied) return;
    const t = window.setTimeout(() => setEmailCopied(false), 1800);
    return () => window.clearTimeout(t);
  }, [emailCopied]);

  useEffect(() => {
    return () => {
      if (spotRafRef.current) window.cancelAnimationFrame(spotRafRef.current);
    };
  }, []);

  useEffect(() => {
    if (!activePolicy) {
      if (lastPolicyTriggerRef.current) {
        lastPolicyTriggerRef.current.focus();
        lastPolicyTriggerRef.current = null;
      }
      return;
    }
    lastPolicyTriggerRef.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const focusTimer = window.setTimeout(() => policyCloseRef.current?.focus(), 20);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActivePolicy(null);
      } else if (e.key === 'Tab') {
        e.preventDefault();
        policyCloseRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activePolicy]);

  const handleGlassMove = (e: PointerEvent<HTMLElement>) => {
    if (shouldReduceMotion || e.pointerType === 'touch') return;
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    spotPendingRef.current = { el, x: e.clientX - rect.left, y: e.clientY - rect.top };
    if (!spotRafRef.current) {
      spotRafRef.current = window.requestAnimationFrame(() => {
        spotRafRef.current = 0;
        const p = spotPendingRef.current;
        if (!p) return;
        p.el.style.setProperty('--fx', `${p.x.toFixed(1)}px`);
        p.el.style.setProperty('--fy', `${p.y.toFixed(1)}px`);
      });
    }
  };

  const handleCopyEmail = () => {
    const email = 'tesselo.studio@gmail.com';
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(email).catch(() => {});
    }
    setEmailCopied(true);
  };

  const handleSectionLink = (target: string) => {
    if (target === 'projects' && onOpenProjectsPage) {
      onOpenProjectsPage();
      return;
    }
    if (onNavigateSection) {
      onNavigateSection(target);
    } else {
      scrollToTarget(target);
    }
  };

  return (
    <footer
      aria-label="Tesselo Footer"
      className="ll-section-seam relative w-full overflow-hidden bg-black font-body text-white"
    >
      {/* Subtle Ambient Sapphire Halo Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[420px] bg-[radial-gradient(ellipse_55%_45%_at_50%_18%,rgba(116,177,226,0.11)_0%,rgba(6,11,22,0.45)_55%,transparent_100%)]"
      />

      {/* Top Heroic Closing Stage */}
      <div className="ll-container relative z-10 pt-20 pb-12 sm:pt-28 sm:pb-16 lg:pt-30 lg:pb-18">
        <div className="relative flex flex-col items-center px-2 py-4 text-center">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.75, ease: EASE }}
            className="mb-7 flex flex-col items-center gap-3 sm:mb-9"
          >
            <motion.div
              whileHover={shouldReduceMotion ? undefined : { scale: 1.08, rotate: -2 }}
              transition={SPRING}
              className="cursor-default"
            >
              <TesseloMark className="h-7 w-auto opacity-95 drop-shadow-[0_6px_18px_rgba(116,177,226,0.34)] sm:h-8" />
            </motion.div>
            <motion.span
              aria-hidden="true"
              initial={shouldReduceMotion ? false : { scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.85, delay: 0.14, ease: EASE }}
              className="h-5 w-px origin-top bg-gradient-to-b from-[#74B1E2]/75 to-transparent"
            />
          </motion.div>

          <h2
            aria-label="Make Your Presence Remarkable Worldwide"
            className="group/title relative inline-block select-none pt-[0.06em] font-script text-[clamp(3.6rem,12.4vw,9rem)] font-normal leading-[0.96]"
          >
            <motion.span
              initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.85, delay: 0.14, ease: EASE }}
              className="pointer-events-none absolute left-[40%] top-[0.02em] z-20 flex -translate-x-1/2 flex-col items-center whitespace-nowrap text-center font-heading uppercase transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/title:-translate-y-0.5"
            >
              <span className="text-[0.18em] font-normal leading-[0.9] tracking-[-0.02em] [word-spacing:0.06em] text-[#FBF9F5]/88">
                Make Your
              </span>
              <span className="mt-[0.02em] text-[0.25em] font-normal leading-[0.86] tracking-[-0.03em] text-[#FBF9F5]">
                Presence
              </span>
            </motion.span>

            <motion.span
              initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.94, y: 12 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.95, delay: 0.22, ease: EASE }}
              className="relative z-10 inline-block whitespace-nowrap"
            >
              <span className="ll-script-shimmer pointer-events-none relative -mx-10 -my-10 inline-block px-10 py-10 tracking-[0.01em] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/title:scale-[1.015] sm:-mx-14 sm:-my-12 sm:px-14 sm:py-12">
                Remarkable
              </span>
            </motion.span>

            <motion.span
              initial={shouldReduceMotion ? false : { opacity: 0, x: 16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.85, delay: 0.34, ease: EASE }}
              className="relative z-20 -mt-[0.26em] flex justify-end pr-[0.04em] font-heading text-[0.33em] font-normal uppercase leading-[0.86] tracking-[-0.03em] text-[#FBF9F5]/95 whitespace-nowrap transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/title:translate-x-0.5"
            >
              Worldwide
            </motion.span>
          </h2>

          {/* Balanced Action Pair */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, delay: 0.38, ease: EASE }}
            className="mt-9 flex w-full max-w-md flex-col items-stretch justify-center gap-3 sm:mt-11 sm:w-auto sm:max-w-none sm:flex-row sm:items-center sm:gap-4"
          >
            <motion.button
              type="button"
              whileHover={shouldReduceMotion ? undefined : { scale: 1.03, y: -1 }}
              whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
              transition={{ type: 'spring', stiffness: 420, damping: 28 }}
              onClick={() => onOpenEnquiry('General')}
              className="group relative inline-flex min-h-[48px] items-center justify-center gap-2.5 overflow-hidden rounded-full bg-[#F0F6FF] px-7 py-3 font-body text-[14px] font-medium text-[#071122] shadow-[0_10px_24px_rgba(0,0,0,0.85),inset_0_0_14px_rgba(116,177,226,0.3)] transition-colors hover:bg-white whitespace-nowrap cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black"
            >
              {!shouldReduceMotion && (
                <motion.span
                  aria-hidden="true"
                  animate={{ x: ['-150%', '260%'] }}
                  transition={{ duration: 2.8, repeat: Infinity, repeatDelay: 2.6, ease: EASE }}
                  className="pointer-events-none absolute inset-y-0 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-[#74B1E2]/22 to-transparent"
                />
              )}
              <span className="relative z-10">Start a project</span>
              <ArrowUpRight
                className="relative z-10 h-4 w-4 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </motion.button>

            <motion.button
              type="button"
              whileHover={shouldReduceMotion ? undefined : { scale: 1.03, y: -1 }}
              whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
              transition={{ type: 'spring', stiffness: 420, damping: 28 }}
              onClick={handleCopyEmail}
              aria-label="Copy tesselo.studio@gmail.com email address"
              className="apple-liquid-pill inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full px-6 py-3 font-space-mono text-[11.5px] tracking-[0.08em] text-white/90 transition-colors hover:text-white cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              {emailCopied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#74B1E2]" aria-hidden="true" />
                  <span className="text-[#74B1E2]">Copied tesselo.studio@gmail.com</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5 text-[#74B1E2]" aria-hidden="true" />
                  <span>tesselo.studio@gmail.com</span>
                </>
              )}
            </motion.button>
            <span className="sr-only" aria-live="polite">
              {emailCopied ? 'Email tesselo.studio@gmail.com copied to clipboard' : ''}
            </span>
          </motion.div>
        </div>
      </div>

      {/* Crafted Interactive Glass Architectural Footer */}
      <div className="ll-container relative z-10 pb-10 sm:pb-12">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.72, ease: EASE }}
          onPointerMove={handleGlassMove}
          className="apple-liquid-glass group/footer relative rounded-[28px] p-5 sm:rounded-[34px] sm:p-8 lg:p-10"
        >
          {!shouldReduceMotion && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover/footer:opacity-100"
              style={{
                background:
                  'radial-gradient(520px circle at var(--fx, 50%) var(--fy, 35%), rgba(116,177,226,0.11), transparent 68%)',
              }}
            />
          )}

          <div className="relative z-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Left Showcase: Studio Identity & Dedicated Bio Portal (no details leaked inline) */}
            <div className="flex flex-col justify-between gap-6 lg:col-span-5 lg:border-r lg:border-white/[0.08] lg:pr-8">
              <div className="space-y-4">
                <div className="flex items-center gap-2.5">
                  <TesseloMark className="h-[22px] w-auto drop-shadow-[0_4px_12px_rgba(116,177,226,0.34)]" />
                  <TesseloWordmark className="h-[14px] w-auto" />
                  <span className="sr-only">Tesselo</span>
                </div>

                <p className="max-w-sm font-body text-[14px] leading-relaxed text-white/70">
                  Independent web design and engineering studio in Ahmedabad, crafting websites
                  for clients worldwide.
                </p>
              </div>

              {/* Clean Interactive Portal Card to the Separate Bio Page */}
              {onOpenBioPage && (
                <motion.button
                  type="button"
                  whileHover={shouldReduceMotion ? undefined : { y: -2 }}
                  whileTap={shouldReduceMotion ? undefined : { scale: 0.99 }}
                  transition={SPRING}
                  onClick={onOpenBioPage}
                  className="ll-glass-chamber group/bio relative flex w-full items-center justify-between gap-4 rounded-[22px] border border-white/[0.1] p-5 text-left transition-colors duration-300 hover:border-[#74B1E2]/60 hover:bg-[#74B1E2]/[0.07] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <div>
                    <span className="block font-space-mono text-[10px] tracking-[0.18em] uppercase text-[#74B1E2]">
                      Studio Bio
                    </span>
                    <span className="mt-1.5 block font-heading text-[1.65rem] font-normal leading-tight text-[#FBF9F5] transition-colors group-hover/bio:text-white">
                      Curious about the people behind it?
                    </span>
                    <span className="mt-1 block font-body text-[13.5px] text-white/75 transition-colors group-hover/bio:text-white/90">
                      Visit our dedicated Bio page to explore our story.
                    </span>
                  </div>

                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#74B1E2]/45 bg-[#F0F6FF] text-[#071122] shadow-[0_6px_16px_rgba(0,0,0,0.65)] transition-transform duration-300 group-hover/bio:scale-105">
                    <ArrowUpRight
                      className="h-4 w-4 transition-transform duration-300 group-hover/bio:translate-x-0.5 group-hover/bio:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </motion.button>
              )}
            </div>

            {/* Right Showcase: Interactive Socials + Directory Columns */}
            <div className="flex flex-col justify-between gap-7 lg:col-span-7">
              {/* Interactive Socials Row */}
              <div>
                <div className="mb-3 flex items-center justify-between">
                  <h3 className="font-space-mono text-[10.5px] font-normal tracking-[0.18em] uppercase text-[#74B1E2]/90">
                    Socials
                  </h3>
                  <span className="font-space-mono text-[11px] tracking-[0.12em] uppercase text-white/68">
                    Say hello anytime
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-2.5">
                  {SOCIAL_CARDS.map((social) => (
                    <motion.a
                      key={social.id}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.ariaLabel}
                      whileHover={shouldReduceMotion ? undefined : { y: -2 }}
                      whileTap={shouldReduceMotion ? undefined : { scale: 0.985 }}
                      transition={SPRING}
                      className="ll-glass-chamber group relative flex min-h-[56px] items-center justify-between gap-3 rounded-2xl border border-white/[0.1] px-4 py-3 transition-colors duration-200 hover:border-[#94CAF2]/60 hover:bg-[#74B1E2]/[0.07] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#94CAF2] focus-visible:ring-offset-2 focus-visible:ring-offset-black"
                    >
                      <div className="min-w-0">
                        <span className="block font-space-mono text-[11px] tracking-[0.14em] uppercase text-[#94CAF2]">
                          {social.label}
                        </span>
                        <span className="mt-0.5 block truncate font-body text-[14px] font-medium text-white group-hover:text-[#F0F6FF]">
                          {social.handle}
                        </span>
                        <span className="block truncate font-body text-[12.5px] text-white/72">
                          {social.meta}
                        </span>
                      </div>
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/12 bg-white/[0.04] text-white/70 transition-all duration-200 group-hover:border-[#74B1E2]/55 group-hover:bg-[#F0F6FF] group-hover:text-[#071122]">
                        <ArrowUpRight
                          className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          aria-hidden="true"
                        />
                      </span>
                    </motion.a>
                  ))}
                </div>
              </div>

              {/* Navigation & Options Directory */}
              <div className="grid grid-cols-2 gap-x-6 gap-y-6 border-t border-white/[0.08] pt-6 sm:grid-cols-3">
                {/* Explore */}
                <div>
                  <h3 className="mb-2.5 font-space-mono text-[10.5px] font-normal tracking-[0.18em] uppercase text-[#74B1E2]/85">
                    Explore
                  </h3>
                  <ul>
                    {STUDIO_COLUMN.map((item) => (
                      <li key={item.target}>
                        <a
                          href={`#${item.target}`}
                          onClick={(e) => {
                            e.preventDefault();
                            handleSectionLink(item.target);
                          }}
                          className="group inline-flex min-h-[44px] items-center rounded-sm font-space-mono text-[11.5px] tracking-[0.12em] uppercase text-white/82 transition-all duration-200 hover:translate-x-0.5 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#94CAF2] focus-visible:ring-offset-2 focus-visible:ring-offset-black"
                        >
                          <span className="relative py-0.5">
                            {item.label}
                            <span
                              aria-hidden="true"
                              className="absolute inset-x-0 bottom-0 h-px origin-right scale-x-0 bg-[#94CAF2]/90 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:origin-left group-hover:scale-x-100"
                            />
                          </span>
                        </a>
                      </li>
                    ))}
                    {onOpenBioPage && (
                      <li>
                        <button
                          type="button"
                          onClick={onOpenBioPage}
                          className="group inline-flex min-h-[44px] items-center gap-1 rounded-sm font-space-mono text-[11.5px] tracking-[0.12em] uppercase text-[#94CAF2] transition-all duration-200 hover:translate-x-0.5 hover:text-[#F0F6FF] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#94CAF2] focus-visible:ring-offset-2 focus-visible:ring-offset-black"
                        >
                          <span className="relative py-0.5">
                            Bio Page
                            <span
                              aria-hidden="true"
                              className="absolute inset-x-0 bottom-0 h-px origin-right scale-x-0 bg-[#94CAF2]/90 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:origin-left group-hover:scale-x-100"
                            />
                          </span>
                        </button>
                      </li>
                    )}
                  </ul>
                </div>

                {/* Options */}
                <div>
                  <h3 className="mb-2.5 font-space-mono text-[11px] font-normal tracking-[0.18em] uppercase text-[#94CAF2]">
                    Packages
                  </h3>
                  <ul>
                    {PACKAGE_TIERS.map((tier) => (
                      <li key={tier.id}>
                        <button
                          type="button"
                          onClick={() => onOpenEnquiry('Pricing', tier.id)}
                          className="group inline-flex min-h-[44px] items-center rounded-sm text-left font-space-mono text-[11.5px] tracking-[0.1em] uppercase text-white/82 transition-all duration-200 hover:translate-x-0.5 hover:text-white tabular-nums cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#94CAF2] focus-visible:ring-offset-2 focus-visible:ring-offset-black"
                        >
                          <span className="relative py-0.5">
                            {tier.label}
                            <span
                              aria-hidden="true"
                              className="absolute inset-x-0 bottom-0 h-px origin-right scale-x-0 bg-[#94CAF2]/90 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:origin-left group-hover:scale-x-100"
                            />
                          </span>
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Direct & Legal */}
                <div className="col-span-2 sm:col-span-1">
                  <h3 className="mb-2.5 font-space-mono text-[11px] font-normal tracking-[0.18em] uppercase text-[#94CAF2]">
                    Direct &amp; Legal
                  </h3>
                  <ul>
                    <li>
                      <a
                        href="mailto:tesselo.studio@gmail.com"
                        className="group inline-flex min-h-[44px] items-center rounded-sm font-space-mono text-[11.5px] tracking-[0.12em] uppercase text-white/82 transition-all duration-200 hover:translate-x-0.5 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#94CAF2] focus-visible:ring-offset-2 focus-visible:ring-offset-black"
                      >
                        <span className="relative py-0.5">
                          Email us
                          <span
                            aria-hidden="true"
                            className="absolute inset-x-0 bottom-0 h-px origin-right scale-x-0 bg-[#94CAF2]/90 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:origin-left group-hover:scale-x-100"
                          />
                        </span>
                      </a>
                    </li>
                    <li>
                      <button
                        type="button"
                        onClick={() => setActivePolicy('privacy')}
                        className="group inline-flex min-h-[44px] items-center rounded-sm font-space-mono text-[11.5px] tracking-[0.12em] uppercase text-white/82 transition-all duration-200 hover:translate-x-0.5 hover:text-white cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#94CAF2] focus-visible:ring-offset-2 focus-visible:ring-offset-black"
                      >
                        <span className="relative py-0.5">
                          Privacy
                          <span
                            aria-hidden="true"
                            className="absolute inset-x-0 bottom-0 h-px origin-right scale-x-0 bg-[#94CAF2]/90 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:origin-left group-hover:scale-x-100"
                          />
                        </span>
                      </button>
                    </li>
                    <li>
                      <button
                        type="button"
                        onClick={() => setActivePolicy('cookies')}
                        className="group inline-flex min-h-[44px] items-center rounded-sm font-space-mono text-[11.5px] tracking-[0.12em] uppercase text-white/82 transition-all duration-200 hover:translate-x-0.5 hover:text-white cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#94CAF2] focus-visible:ring-offset-2 focus-visible:ring-offset-black"
                      >
                        <span className="relative py-0.5">
                          Cookies
                          <span
                            aria-hidden="true"
                            className="absolute inset-x-0 bottom-0 h-px origin-right scale-x-0 bg-[#94CAF2]/90 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:origin-left group-hover:scale-x-100"
                          />
                        </span>
                      </button>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Copyright & Back-to-Top Row */}
          <div className="relative z-10 mt-8 flex flex-col items-start justify-between gap-4 border-t border-white/[0.1] pt-5 sm:flex-row sm:items-center">
            <p className="text-[13.5px] text-white/74">
              © 2026 Tesselo. Designed and built with care in Ahmedabad.
            </p>

            <motion.button
              type="button"
              whileHover={shouldReduceMotion ? undefined : { scale: 1.03, y: -1 }}
              whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
              onClick={() =>
                window.scrollTo({ top: 0, behavior: shouldReduceMotion ? 'auto' : 'smooth' })
              }
              aria-label="Back to top"
              className="apple-liquid-pill group inline-flex min-h-[44px] items-center gap-2 rounded-full px-4 py-2 text-[13px] font-medium text-white/90 transition-colors hover:text-white cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#94CAF2] focus-visible:ring-offset-2 focus-visible:ring-offset-black"
            >
              <span>Back to top</span>
              <ArrowUp
                className="h-3.5 w-3.5 text-[#94CAF2] transition-transform duration-200 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </motion.button>
          </div>
        </motion.div>
      </div>

      {/* Accessible Legal Info Modal */}
      <AnimatePresence>
        {activePolicy && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="policy-dialog-title"
            initial={shouldReduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-end justify-center bg-black/80 p-4 backdrop-blur-sm sm:items-center"
            onClick={() => setActivePolicy(null)}
          >
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 18, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.97 }}
              transition={{ duration: 0.28, ease: EASE }}
              className="apple-liquid-glass w-full max-w-md rounded-[28px] p-6 text-white shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="mb-3 flex items-center justify-between gap-4">
                <h3 id="policy-dialog-title" className="font-heading text-2xl font-normal text-white">
                  {activePolicy === 'privacy' ? 'Privacy Policy' : 'Cookie Policy'}
                </h3>
                <button
                  ref={policyCloseRef}
                  type="button"
                  onClick={() => setActivePolicy(null)}
                  className="apple-liquid-pill min-h-[44px] rounded-full px-4 py-2 text-xs font-medium text-white transition hover:scale-[1.02] active:scale-[0.98] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  Close
                </button>
              </div>
              <p className="text-sm leading-relaxed text-white/85">
                {activePolicy === 'privacy'
                  ? 'We only collect the details you choose to share with us by email or through our project form. We never sell your information or track you across other websites.'
                  : 'This site only saves basic browser settings to keep animations smooth and respect your accessibility preferences. We do not use advertising cookies.'}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </footer>
  );
}

export default OfflineFooter;
