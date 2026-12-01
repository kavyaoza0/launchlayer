import { useEffect, useRef, useState } from 'react';
import { ArrowUp, ArrowUpRight, Check, Copy } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import type { EnquiryTopic } from './Navbar';
import { TesseloMark, TesseloWordmark } from './TesseloMark';

interface OfflineFooterProps {
  onOpenEnquiry: (topic?: EnquiryTopic, tierId?: string) => void;
}

type PolicyKind = 'privacy' | 'cookies' | null;

const EASE = [0.16, 1, 0.3, 1] as const;

const STUDIO_COLUMN = [
  { label: 'Our Work', target: 'work' },
  { label: 'Studio Belief', target: 'studio' },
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
      {/* Top Heroic Closing Stage inside Unified Container */}
      <div className="ll-container pt-20 pb-16 sm:pt-28 sm:pb-22 lg:pt-32 lg:pb-24">
        <div className="relative flex flex-col items-center px-2 py-4 text-center">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.75, ease: EASE }}
            className="mb-7 flex flex-col items-center gap-3 sm:mb-9"
          >
            <TesseloMark className="h-7 w-auto opacity-95 drop-shadow-[0_6px_18px_rgba(116,177,226,0.34)] sm:h-8" />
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
            className="relative inline-block select-none pt-[0.06em] font-script text-[clamp(3.6rem,12.4vw,9rem)] font-normal leading-[0.96]"
          >
            {/* Nested in the open pocket between "R" and "k" above lowercase "emar" */}
            <motion.span
              initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.85, delay: 0.14, ease: EASE }}
              className="pointer-events-none absolute left-[40%] top-[0.02em] z-20 flex -translate-x-1/2 flex-col items-center whitespace-nowrap text-center font-heading uppercase"
            >
              <span className="text-[0.18em] font-normal leading-[0.9] tracking-[-0.02em] [word-spacing:0.06em] text-[#FBF9F5]/88">
                Make Your
              </span>
              <span className="mt-[0.02em] text-[0.25em] font-normal leading-[0.86] tracking-[-0.03em] text-[#FBF9F5]">
                Presence
              </span>
            </motion.span>

            {/* Hero Script Anchor */}
            <motion.span
              initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.94, y: 12 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.95, delay: 0.22, ease: EASE }}
              className="relative z-10 inline-block whitespace-nowrap"
            >
              <span className="ll-script-shimmer pointer-events-none relative -mx-10 -my-10 inline-block px-10 py-10 tracking-[0.01em] sm:-mx-14 sm:-my-12 sm:px-14 sm:py-12">
                Remarkable
              </span>
            </motion.span>

            {/* Counter-balanced bottom anchor tucked cleanly under "kable" */}
            <motion.span
              initial={shouldReduceMotion ? false : { opacity: 0, x: 16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.85, delay: 0.34, ease: EASE }}
              className="relative z-20 -mt-[0.26em] flex justify-end pr-[0.04em] font-heading text-[0.33em] font-normal uppercase leading-[0.86] tracking-[-0.03em] text-[#FBF9F5]/95 whitespace-nowrap"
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

            <button
              type="button"
              onClick={handleCopyEmail}
              aria-label="Copy hello@tesselo.in email address"
              className="apple-liquid-pill inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full px-6 py-3 font-space-mono text-[11.5px] tracking-[0.08em] text-white/90 transition-colors hover:text-white cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              {emailCopied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#74B1E2]" aria-hidden="true" />
                  <span className="text-[#74B1E2]">Copied hello@tesselo.in</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5 text-[#74B1E2]" aria-hidden="true" />
                  <span>hello@tesselo.in</span>
                </>
              )}
            </button>
            <span className="sr-only" aria-live="polite">
              {emailCopied ? 'Email hello@tesselo.in copied to clipboard' : ''}
            </span>
          </motion.div>
        </div>
      </div>

      {/* Bottom 12-Column Architectural Directory */}
      <div className="ll-container relative z-10 pb-10 sm:pb-12">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 border-t border-white/[0.1] pt-12 sm:grid-cols-4 lg:grid-cols-12 lg:gap-x-8 lg:pt-14">
          {/* Studio Anchor Block */}
          <div className="col-span-2 space-y-3 sm:col-span-4 lg:col-span-4 lg:pr-8">
            <div className="flex items-center gap-2.5">
              <TesseloMark className="h-[22px] w-auto drop-shadow-[0_4px_12px_rgba(116,177,226,0.34)]" />
              <TesseloWordmark className="h-[14px] w-auto" />
              <span className="sr-only">Tesselo</span>
            </div>
            <p className="max-w-xs font-body text-[13.5px] leading-relaxed text-white/68">
              Independent web design and engineering studio in Ahmedabad, crafting clear digital
              experiences for clients worldwide.
            </p>
          </div>

          {/* Studio */}
          <div className="lg:col-span-2">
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
                    className="group inline-flex min-h-[42px] items-center font-space-mono text-[11px] tracking-[0.12em] uppercase text-white/80 transition-colors hover:text-white rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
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
              {PROCESS_COLUMN.map((item) => (
                <li key={item.target}>
                  <a
                    href={`#${item.target}`}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToTarget(item.target);
                    }}
                    className="group inline-flex min-h-[42px] items-center font-space-mono text-[11px] tracking-[0.12em] uppercase text-white/80 transition-colors hover:text-white rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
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

          {/* Options */}
          <div className="lg:col-span-2">
            <h3 className="mb-3 font-space-mono text-[10.5px] font-normal tracking-[0.18em] uppercase text-[#74B1E2]/85">
              Options
            </h3>
            <ul>
              {PACKAGE_TIERS.map((tier) => (
                <li key={tier.id}>
                  <button
                    type="button"
                    onClick={() => onOpenEnquiry('Pricing', tier.id)}
                    className="group inline-flex min-h-[42px] items-center text-left font-space-mono text-[11px] tracking-[0.1em] uppercase text-white/80 transition-colors hover:text-white tabular-nums cursor-pointer rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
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

          {/* Legal & Contact */}
          <div className="lg:col-span-2">
            <h3 className="mb-3 font-space-mono text-[10.5px] font-normal tracking-[0.18em] uppercase text-[#74B1E2]/85">
              Direct
            </h3>
            <ul>
              <li>
                <a
                  href="mailto:hello@tesselo.in"
                  className="group inline-flex min-h-[42px] items-center font-space-mono text-[11px] tracking-[0.12em] uppercase text-white/80 transition-colors hover:text-white rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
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
                  className="group inline-flex min-h-[42px] items-center font-space-mono text-[11px] tracking-[0.12em] uppercase text-white/80 transition-colors hover:text-white cursor-pointer rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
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
                  className="group inline-flex min-h-[42px] items-center font-space-mono text-[11px] tracking-[0.12em] uppercase text-white/80 transition-colors hover:text-white cursor-pointer rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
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

          {/* Social */}
          <div className="lg:col-span-2">
            <h3 className="mb-3 font-space-mono text-[10.5px] font-normal tracking-[0.18em] uppercase text-[#74B1E2]/85">
              Social
            </h3>
            <ul>
              {SOCIAL_LINKS.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.ariaLabel}
                    className="group inline-flex min-h-[42px] items-center gap-1.5 font-space-mono text-[11px] tracking-[0.12em] uppercase text-white/80 transition-colors hover:text-white rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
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

        {/* Bottom Copyright & Back-to-Top Row */}
        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-white/[0.1] pt-6 sm:flex-row sm:items-center">
          <p className="text-[13px] text-white/55">
            © 2026 Tesselo. Designed and built with care in Ahmedabad.
          </p>

          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Back to top"
            className="apple-liquid-pill group inline-flex min-h-[40px] items-center gap-2 rounded-full px-4 py-1.5 text-[12.5px] font-medium text-white/85 transition-colors hover:text-white cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <span>Back to top</span>
            <ArrowUp
              className="h-3.5 w-3.5 text-[#74B1E2] transition-transform duration-200 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </button>
        </div>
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
