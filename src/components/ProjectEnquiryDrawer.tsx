import { useEffect, useRef, useState, type FormEvent } from 'react';
import { ArrowUpRight, Check, Copy, Loader2, Mail, X } from 'lucide-react';
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from 'motion/react';
import type { EnquiryTopic } from './Navbar';

const STUDIO_EMAIL = 'tesselo.studio@gmail.com';
const STUDIO_INSTAGRAM_URL =
  'https://www.instagram.com/tesselo.studio?cnvx=MWxxcGpqY2VlZHFudg==';
const FORMSUBMIT_ID = 'df5dd9248699bb8873d14dedbafa9605';
const FORMSUBMIT_ACTION = `https://formsubmit.co/${FORMSUBMIT_ID}`;
const FORMSUBMIT_AJAX_ENDPOINT = `https://formsubmit.co/ajax/${FORMSUBMIT_ID}`;

interface ProjectEnquiryDrawerProps {
  isOpen: boolean;
  initialTopic: EnquiryTopic;
  initialTier?: string;
  onClose: () => void;
}

type Currency = 'USD' | 'INR';
type DeliveryState = 'idle' | 'sending' | 'confirmed' | 'likely_sent';

interface SubmissionSnapshot {
  name: string;
  email: string;
  topic: string;
  tierLabel: string;
  notes: string;
}

const HANDOFF_DELAY_MS = 1000;
const SETTLE_DELAY_MS = 4500;
const SLOW_TIMEOUT_THRESHOLD_MS = 2500;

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
  const nameInputRef = useRef<HTMLInputElement | null>(null);
  const emailInputRef = useRef<HTMLInputElement | null>(null);
  const lastFocusedRef = useRef<HTMLElement | null>(null);

  const [currency, setCurrency] = useState<Currency>('USD');
  const [selectedTier, setSelectedTier] = useState<string>(initialTier || 'business');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [notes, setNotes] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [errorField, setErrorField] = useState<'name' | 'email' | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [sendError, setSendError] = useState<string | null>(null);
  const [activationNeeded, setActivationNeeded] = useState(false);
  const [activationStatus, setActivationStatus] = useState<'idle' | 'sending' | 'sent'>('idle');
  const [fallbackCopied, setFallbackCopied] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [deliveryState, setDeliveryState] = useState<DeliveryState>('idle');
  const [lastSubmission, setLastSubmission] = useState<SubmissionSnapshot | null>(null);

  const isMountedRef = useRef(true);
  const submitSeqRef = useRef(0);
  const handoffTimerRef = useRef<number | null>(null);
  const settleTimerRef = useRef<number | null>(null);

  useEffect(() => {
    isMountedRef.current = true;
    return () => {
      isMountedRef.current = false;
      if (handoffTimerRef.current !== null) {
        window.clearTimeout(handoffTimerRef.current);
      }
      if (settleTimerRef.current !== null) {
        window.clearTimeout(settleTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (isOpen && initialTier) {
      setSelectedTier(initialTier);
    }
  }, [isOpen, initialTier]);

  useEffect(() => {
    if (!fallbackCopied) return;
    const t = window.setTimeout(() => setFallbackCopied(false), 2000);
    return () => window.clearTimeout(t);
  }, [fallbackCopied]);

  useEffect(() => {
    if (isOpen) {
      lastFocusedRef.current = document.activeElement as HTMLElement | null;
      const prevOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      const focusTimer = window.setTimeout(() => {
        closeBtnRef.current?.focus();
      }, 40);
      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === 'Escape') {
          if (handoffTimerRef.current !== null) {
            window.clearTimeout(handoffTimerRef.current);
            handoffTimerRef.current = null;
          }
          if (settleTimerRef.current !== null) {
            window.clearTimeout(settleTimerRef.current);
            settleTimerRef.current = null;
          }
          submitSeqRef.current += 1;
          setIsSubmitting(false);
          setDeliveryState('idle');
          setErrorMessage(null);
          setErrorField(null);
          setSendError(null);
          setActivationNeeded(false);
          setActivationStatus('idle');
          setFallbackCopied(false);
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
        document.body.style.overflow = prevOverflow;
        window.clearTimeout(focusTimer);
        window.removeEventListener('keydown', handleKeyDown);
      };
    } else if (lastFocusedRef.current) {
      lastFocusedRef.current.focus();
      lastFocusedRef.current = null;
    }
  }, [isOpen, onClose]);

  const activeTierObj = TIERS.find((t) => t.id === selectedTier) ?? TIERS[1];
  const activeTierLabel = `${activeTierObj.name} (${
    currency === 'USD' ? activeTierObj.usd : activeTierObj.inr
  } ${currency})`;
  const topicLabel = initialTopic === 'General' ? 'New Project' : initialTopic;

  const buildPlainSummary = (snap?: SubmissionSnapshot | null) => {
    const source = snap ?? {
      name: name.trim(),
      email: email.trim(),
      topic: topicLabel,
      tierLabel: activeTierLabel,
      notes: notes.trim(),
    };
    const lines = [
      `Name: ${source.name || '—'}`,
      `Email: ${source.email || '—'}`,
      `Topic: ${source.topic}`,
      `Package: ${source.tierLabel}`,
      '',
      'Project details:',
      source.notes || '(No additional notes provided)',
    ];
    return lines.join('\n');
  };

  const buildMailtoHref = (snap?: SubmissionSnapshot | null) => {
    const sender = (snap?.name ?? name.trim()) || 'website visitor';
    const subject = `New Tesselo enquiry from ${sender}`;
    const params = new URLSearchParams({
      subject,
      body: buildPlainSummary(snap),
    });
    return `mailto:${STUDIO_EMAIL}?${params.toString()}`;
  };

  const handleCopyFallback = (snap?: SubmissionSnapshot | null) => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(buildPlainSummary(snap)).catch(() => {});
    }
    setFallbackCopied(true);
  };

  const clearTimers = () => {
    if (handoffTimerRef.current !== null) {
      window.clearTimeout(handoffTimerRef.current);
      handoffTimerRef.current = null;
    }
    if (settleTimerRef.current !== null) {
      window.clearTimeout(settleTimerRef.current);
      settleTimerRef.current = null;
    }
  };

  const handleResendActivation = async () => {
    if (activationStatus === 'sending') return;
    setActivationStatus('sending');
    try {
      await fetch(`https://formsubmit.co/ajax/${STUDIO_EMAIL}`, {
        method: 'POST',
        credentials: 'omit',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: 'Tesselo Setup',
          email: STUDIO_EMAIL,
          message: 'Activation link request for this site URL.',
          _subject: 'Tesselo form activation',
          _captcha: 'false',
        }),
      });
    } catch {
      // FormSubmit often sends the activation email even if the response times out.
    } finally {
      if (isMountedRef.current) {
        setActivationStatus('sent');
      }
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedNotes = notes.trim();

    if (!trimmedName) {
      setErrorField('name');
      setErrorMessage('Please enter your name.');
      nameInputRef.current?.focus();
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setErrorField('email');
      setErrorMessage('Please enter a valid email address.');
      emailInputRef.current?.focus();
      return;
    }

    setErrorField(null);
    setErrorMessage(null);
    setSendError(null);
    setActivationNeeded(false);
    setActivationStatus('idle');

    const snapshot: SubmissionSnapshot = {
      name: trimmedName,
      email: trimmedEmail,
      topic: topicLabel,
      tierLabel: activeTierLabel,
      notes: trimmedNotes,
    };
    setLastSubmission(snapshot);

    if (honeypot.trim().length > 0) {
      setName('');
      setEmail('');
      setNotes('');
      setHoneypot('');
      setDeliveryState('confirmed');
      return;
    }

    if (typeof navigator !== 'undefined' && navigator.onLine === false) {
      setSendError(
        `You appear to be offline right now. Connect to the internet and try again, or send directly to ${STUDIO_EMAIL} below.`
      );
      return;
    }

    const seq = ++submitSeqRef.current;
    const startedAt = Date.now();
    let handedOffToBackground = false;

    setIsSubmitting(true);
    clearTimers();

    // FormSubmit's free SMTP relay routinely takes 10–25s to answer even when the email
    // succeeds. Move cleanly to the confirmation view after 1s and finish the spinner by
    // 4.5s so the drawer never appears frozen, while keeping the fetch alive undisturbed.
    handoffTimerRef.current = window.setTimeout(() => {
      if (!isMountedRef.current || submitSeqRef.current !== seq) return;
      handedOffToBackground = true;
      setIsSubmitting(false);
      setName('');
      setEmail('');
      setNotes('');
      setHoneypot('');
      setDeliveryState('sending');
    }, HANDOFF_DELAY_MS);

    settleTimerRef.current = window.setTimeout(() => {
      if (!isMountedRef.current || submitSeqRef.current !== seq) return;
      handedOffToBackground = true;
      setIsSubmitting(false);
      setDeliveryState((prev) => (prev === 'sending' ? 'likely_sent' : prev));
    }, SETTLE_DELAY_MS);

    const payload = {
      name: trimmedName,
      email: trimmedEmail,
      topic: topicLabel,
      package: activeTierLabel,
      currency,
      message: trimmedNotes || '(No additional notes provided)',
      _replyto: trimmedEmail,
      _subject: `New Tesselo enquiry from ${trimmedName}`,
      _template: 'table',
      _captcha: 'false',
    };

    const markSent = (state: 'confirmed' | 'likely_sent') => {
      if (!isMountedRef.current || submitSeqRef.current !== seq) return;
      if (!handedOffToBackground) {
        setName('');
        setEmail('');
        setNotes('');
        setHoneypot('');
      }
      setIsSubmitting(false);
      setDeliveryState(state);
    };

    const restoreAndFail = (message: string, needsActivation = false) => {
      if (!isMountedRef.current || submitSeqRef.current !== seq) return;
      if (handedOffToBackground) {
        setName(snapshot.name);
        setEmail(snapshot.email);
        setNotes(snapshot.notes);
      }
      setDeliveryState('idle');
      setIsSubmitting(false);
      setActivationNeeded(needsActivation);
      setSendError(message);
    };

    try {
      const response = await fetch(FORMSUBMIT_AJAX_ENDPOINT, {
        method: 'POST',
        credentials: 'omit',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(payload),
      });

      clearTimers();
      if (!isMountedRef.current || submitSeqRef.current !== seq) return;

      const data = await response.json().catch(() => null);
      const isExplicitFailure = data?.success === false || data?.success === 'false';
      const isSuccess =
        response.ok && (data?.success === true || data?.success === 'true');

      if (isSuccess) {
        markSent('confirmed');
        return;
      }

      // If FormSubmit responded HTTP 2xx without JSON (HTML/empty body), or a 5xx server
      // timeout after accepting the request, the email is almost always queued already.
      if ((response.ok && !isExplicitFailure) || response.status >= 500) {
        markSent('likely_sent');
        return;
      }

      const serverMsg = typeof data?.message === 'string' ? data.message : '';
      if (response.status === 429 || /too many|limit|rate/i.test(serverMsg)) {
        restoreAndFail(
          `Too many messages were sent in a short time. Please wait a minute and try again, or send directly to ${STUDIO_EMAIL} below.`
        );
        return;
      }
      if (/activat/i.test(serverMsg)) {
        restoreAndFail(
          `This site URL still needs one-time activation in ${STUDIO_EMAIL} (check Spam or Promotions if you don't see it).`,
          true
        );
        return;
      }

      const detail = serverMsg || `HTTP ${response.status}`;
      restoreAndFail(
        `We couldn't send your message automatically right now (${detail}). You can send it directly to ${STUDIO_EMAIL} with one click below.`
      );
    } catch {
      clearTimers();
      if (!isMountedRef.current || submitSeqRef.current !== seq) return;

      const elapsed = Date.now() - startedAt;
      // Dropped connection after waiting >= 2.5s usually means FormSubmit already
      // received and queued the message before Cloudflare closed the socket.
      if (elapsed >= SLOW_TIMEOUT_THRESHOLD_MS) {
        markSent('likely_sent');
        return;
      }

      restoreAndFail(
        `We couldn't send your message automatically right now. You can send it directly to ${STUDIO_EMAIL} with one click below.`
      );
    }
  };

  const resetAndClose = () => {
    clearTimers();
    submitSeqRef.current += 1;
    setIsSubmitting(false);
    setDeliveryState('idle');
    setErrorField(null);
    setErrorMessage(null);
    setSendError(null);
    setActivationNeeded(false);
    setActivationStatus('idle');
    setFallbackCopied(false);
    onClose();
  };

  const handleSendAnother = () => {
    clearTimers();
    submitSeqRef.current += 1;
    setIsSubmitting(false);
    setDeliveryState('idle');
    setErrorField(null);
    setErrorMessage(null);
    setSendError(null);
    setActivationNeeded(false);
    setActivationStatus('idle');
    setFallbackCopied(false);
  };

  return (
    <AnimatePresence>
      {isOpen && (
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
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            onClick={resetAndClose}
            className="fixed inset-0 bg-black/75 backdrop-blur-sm will-change-[opacity]"
          />

          {/* Panel */}
          <motion.aside
            ref={drawerPanelRef}
            initial={shouldReduceMotion ? false : { opacity: 0, x: 40, scale: 0.96 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, x: 32, scale: 0.97 }}
            transition={
              shouldReduceMotion
                ? { duration: 0 }
                : {
                    type: 'spring',
                    stiffness: 380,
                    damping: 34,
                    mass: 0.85,
                    opacity: { duration: 0.2, ease: [0.16, 1, 0.3, 1] },
                  }
            }
            style={{ transformOrigin: 'right center' }}
            className="relative z-10 flex h-full w-full max-w-lg flex-col justify-between overflow-y-auto border-l border-[#74B1E2]/35 bg-[#060B16]/92 p-5 font-body text-white backdrop-blur-md will-change-transform shadow-[-24px_0_80px_rgba(0,0,0,0.95),inset_1px_0_28px_rgba(116,177,226,0.18)] sm:p-8 lg:p-10"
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
                  {deliveryState !== 'idle' ? (
                    <motion.div
                      key="enquiry-submitted"
                      initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.97, y: 8 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.98, y: -6 }}
                      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                      role="status"
                      aria-live="polite"
                      className="apple-liquid-glass mt-8 rounded-[24px] p-6"
                    >
                      <div className="flex items-center gap-2.5 text-white">
                        {deliveryState === 'sending' ? (
                          <Loader2
                            aria-hidden="true"
                            className="h-4 w-4 animate-spin text-[#74B1E2]"
                          />
                        ) : (
                          <Check aria-hidden="true" className="h-4 w-4 text-[#74B1E2]" />
                        )}
                        <span className="text-[15px] font-medium">
                          {deliveryState === 'sending'
                            ? 'Sending your message…'
                            : 'Thanks, we got your message'}
                        </span>
                      </div>
                      <p className="mt-3 text-[14px] font-normal leading-relaxed text-white/85">
                        {deliveryState === 'sending' ? (
                          <>
                            Thank you, {lastSubmission?.name}. Your enquiry is being delivered to{' '}
                            <span className="text-white">{STUDIO_EMAIL}</span> in the background —
                            you can close this panel and keep browsing.
                          </>
                        ) : (
                          <>
                            Thank you, {lastSubmission?.name}. Your enquiry has been sent to{' '}
                            <span className="text-white">{STUDIO_EMAIL}</span> — we usually reply
                            within one business day.
                          </>
                        )}
                      </p>
                      <div className="mt-6 flex flex-wrap items-center gap-2.5">
                        <button
                          type="button"
                          onClick={resetAndClose}
                          className="apple-liquid-pill min-h-[44px] rounded-full px-6 py-2.5 text-[13px] font-medium text-white transition-[transform,background-color] duration-150 hover:scale-[1.02] active:scale-[0.98] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                        >
                          Back to site
                        </button>
                        <button
                          type="button"
                          onClick={handleSendAnother}
                          className="min-h-[44px] rounded-full px-4 py-2.5 text-[13px] font-medium text-white/75 transition-colors hover:text-white cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                        >
                          Send another
                        </button>
                      </div>
                      {deliveryState === 'likely_sent' && lastSubmission && (
                        <p className="mt-4 border-t border-white/10 pt-3 text-[12px] text-white/60">
                          Want a copy in your own inbox?{' '}
                          <a
                            href={buildMailtoHref(lastSubmission)}
                            className="text-[#74B1E2] underline underline-offset-4 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                          >
                            Open in email app
                          </a>
                        </p>
                      )}
                    </motion.div>
                  ) : (
                    <motion.form
                      key="enquiry-form"
                      action={FORMSUBMIT_ACTION}
                      method="POST"
                      initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.985 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.985 }}
                      transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                      onSubmit={handleSubmit}
                      noValidate
                      className="mt-7 space-y-5"
                    >
                      {/* Honeypot spam protection */}
                      <input
                        type="text"
                        name="_honey"
                        value={honeypot}
                        onChange={(e) => setHoneypot(e.target.value)}
                        tabIndex={-1}
                        autoComplete="off"
                        aria-hidden="true"
                        className="hidden"
                      />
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
                                    className={`relative z-10 min-h-[44px] rounded-full px-4 py-1 font-space-mono text-[11px] tracking-[0.12em] transition-colors duration-150 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#94CAF2] ${
                                      selected
                                        ? 'font-medium text-[#071122]'
                                        : 'text-white/85 hover:text-white'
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
                          ref={nameInputRef}
                          id="enquiry-name"
                          name="name"
                          type="text"
                          autoComplete="name"
                          required
                          aria-invalid={errorField === 'name'}
                          aria-describedby={errorField === 'name' ? 'enquiry-error' : undefined}
                          value={name}
                          onChange={(e) => {
                            setName(e.target.value);
                            if (errorField === 'name') {
                              setErrorField(null);
                              setErrorMessage(null);
                            }
                            if (sendError) setSendError(null);
                          }}
                          placeholder="Your name"
                          className={`min-h-[44px] w-full rounded-xl border bg-[#0B0B0F] px-3.5 py-2.5 text-[14.5px] text-white placeholder-white/60 transition-colors focus:border-[#94CAF2]/80 focus:bg-[#0E0E13] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#94CAF2] ${
                            errorField === 'name' ? 'border-red-300/80' : 'border-white/20'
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
                          ref={emailInputRef}
                          id="enquiry-email"
                          name="email"
                          type="email"
                          autoComplete="email"
                          required
                          aria-invalid={errorField === 'email'}
                          aria-describedby={errorField === 'email' ? 'enquiry-error' : undefined}
                          value={email}
                          onChange={(e) => {
                            setEmail(e.target.value);
                            if (errorField === 'email') {
                              setErrorField(null);
                              setErrorMessage(null);
                            }
                            if (sendError) setSendError(null);
                          }}
                          placeholder="you@company.com"
                          className={`min-h-[44px] w-full rounded-xl border bg-[#0B0B0F] px-3.5 py-2.5 text-[14.5px] text-white placeholder-white/60 transition-colors focus:border-[#94CAF2]/80 focus:bg-[#0E0E13] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#94CAF2] ${
                            errorField === 'email' ? 'border-red-300/80' : 'border-white/20'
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
                          name="message"
                          rows={3}
                          value={notes}
                          onChange={(e) => {
                            setNotes(e.target.value);
                            if (sendError) setSendError(null);
                          }}
                          placeholder="A few lines on what you are making, pages you need, and when you want to launch."
                          className="w-full resize-none rounded-xl border border-white/20 bg-[#0B0B0F] px-3.5 py-2.5 text-[14.5px] text-white placeholder-white/60 transition-colors focus:border-[#94CAF2]/80 focus:bg-[#0E0E13] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#94CAF2]"
                        />
                      </div>

                      {errorMessage && (
                        <motion.p
                          initial={shouldReduceMotion ? false : { opacity: 0, y: -4 }}
                          animate={{ opacity: 1, y: 0 }}
                          id="enquiry-error"
                          role="alert"
                          className="text-[13px] font-medium text-red-300"
                        >
                          {errorMessage}
                        </motion.p>
                      )}

                      {sendError && (
                        <motion.div
                          initial={shouldReduceMotion ? false : { opacity: 0, y: -4 }}
                          animate={{ opacity: 1, y: 0 }}
                          role="alert"
                          className="rounded-2xl border border-[#74B1E2]/35 bg-[#0B1528]/90 p-4 text-[13px] leading-relaxed text-white/90"
                        >
                          <p>{sendError}</p>
                          <div className="mt-3 flex flex-wrap gap-2">
                            {activationNeeded && (
                              <button
                                type="button"
                                onClick={handleResendActivation}
                                disabled={activationStatus === 'sending'}
                                className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#74B1E2] px-4 py-2 text-[12.5px] font-medium text-[#060D1A] transition-colors hover:bg-[#94CAF2] disabled:opacity-70 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                              >
                                {activationStatus === 'sending' ? (
                                  <>
                                    <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                                    <span>Sending activation email…</span>
                                  </>
                                ) : activationStatus === 'sent' ? (
                                  <>
                                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                                    <span>Activation email requested</span>
                                  </>
                                ) : (
                                  <span>Resend activation email</span>
                                )}
                              </button>
                            )}
                            <a
                              href={buildMailtoHref()}
                              className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#F0F6FF] px-4 py-2 text-[12.5px] font-medium text-[#071122] transition-colors hover:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                            >
                              <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>Open in email app</span>
                            </a>
                            <button
                              type="button"
                              onClick={() => handleCopyFallback()}
                              className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/20 bg-white/[0.04] px-4 py-2 text-[12.5px] font-medium text-white transition-colors hover:border-[#74B1E2]/60 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                            >
                              {fallbackCopied ? (
                                <>
                                  <Check className="h-3.5 w-3.5 text-[#74B1E2]" aria-hidden="true" />
                                  <span className="text-[#74B1E2]">Message copied</span>
                                </>
                              ) : (
                                <>
                                  <Copy className="h-3.5 w-3.5 text-[#74B1E2]" aria-hidden="true" />
                                  <span>Copy message</span>
                                </>
                              )}
                            </button>
                          </div>
                        </motion.div>
                      )}

                      <button
                        type="submit"
                        disabled={isSubmitting}
                        aria-busy={isSubmitting}
                        className="group flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-[#F0F6FF] px-6 py-3 text-[13.5px] font-medium text-[#071122] shadow-[0_10px_24px_rgba(0,0,0,0.8),inset_0_0_14px_rgba(116,177,226,0.28)] transition-[transform,background-color,opacity] duration-150 hover:bg-white active:scale-[0.98] disabled:opacity-70 disabled:cursor-wait cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black"
                      >
                        {isSubmitting ? (
                          <>
                            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                            <span>Sending message…</span>
                          </>
                        ) : (
                          <>
                            <span>Send message</span>
                            <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                          </>
                        )}
                      </button>
                    </motion.form>
                  )}
                </AnimatePresence>
              </div>

              <div className="mt-8 border-t border-white/15 pt-4 text-[12.5px] font-normal leading-relaxed text-white/75">
                Based in Ahmedabad, India · Working with clients worldwide · Direct:{' '}
                <a
                  href={`mailto:${STUDIO_EMAIL}`}
                  className="text-white underline underline-offset-4 hover:text-white/85 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  {STUDIO_EMAIL}
                </a>{' '}
                · Instagram:{' '}
                <a
                  href={STUDIO_INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Tesselo Instagram @tesselo.studio (opens in a new tab)"
                  className="text-[#94CAF2] underline underline-offset-4 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#94CAF2]"
                >
                  @tesselo.studio
                </a>
              </div>
            </motion.aside>
          </div>
      )}
    </AnimatePresence>
  );
}
