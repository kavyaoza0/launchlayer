import { useEffect, useRef, useState } from 'react';
import { ArrowUp, ArrowUpRight, Check } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import type { EnquiryTopic } from './Navbar';
import { TesseloMark } from './TesseloMark';

interface OfflineFooterProps {
  onOpenEnquiry: (topic?: EnquiryTopic, tierId?: string) => void;
}

type PolicyKind = 'privacy' | 'cookies' | null;

const EASE = [0.16, 1, 0.3, 1] as const;

const STUDIO_COLUMN = [
  { label: 'Our Work', target: 'work' },
  { label: 'About Us', target: 'studio' },
] as const;

const PROCESS_COLUMN = [
  { label: 'How We Work', target: 'presentation' },
  { label: 'Pricing', target: 'pricing' },
] as const;

const PACKAGE_TIERS = [
  { id: 'starter', label: 'Starter · $249' },
  { id: 'business', label: 'Business · $599' },
  { id: 'signature', label: 'Signature · $1,199' },
  { id: 'bespoke', label: 'Bespoke · $2,000+' },
] as const;

const SOCIAL_LINKS = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com', ariaLabel: 'LinkedIn (opens in a new tab)' },
  { label: 'Instagram', href: 'https://www.instagram.com', ariaLabel: 'Instagram (opens in a new tab)' },
  { label: 'X', href: 'https://x.com', ariaLabel: 'X (opens in a new tab)' },
] as const;

function scrollToTarget(id: string) {
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

export function OfflineFooter({ onOpenEnquiry }: OfflineFooterProps) {
  const shouldReduceMotion = !!useReducedMotion();
  const [activePolicy, setActivePolicy] = useState<PolicyKind>(null);
  const [emailCopied, setEmailCopied] = useState(false);

  const policyCloseRef = useRef<HTMLButtonElement | null>(null);
  const lastPolicyTriggerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!emailCopied) return;
    const t = window.setTimeout(() => setEmailCopied(false), 1800);
    return () => window.clearTimeout(t);
  }, [emailCopied]);

  useEffect(() => {
    if (!activePolicy) {
      if (lastPolicyTriggerRef.current) {
        lastPolicyTriggerRef.current.focus();
        lastPolicyTriggerRef.current = null;
      }
      return;
    }
    lastPolicyTriggerRef.current = document.activeElement as HTMLElement | null;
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
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activePolicy]);

  const handleCopyEmail = () => {
    const email = 'hello@tesselo.in';
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(email).catch(() => {});
    }
    setEmailCopied(true);
  };

  return (
    <footer
      aria-label="Tesselo Footer"
      className="ll-section-seam relative w-full overflow-hidden bg-black font-body text-white"
    >
      {/* Top Heroic Editorial Typography Stage */}
      <div className="relative flex w-full flex-col items-center justify-center px-5 pt-24 pb-20 sm:px-8 sm:pt-32 sm:pb-24 lg:pt-36 lg:pb-28">
        <div
          aria-hidden="true"
          className="ll-ambient-bloom pointer-events-none absolute left-1/2 top-1/2 h-[340px] w-[min(92vw,780px)] -translate-x-1/2 -translate-y-1/2 blur-3xl"
        />

        <div className="relative z-10 flex w-full max-w-[920px] flex-col items-center text-center">
          {/* Folded-Ribbon Studio Crest */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.75, ease: EASE }}
            className="mb-8 flex flex-col items-center gap-3"
          >
            <TesseloMark className="h-7 w-auto opacity-90 sm:h-8" />
            <motion.span
              aria-hidden="true"
              initial={shouldReduceMotion ? false : { scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.85, delay: 0.14, ease: EASE }}
              className="h-5 w-px origin-top bg-gradient-to-b from-[#74B1E2]/75 to-transparent"
            />
          </motion.div>

          {/* Mixed Condensed High-Contrast Serif + Prismatic Calligraphic Lockup */}
          <h2 className="flex flex-col items-center select-none">
            <motion.span
              initial={shouldReduceMotion ? false : { opacity: 0, x: 26 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.8, delay: 0.08, ease: EASE }}
              className="font-heading text-[clamp(1.75rem,3.4vw,2.75rem)] font-normal uppercase leading-[0.88] tracking-[-0.025em] text-[#F5F8FF]/95 translate-x-[9%] sm:translate-x-[11%]"
            >
              Make Your
            </motion.span>
            <motion.span
              initial={shouldReduceMotion ? false : { opacity: 0, x: -26 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.85, delay: 0.16, ease: EASE }}
              className="-mt-0.5 font-heading text-[clamp(2.3rem,5vw,4.1rem)] font-normal uppercase leading-[0.84] tracking-[-0.03em] text-[#F5F8FF] -translate-x-[9%] sm:-translate-x-[11%]"
            >
              Presence
            </motion.span>

            {/* Flowing Calligraphic Focal Word with Holographic Liquid-Chrome Effect */}
            <motion.span
              initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.94, y: 12 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.95, delay: 0.24, ease: EASE }}
              className="relative -mt-3 -mb-2 px-6 py-2 sm:-mt-6 sm:-mb-3 sm:px-10 lg:-mt-7"
            >
              <span className="ll-script-shimmer relative inline-block px-4 py-1 font-script text-[clamp(4.1rem,11.5vw,9.2rem)] font-normal leading-[0.86] tracking-[0.01em]">
                Remarkable
              </span>
            </motion.span>

            <motion.span
              initial={shouldReduceMotion ? false : { opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.85, delay: 0.34, ease: EASE }}
              className="font-heading text-[clamp(2rem,4.3vw,3.55rem)] font-normal uppercase leading-[0.84] tracking-[-0.03em] text-[#F5F8FF]/95 translate-x-[8%] sm:translate-x-[11%]"
            >
              Worldwide
            </motion.span>
          </h2>

          {/* Single Centered Obsidian Glass Pill CTA */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, delay: 0.38, ease: EASE }}
            className="mt-9 flex flex-col items-center gap-4 sm:mt-11"
          >
            <motion.button
              type="button"
              whileHover={shouldReduceMotion ? undefined : { scale: 1.03, y: -1 }}
              whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
              transition={{ type: 'spring', stiffness: 420, damping: 28 }}
              onClick={() => onOpenEnquiry('General')}
              className="apple-liquid-pill group relative inline-flex min-h-[46px] items-center gap-3 overflow-hidden rounded-full px-7 py-3 font-space-mono text-[12px] tracking-[0.16em] uppercase text-white whitespace-nowrap cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black"
            >
              {!shouldReduceMotion && (
                <motion.span
                  aria-hidden="true"
                  animate={{ x: ['-150%', '260%'] }}
                  transition={{ duration: 2.8, repeat: Infinity, repeatDelay: 2.6, ease: EASE }}
                  className="pointer-events-none absolute inset-y-0 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-[#74B1E2]/22 to-transparent"
                />
              )}
              <span className="relative z-10">Let&apos;s Talk</span>
              <ArrowUpRight
                className="relative z-10 h-3.5 w-3.5 text-[#74B1E2] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white"
                aria-hidden="true"
              />
            </motion.button>

            {/* Whisper-quiet unboxed studio line & inline copy email action */}
            <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 font-space-mono text-[11px] tracking-[0.08em] text-white/60">
              <span>Ahmedabad, India · Working with clients worldwide</span>
              <span aria-hidden="true" className="text-white/25">
                ·
              </span>
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy hello@tesselo.in email address"
                className="inline-flex min-h-[44px] items-center gap-1.5 text-white/75 underline decoration-[#74B1E2]/45 underline-offset-4 transition-colors hover:text-[#74B1E2] hover:decoration-[#74B1E2] cursor-pointer rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                {emailCopied ? (
                  <>
                    <Check className="h-3 w-3 text-[#74B1E2]" aria-hidden="true" />
                    <span className="text-[#74B1E2]">Copied hello@tesselo.in</span>
                  </>
                ) : (
                  <span>hello@tesselo.in</span>
                )}
              </button>
              <span className="sr-only" aria-live="polite">
                {emailCopied ? 'Email hello@tesselo.in copied to clipboard' : ''}
              </span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom 5-Column Architectural Directory */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 pt-4 pb-10 sm:px-8 sm:pb-12 lg:px-14">
        <div className="grid grid-cols-2 gap-x-6 gap-y-8 border-t border-white/[0.08] pt-12 sm:grid-cols-3 lg:grid-cols-5 lg:gap-x-10 lg:pt-14">
          {/* Column 1: Studio */}
          <div>
            <h3 className="mb-3 font-space-mono text-[10.5px] font-normal tracking-[0.18em] uppercase text-[#74B1E2]/85">
              Studio
            </h3>
            <ul>
              {STUDIO_COLUMN.map((item) => (
                <li key={item.target}>
                  <a
                    href={`#${item.target}`}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToTarget(item.target);
                    }}
                    className="group inline-flex min-h-[44px] items-center font-space-mono text-[11px] tracking-[0.12em] uppercase text-white/85 transition-colors hover:text-white rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  >
                    <span className="relative py-0.5">
                      {item.label}
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-0 bottom-0 h-px origin-right scale-x-0 bg-[#74B1E2]/90 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:origin-left group-hover:scale-x-100"
                      />
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 2: How we work */}
          <div>
            <h3 className="mb-3 font-space-mono text-[10.5px] font-normal tracking-[0.18em] uppercase text-[#74B1E2]/85">
              Guide
            </h3>
            <ul>
              {PROCESS_COLUMN.map((item) => (
                <li key={item.target}>
                  <a
                    href={`#${item.target}`}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToTarget(item.target);
                    }}
                    className="group inline-flex min-h-[44px] items-center font-space-mono text-[11px] tracking-[0.12em] uppercase text-white/85 transition-colors hover:text-white rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  >
                    <span className="relative py-0.5">
                      {item.label}
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-0 bottom-0 h-px origin-right scale-x-0 bg-[#74B1E2]/90 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:origin-left group-hover:scale-x-100"
                      />
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Packages */}
          <div>
            <h3 className="mb-3 font-space-mono text-[10.5px] font-normal tracking-[0.18em] uppercase text-[#74B1E2]/85">
              Options
            </h3>
            <ul>
              {PACKAGE_TIERS.map((tier) => (
                <li key={tier.id}>
                  <button
                    type="button"
                    onClick={() => onOpenEnquiry('Pricing', tier.id)}
                    className="group inline-flex min-h-[44px] items-center text-left font-space-mono text-[11px] tracking-[0.1em] uppercase text-white/85 transition-colors hover:text-white tabular-nums cursor-pointer rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  >
                    <span className="relative py-0.5">
                      {tier.label}
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-0 bottom-0 h-px origin-right scale-x-0 bg-[#74B1E2]/90 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:origin-left group-hover:scale-x-100"
                      />
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Direct & Legal */}
          <div>
            <h3 className="mb-3 font-space-mono text-[10.5px] font-normal tracking-[0.18em] uppercase text-[#74B1E2]/85">
              Contact
            </h3>
            <ul>
              <li>
                <a
                  href="mailto:hello@tesselo.in"
                  className="group inline-flex min-h-[44px] items-center font-space-mono text-[11px] tracking-[0.12em] uppercase text-white/85 transition-colors hover:text-white rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <span className="relative py-0.5">
                    Email us
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-px origin-right scale-x-0 bg-[#74B1E2]/90 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:origin-left group-hover:scale-x-100"
                    />
                  </span>
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setActivePolicy('privacy')}
                  className="group inline-flex min-h-[44px] items-center font-space-mono text-[11px] tracking-[0.12em] uppercase text-white/85 transition-colors hover:text-white cursor-pointer rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <span className="relative py-0.5">
                    Privacy
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-px origin-right scale-x-0 bg-[#74B1E2]/90 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:origin-left group-hover:scale-x-100"
                    />
                  </span>
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setActivePolicy('cookies')}
                  className="group inline-flex min-h-[44px] items-center font-space-mono text-[11px] tracking-[0.12em] uppercase text-white/85 transition-colors hover:text-white cursor-pointer rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <span className="relative py-0.5">
                    Cookies
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-px origin-right scale-x-0 bg-[#74B1E2]/90 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:origin-left group-hover:scale-x-100"
                    />
                  </span>
                </button>
              </li>
            </ul>
          </div>

          {/* Column 5: Social */}
          <div className="col-span-2 sm:col-span-1">
            <h3 className="mb-3 font-space-mono text-[10.5px] font-normal tracking-[0.18em] uppercase text-[#74B1E2]/85">
              Social
            </h3>
            <ul className="flex flex-wrap gap-x-6 sm:block">
              {SOCIAL_LINKS.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.ariaLabel}
                    className="group inline-flex min-h-[44px] items-center gap-1.5 font-space-mono text-[11px] tracking-[0.12em] uppercase text-white/85 transition-colors hover:text-white rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  >
                    <span className="relative py-0.5">
                      {social.label}
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-0 bottom-0 h-px origin-right scale-x-0 bg-[#74B1E2]/90 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:origin-left group-hover:scale-x-100"
                      />
                    </span>
                    <ArrowUpRight
                      className="h-3 w-3 text-white/45 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white"
                      aria-hidden="true"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Minimal Ground Bar */}
        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-white/[0.1] pt-6 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3 text-[13px] tracking-[0.01em] text-white/60">
            <TesseloMark className="h-3.5 w-auto opacity-85" />
            <p>© 2026 Tesselo. Designed and built with care.</p>
          </div>

          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Back to top"
            className="group inline-flex min-h-[44px] items-center gap-1.5 text-[13px] font-medium tracking-[0.01em] text-white/85 transition-colors hover:text-white cursor-pointer rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <span>Back to top</span>
            <ArrowUp
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </button>
        </div>
      </div>

      {/* Accessible Legal Info Modal with Smooth Motion Entrance */}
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
