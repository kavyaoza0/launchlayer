import { useEffect, useRef, useState, type FormEvent } from 'react';
import { ArrowUpRight, Check, X } from 'lucide-react';
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from 'motion/react';
import type { EnquiryTopic } from './Navbar';

interface ProjectEnquiryDrawerProps {
  isOpen: boolean;
  initialTopic: EnquiryTopic;
  initialTier?: string;
  onClose: () => void;
}

type Currency = 'USD' | 'INR';

const TIERS = [
  { id: 'starter', name: 'Starter — One-page site', usd: '$249', inr: '₹19,999' },
  { id: 'business', name: 'Business — Up to 5 pages', usd: '$599', inr: '₹44,999' },
  { id: 'signature', name: 'Signature — Up to 8 pages', usd: '$1,199', inr: '₹89,999' },
  { id: 'bespoke', name: 'Bespoke — Custom build', usd: '$2,000+', inr: '₹1,50,000+' },
] as const;

const TOPIC_NOTES: Record<EnquiryTopic, string> = {
  General: 'Tell us a little about what you are making and when you would like to go live.',
  Work: 'We are putting together full project stories right now. Share what you need below and we will gladly email over similar work.',
  Services:
    'We design and build one-page sites, business websites, online shops, and custom web tools.',
  Pricing:
    'These starting prices give you a clear baseline. We will share an exact quote after a quick chat about what you need.',
  Studio: 'We are based in Ahmedabad, India and work closely with founders and teams everywhere.',
  Contact: 'Tell us a little about what you are making and when you would like to go live.',
};

export function ProjectEnquiryDrawer({
  isOpen,
  initialTopic,
  initialTier,
  onClose,
}: ProjectEnquiryDrawerProps) {
  const shouldReduceMotion = useReducedMotion();
  const drawerPanelRef = useRef<HTMLElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const lastFocusedRef = useRef<HTMLElement | null>(null);

  const [currency, setCurrency] = useState<Currency>('USD');
  const [selectedTier, setSelectedTier] = useState<string>(initialTier || 'business');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [notes, setNotes] = useState('');
  const [errorField, setErrorField] = useState<'name' | 'email' | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (isOpen && initialTier) {
      setSelectedTier(initialTier);
    }
  }, [isOpen, initialTier]);

  useEffect(() => {
    if (isOpen) {
      lastFocusedRef.current = document.activeElement as HTMLElement | null;
      const focusTimer = window.setTimeout(() => {
        closeBtnRef.current?.focus();
      }, 40);
      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === 'Escape') {
          setSubmitted(false);
          setErrorMessage(null);
          setErrorField(null);
          onClose();
          return;
        }
        if (e.key === 'Tab' && drawerPanelRef.current) {
          const focusables = drawerPanelRef.current.querySelectorAll<HTMLElement>(
            'button:not([disabled]), [href], input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'
          );
          if (focusables.length === 0) return;
          const first = focusables[0];
          const last = focusables[focusables.length - 1];
          if (e.shiftKey && document.activeElement === first) {
            e.preventDefault();
            last.focus();
          } else if (!e.shiftKey && document.activeElement === last) {
            e.preventDefault();
            first.focus();
          }
        }
      };
      window.addEventListener('keydown', handleKeyDown);
      return () => {
        window.clearTimeout(focusTimer);
        window.removeEventListener('keydown', handleKeyDown);
      };
    } else if (lastFocusedRef.current) {
      lastFocusedRef.current.focus();
      lastFocusedRef.current = null;
    }
  }, [isOpen, onClose]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    if (!trimmedName) {
      setErrorField('name');
      setErrorMessage('Please enter your name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setErrorField('email');
      setErrorMessage('Please enter a valid email address.');
      return;
    }
    setErrorField(null);
    setErrorMessage(null);
    setSubmitted(true);
  };

  const resetAndClose = () => {
    setSubmitted(false);
    setErrorField(null);
    setErrorMessage(null);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <LayoutGroup id="project-enquiry-drawer">
          <div
            className="fixed inset-0 z-50 flex justify-end"
            role="dialog"
            aria-modal="true"
            aria-labelledby="enquiry-title"
          >
            {/* Backdrop */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              onClick={resetAndClose}
              className="fixed inset-0 bg-black/75 backdrop-blur-sm"
            />

            {/* Panel */}
            <motion.aside
              ref={drawerPanelRef}
              layout={!shouldReduceMotion}
              initial={shouldReduceMotion ? false : { opacity: 0, x: 40, scale: 0.94 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, x: 32, scale: 0.96 }}
              transition={
                shouldReduceMotion
                  ? { duration: 0 }
                  : {
                      type: 'spring',
                      stiffness: 360,
                      damping: 32,
                      mass: 0.9,
                      opacity: { duration: 0.22, ease: [0.16, 1, 0.3, 1] },
                      layout: { duration: 0.28, ease: [0.16, 1, 0.3, 1] },
                    }
              }
              style={{ transformOrigin: 'right center' }}
              className="relative z-10 flex h-full w-full max-w-lg flex-col justify-between overflow-y-auto border-l border-[#74B1E2]/35 bg-[#060B16]/90 p-5 font-body text-white backdrop-blur-2xl shadow-[-24px_0_80px_rgba(0,0,0,0.95),inset_1px_0_28px_rgba(116,177,226,0.18)] sm:p-8 lg:p-10"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#74B1E2]/85 to-transparent"
              />
              <div>
                <div className="flex items-start justify-between gap-4 border-b border-[#74B1E2]/24 pb-6">
                  <div>
                    <p className="font-space-mono text-[10.5px] tracking-[0.18em] uppercase text-[#74B1E2]">
                      Tesselo · {initialTopic === 'General' ? 'New Project' : initialTopic}
                    </p>
                    <h2
                      id="enquiry-title"
                      className="mt-2 font-heading text-4xl leading-none tracking-tight text-[#F5F8FF]"
                    >
                      Start a <span className="ll-remarkable-text italic">conversation</span>
                    </h2>
                  </div>
                  <button
                    ref={closeBtnRef}
                    type="button"
                    onClick={resetAndClose}
                    aria-label="Close project enquiry panel"
                    className="apple-liquid-pill flex h-11 w-11 items-center justify-center rounded-full text-white/85 transition-transform duration-150 hover:scale-105 hover:text-white active:scale-95 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>

                <p className="mt-5 text-[14px] font-normal leading-relaxed text-white/80">
                  {TOPIC_NOTES[initialTopic]}
                </p>

                <AnimatePresence mode="wait" initial={false}>
                  {submitted ? (
                    <motion.div
                      key="enquiry-submitted"
                      layout={!shouldReduceMotion}
                      initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.96, y: 8 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97, y: -6 }}
                      transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                      role="status"
                      aria-live="polite"
                      className="apple-liquid-glass mt-8 rounded-[24px] p-6"
                    >
                      <div className="flex items-center gap-2.5 text-white">
                        <Check aria-hidden="true" className="h-4 w-4 text-white" />
                        <span className="text-[15px] font-medium">Thanks, we got your message</span>
                      </div>
                      <p className="mt-3 text-[14px] font-normal leading-relaxed text-white/85">
                        Thank you, {name}. We usually reply within one business day from{' '}
                        <span className="text-white">hello@tesselo.in</span>.
                      </p>
                      <button
                        type="button"
                        onClick={resetAndClose}
                        className="apple-liquid-pill mt-6 min-h-[44px] rounded-full px-6 py-2.5 text-[13px] font-medium text-white transition-all duration-150 hover:scale-[1.02] active:scale-[0.98] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                      >
                        Back to site
                      </button>
                    </motion.div>
                  ) : (
                    <motion.form
                      key="enquiry-form"
                      layout={!shouldReduceMotion}
                      initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.98 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97 }}
                      transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                      onSubmit={handleSubmit}
                      noValidate
                      className="mt-7 space-y-5"
                    >
                      <div>
                        <div className="mb-2.5 flex items-center justify-between">
                          <span id="scope-label" className="text-[13px] font-medium text-white/95">
                            Which option fits best?
                          </span>
                          <LayoutGroup id="drawer-currency">
                            <div
                              role="group"
                              aria-label="Currency selector"
                              className="apple-liquid-pill inline-flex items-center p-1"
                            >
                              {(['USD', 'INR'] as const).map((curr) => {
                                const selected = currency === curr;
                                return (
                                  <button
                                    key={curr}
                                    type="button"
                                    aria-pressed={selected}
                                    onClick={() => setCurrency(curr)}
                                    className={`relative z-10 min-h-[34px] rounded-full px-3.5 py-1 font-space-mono text-[11px] tracking-[0.12em] transition-colors duration-150 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                                      selected
                                        ? 'font-medium text-[#071122]'
                                        : 'text-white/80 hover:text-white'
                                    }`}
                                  >
                                    {selected && (
                                      <motion.span
                                        layoutId="drawer-currency-pill"
                                        transition={
                                          shouldReduceMotion
                                            ? { duration: 0 }
                                            : { type: 'spring', stiffness: 360, damping: 30 }
                                        }
                                        aria-hidden="true"
                                        className="absolute inset-0 -z-10 rounded-full bg-[#F0F6FF] shadow-[0_2px_8px_rgba(0,0,0,0.4),inset_0_0_10px_rgba(116,177,226,0.28)]"
                                      />
                                    )}
                                    {curr}
                                  </button>
                                );
                              })}
                            </div>
                          </LayoutGroup>
                        </div>

                        <LayoutGroup id="drawer-tiers">
                          <div role="radiogroup" aria-labelledby="scope-label" className="grid grid-cols-1 gap-2">
                            {TIERS.map((tier, idx) => {
                              const active = selectedTier === tier.id;
                              return (
                                <button
                                  key={tier.id}
                                  type="button"
                                  role="radio"
                                  aria-checked={active}
                                  tabIndex={active ? 0 : -1}
                                  onClick={() => setSelectedTier(tier.id)}
                                  onKeyDown={(e) => {
                                    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
                                      e.preventDefault();
                                      const next = TIERS[(idx + 1) % TIERS.length];
                                      setSelectedTier(next.id);
                                      const nextEl = e.currentTarget.parentElement?.children[(idx + 1) % TIERS.length] as HTMLElement | undefined;
                                      nextEl?.focus();
                                    } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
                                      e.preventDefault();
                                      const prev = TIERS[(idx - 1 + TIERS.length) % TIERS.length];
                                      setSelectedTier(prev.id);
                                      const prevEl = e.currentTarget.parentElement?.children[(idx - 1 + TIERS.length) % TIERS.length] as HTMLElement | undefined;
                                      prevEl?.focus();
                                    }
                                  }}
                                  className={`relative flex min-h-[46px] items-center justify-between rounded-xl border px-4 py-3 text-left text-[13.5px] transition-colors duration-150 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                                    active
                                      ? 'border-transparent text-white'
                                      : 'border-white/14 bg-white/[0.02] text-white/80 hover:border-white/32 hover:bg-white/[0.04] hover:text-white'
                                  }`}
                                >
                                  {active && (
                                    <motion.span
                                      layoutId="drawer-tier-highlight"
                                      transition={
                                        shouldReduceMotion
                                          ? { duration: 0 }
                                          : { type: 'spring', stiffness: 380, damping: 32 }
                                      }
                                      aria-hidden="true"
                                      className="pointer-events-none absolute inset-0 rounded-xl border border-[#74B1E2]/60 bg-[#74B1E2]/[0.12] shadow-[inset_0_1px_0_rgba(116,177,226,0.26),inset_0_0_18px_rgba(116,177,226,0.16)]"
                                    />
                                  )}
                                  <span className="relative z-10 font-medium">{tier.name}</span>
                                  <span
                                    className={`relative z-10 font-space-mono text-[12px] tabular-nums ${
                                      active ? 'text-[#74B1E2]' : 'text-white/75'
                                    }`}
                                  >
                                    {currency === 'USD' ? tier.usd : tier.inr}
                                  </span>
                                </button>
                              );
                            })}
                          </div>
                        </LayoutGroup>
                      </div>

                      <div>
                        <label
                          htmlFor="enquiry-name"
                          className="mb-1.5 block text-[13px] font-medium text-white/95"
                        >
                          Your name
                        </label>
                        <input
                          id="enquiry-name"
                          type="text"
                          required
                          aria-invalid={errorField === 'name'}
                          aria-describedby={errorField === 'name' ? 'enquiry-error' : undefined}
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Your name"
                          className={`min-h-[44px] w-full rounded-xl border bg-[#0B0B0F] px-3.5 py-2.5 text-[14px] text-white placeholder-white/45 transition-colors focus:border-[#74B1E2]/75 focus:bg-[#0E0E13] focus:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                            errorField === 'name' ? 'border-red-300/80' : 'border-white/16'
                          }`}
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="enquiry-email"
                          className="mb-1.5 block text-[13px] font-medium text-white/95"
                        >
                          Email address
                        </label>
                        <input
                          id="enquiry-email"
                          type="email"
                          required
                          aria-invalid={errorField === 'email'}
                          aria-describedby={errorField === 'email' ? 'enquiry-error' : undefined}
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="you@company.com"
                          className={`min-h-[44px] w-full rounded-xl border bg-[#0B0B0F] px-3.5 py-2.5 text-[14px] text-white placeholder-white/45 transition-colors focus:border-[#74B1E2]/75 focus:bg-[#0E0E13] focus:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                            errorField === 'email' ? 'border-red-300/80' : 'border-white/16'
                          }`}
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="enquiry-notes"
                          className="mb-1.5 block text-[13px] font-medium text-white/95"
                        >
                          Tell us about your project
                        </label>
                        <textarea
                          id="enquiry-notes"
                          rows={3}
                          value={notes}
                          onChange={(e) => setNotes(e.target.value)}
                          placeholder="A few lines on what you are making, pages you need, and when you want to launch."
                          className="w-full resize-none rounded-xl border border-white/16 bg-[#0B0B0F] px-3.5 py-2.5 text-[14px] text-white placeholder-white/45 transition-colors focus:border-[#74B1E2]/75 focus:bg-[#0E0E13] focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                        />
                      </div>

                      {errorMessage && (
                        <motion.p
                          layout={!shouldReduceMotion}
                          initial={shouldReduceMotion ? false : { opacity: 0, y: -4 }}
                          animate={{ opacity: 1, y: 0 }}
                          id="enquiry-error"
                          role="alert"
                          className="text-[13px] font-medium text-red-300"
                        >
                          {errorMessage}
                        </motion.p>
                      )}

                      <button
                        type="submit"
                        className="group flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-[#F0F6FF] px-6 py-3 text-[13.5px] font-medium text-[#071122] shadow-[0_10px_24px_rgba(0,0,0,0.8),inset_0_0_14px_rgba(116,177,226,0.28)] transition-all duration-150 hover:bg-white cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black"
                      >
                        <span>Send message</span>
                        <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                      </button>
                    </motion.form>
                  )}
                </AnimatePresence>
              </div>

              <motion.div
                layout={!shouldReduceMotion}
                className="mt-8 border-t border-white/15 pt-4 text-[12.5px] font-normal text-white/75"
              >
                Based in Ahmedabad, India · Working with clients worldwide · Direct:{' '}
                <a
                  href="mailto:hello@tesselo.in"
                  className="text-white underline underline-offset-4 hover:text-white/85 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  hello@tesselo.in
                </a>
              </motion.div>
            </motion.aside>
          </div>
        </LayoutGroup>
      )}
    </AnimatePresence>
  );
}
