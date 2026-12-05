import type { PointerEvent, ReactNode } from 'react';
import { useEffect, useRef, useState } from 'react';
import { ArrowDownRight, ArrowUpRight, Check } from 'lucide-react';
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from 'motion/react';
import { cn } from '@/lib/utils';
import type { EnquiryTopic } from './Navbar';

type Feature = {
  text: string;
  included: boolean;
};

type Plan = {
  number: string;
  name: string;
  subtitle: string;
  timeline: string;
  usd: string;
  inr: string;
  description: string;
  features: Feature[];
  featured?: boolean;
  badge?: string;
  cta: string;
};

type Currency = 'USD' | 'INR';

export interface PricingSectionProps {
  onSelectPackage?: (topic: EnquiryTopic, tierId?: string) => void;
}

const plans: Plan[] = [
  {
    number: '01',
    name: 'Starter',
    subtitle: 'A clean place to begin',
    timeline: '1–2 weeks',
    usd: '$249',
    inr: '₹19,999',
    description:
      'A crisp, thoughtfully made single page for new ideas, personal brands, or launches that want to make a strong first impression.',
    features: [
      { text: 'Custom one-page site', included: true },
      { text: 'Great on phones & desktops', included: true },
      { text: 'All your key sections', included: true },
      { text: 'Working contact form', included: true },
      { text: 'Basic Google search setup', included: true },
    ],
    cta: 'Start with Starter',
  },
  {
    number: '02',
    name: 'Business',
    subtitle: 'Made for growing teams',
    timeline: '2–3 weeks',
    usd: '$599',
    inr: '₹44,999',
    description:
      'A complete multi-page website that explains what you do clearly, builds trust, and makes it easy for people to reach out.',
    features: [
      { text: 'Up to 5 custom pages', included: true },
      { text: 'Tailored look and feel', included: true },
      { text: 'Great on phones & desktops', included: true },
      { text: 'Contact & inquiry forms', included: true },
      { text: 'Search engine basics', included: true },
    ],
    cta: 'Choose Business',
  },
  {
    number: '03',
    name: 'Signature',
    subtitle: 'For brands ready to stand out',
    timeline: '3–5 weeks',
    usd: '$1,199',
    inr: '₹89,999',
    description:
      'A standout custom website with real personality, refined lettering, and smooth details people actually remember.',
    features: [
      { text: 'Designed from a blank page', included: true },
      { text: 'Up to 8 bespoke pages', included: true },
      { text: 'Smooth custom motion', included: true },
      { text: 'Great on phones & desktops', included: true },
      { text: 'Fast loading & search setup', included: true },
    ],
    featured: true,
    badge: 'Most popular',
    cta: 'Choose Signature',
  },
  {
    number: '04',
    name: 'Bespoke',
    subtitle: 'Built around your ideas',
    timeline: 'Custom schedule',
    usd: '$2,000+',
    inr: '₹1,50,000+',
    description:
      'A custom website or online shop built from scratch when you need extra features, custom tools, or a bigger launch.',
    features: [
      { text: 'Custom page architecture', included: true },
      { text: 'Online shop or web tools', included: true },
      { text: 'Custom motion & polish', included: true },
      { text: 'Connects with your tools', included: true },
      { text: 'Built around your goals', included: true },
    ],
    cta: 'Talk about your project',
  },
];

const TERMS = [
  {
    num: '01',
    title: '50 / 50 milestones',
    detail: 'Half when we kick off, half only once everything is approved and ready to go live.',
  },
  {
    num: '02',
    title: 'Full ownership',
    detail: 'You own 100% of your codebase, design files, content, and domain from day one.',
  },
  {
    num: '03',
    title: '15-day launch care',
    detail: 'Two weeks of post-launch tweaks, domain checks, and human guidance included.',
  },
] as const;

const ease = [0.16, 1, 0.3, 1] as const;

function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const shouldReduceMotion = !!useReducedMotion();

  return (
    <motion.div
      initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: shouldReduceMotion ? 0 : 0.8, delay, ease }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function PricingCard({
  plan,
  index,
  primaryCurrency,
  onSelect,
}: {
  plan: Plan;
  index: number;
  primaryCurrency: Currency;
  onSelect?: (tierId: string) => void;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const spotRafRef = useRef(0);
  const spotPendingRef = useRef<{ x: number; y: number } | null>(null);
  const shouldReduceMotion = !!useReducedMotion();

  useEffect(() => {
    return () => {
      if (spotRafRef.current) window.cancelAnimationFrame(spotRafRef.current);
    };
  }, []);

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (shouldReduceMotion || e.pointerType === 'touch') return;
    const rect = e.currentTarget.getBoundingClientRect();
    spotPendingRef.current = {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    };
    if (!spotRafRef.current) {
      spotRafRef.current = window.requestAnimationFrame(() => {
        spotRafRef.current = 0;
        const p = spotPendingRef.current;
        const el = cardRef.current;
        if (!p || !el) return;
        el.style.setProperty('--sx', `${p.x.toFixed(1)}px`);
        el.style.setProperty('--sy', `${p.y.toFixed(1)}px`);
      });
    }
  };

  return (
    <motion.div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      initial={shouldReduceMotion ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{
        duration: shouldReduceMotion ? 0 : 0.78,
        delay: shouldReduceMotion ? 0 : index * 0.08,
        ease,
      }}
      whileHover={
        shouldReduceMotion
          ? undefined
          : {
              y: -5,
              transition: { type: 'spring', stiffness: 420, damping: 30, mass: 0.7 },
            }
      }
      whileTap={
        shouldReduceMotion
          ? undefined
          : {
              scale: 0.996,
              transition: { type: 'spring', stiffness: 520, damping: 34 },
            }
      }
      className={cn(
        'apple-liquid-glass group relative flex h-full flex-col overflow-hidden rounded-[26px] p-6 will-change-transform transition-[background-color,border-color] duration-200 sm:rounded-[28px] sm:p-7',
        plan.featured
          ? 'border-[#74B1E2]/60 shadow-[0_22px_52px_rgba(0,0,0,0.92),inset_0_0_32px_rgba(116,177,226,0.26)]'
          : 'shadow-[0_18px_42px_rgba(0,0,0,0.9),inset_0_0_20px_rgba(116,177,226,0.14)]'
      )}
    >
      {/* Editorial Light-Leak Wash */}
      <div
        aria-hidden="true"
        className={cn(
          'pointer-events-none absolute inset-0 transition-opacity duration-400 ease-out',
          plan.featured ? 'opacity-50 group-hover:opacity-100' : 'opacity-20 group-hover:opacity-100'
        )}
        style={{
          background:
            'radial-gradient(125% 85% at 96% -8%, rgba(116, 177, 226, 0.14) 0%, rgba(116, 177, 226, 0.04) 38%, transparent 66%), radial-gradient(95% 75% at 6% 106%, rgba(116, 177, 226, 0.06) 0%, transparent 58%)',
        }}
      />

      {/* Top Foil Edge Hairline Illumination */}
      <span
        aria-hidden="true"
        className={cn(
          'pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent to-transparent transition-opacity duration-300',
          plan.featured
            ? 'via-[#74B1E2] opacity-95 group-hover:opacity-100'
            : 'via-[#74B1E2]/55 opacity-50 group-hover:via-[#74B1E2]/90 group-hover:opacity-100'
        )}
      />

      {/* Pointer-Follow Local Light Wash (zero-rerender CSS var driven) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background:
            'radial-gradient(360px circle at var(--sx, -500px) var(--sy, -500px), rgba(116,177,226,0.14), transparent 64%)',
        }}
      />

      <div className="relative flex flex-1 flex-col">
        {/* Top Row: Editorial Number + Unboxed Timeline / Featured Tag */}
        <div className="flex items-center justify-between gap-2">
          <span
            className={cn(
              'font-heading text-[1.25rem] italic leading-none tabular-nums transition-colors duration-300',
              plan.featured ? 'll-remarkable-text' : 'text-white/60 group-hover:text-[#74B1E2]'
            )}
          >
            {plan.number}
          </span>
          <span
            className={cn(
              'font-space-mono text-[11px] tracking-[0.14em] uppercase tabular-nums',
              plan.featured ? 'font-medium text-[#94CAF2]' : 'text-white/74'
            )}
          >
            {plan.featured && plan.badge ? `${plan.badge} · ${plan.timeline}` : plan.timeline}
          </span>
        </div>

        {/* Plan Name & Subtitle */}
        <div className="mt-5">
          <h3
            className={cn(
              'font-heading text-[2rem] leading-none tracking-tight transition-transform duration-300 ease-out group-hover:translate-x-0.5 lg:text-[2.2rem]',
              plan.featured ? 'll-remarkable-text' : 'text-white'
            )}
          >
            {plan.name}
          </h3>
          <p className="mt-1.5 font-body text-[13.5px] font-normal text-white/75">
            {plan.subtitle}
          </p>
        </div>

        {/* Price Block */}
        <div className="mt-5 border-t border-white/14 pt-5 transition-colors duration-300 group-hover:border-white/24">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={primaryCurrency}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0, y: -6 }}
              transition={{ duration: 0.2, ease }}
              className="flex flex-wrap items-baseline gap-x-3 gap-y-1"
            >
              <span
                className={cn(
                  'font-body text-[2.25rem] font-light leading-none tracking-[-0.04em] tabular-nums xl:text-[2.45rem]',
                  plan.featured ? 'll-remarkable-text' : 'text-white'
                )}
              >
                {primaryCurrency === 'USD' ? plan.usd : plan.inr}
              </span>
              <span
                className={cn(
                  'font-body text-[13px] font-medium tabular-nums transition-colors duration-300',
                  plan.featured ? 'text-white/90' : 'text-white/65 group-hover:text-white/85'
                )}
              >
                {primaryCurrency === 'USD' ? plan.inr : plan.usd}
              </span>
            </motion.div>
          </AnimatePresence>
          <p className="mt-2 font-space-mono text-[11px] tracking-[0.12em] uppercase text-white/74">
            Starting · One-time fee
          </p>
        </div>

        {/* Description */}
        <p className="mt-4 font-body text-[13.5px] font-normal leading-[1.62] text-white/82">
          {plan.description}
        </p>

        {/* Features List */}
        <div className="mt-6 border-t border-white/12 pt-5 transition-colors duration-300 group-hover:border-white/22">
          <p className="mb-3 font-space-mono text-[10.5px] tracking-[0.14em] uppercase text-white/65">
            Included
          </p>
          <ul className="space-y-2.5">
            {plan.features.map((feature, idx) => (
              <li
                key={feature.text}
                style={shouldReduceMotion ? undefined : { transitionDelay: `${idx * 24}ms` }}
                className={cn(
                  'flex items-start gap-2.5 font-body text-[13px] font-normal leading-5 transition-[transform,color] duration-300 ease-out group-hover:translate-x-0.5',
                  feature.included ? 'text-white/88 group-hover:text-white' : 'text-white/55'
                )}
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    'mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border transition-colors duration-300',
                    feature.included
                      ? plan.featured
                        ? 'border-[#74B1E2]/85 text-[#74B1E2] group-hover:border-[#74B1E2] group-hover:bg-[#74B1E2]/14'
                        : 'border-[#74B1E2]/50 text-[#74B1E2] group-hover:border-[#74B1E2]/90 group-hover:bg-[#74B1E2]/12'
                      : 'border-white/25 text-white/55'
                  )}
                >
                  {feature.included ? <Check className="h-2.5 w-2.5 stroke-[2.5]" /> : '–'}
                </span>
                <span>{feature.text}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Bottom-Anchored CTA for Horizontal Alignment Across All Cards */}
        <div className="mt-auto pt-7">
          <button
            type="button"
            onClick={() => onSelect?.(plan.name.toLowerCase())}
            aria-label={`${plan.cta} — ${plan.name} website starting at ${plan.usd} or ${plan.inr}`}
            className={cn(
              'group/btn relative flex min-h-[46px] w-full cursor-pointer items-center justify-between overflow-hidden rounded-full px-5 font-body text-[13.5px] font-medium tracking-[0.01em] transition-[transform,background-color,border-color] duration-200 active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black',
              plan.featured
                ? 'bg-[#F0F6FF] text-[#071122] hover:bg-white shadow-[0_10px_24px_rgba(0,0,0,0.82),inset_0_0_14px_rgba(116,177,226,0.28)]'
                : 'apple-liquid-pill text-white hover:scale-[1.015]'
            )}
          >
            {plan.featured && !shouldReduceMotion && (
              <motion.span
                aria-hidden="true"
                animate={{ x: ['-150%', '260%'] }}
                transition={{ duration: 2.8, repeat: Infinity, repeatDelay: 2.4, ease }}
                className="pointer-events-none absolute inset-y-0 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-[#74B1E2]/20 to-transparent"
              />
            )}
            <span className="relative z-10">{plan.cta}</span>
            <ArrowUpRight
              aria-hidden="true"
              className="relative z-10 h-4 w-4 transition-transform duration-300 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1"
            />
          </button>
        </div>
      </div>
    </motion.div>
  );
}

export function PricingSection({ onSelectPackage }: PricingSectionProps) {
  const [primaryCurrency, setPrimaryCurrency] = useState<Currency>('USD');

  return (
    <section
      id="pricing"
      aria-labelledby="pricing-heading"
      className="ll-section-seam ll-section-pad relative w-full overflow-hidden bg-black text-white"
    >
      <div className="ll-container relative">
        {/* Balanced 12-Column Editorial Section Header */}
        <div className="mb-10 grid grid-cols-1 items-end gap-6 sm:mb-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <Reveal>
              <p className="mb-3 flex items-center gap-2.5 font-space-mono text-[10.5px] tracking-[0.2em] uppercase text-[#74B1E2]">
                <span>03</span>
                <span aria-hidden="true" className="text-white/30">
                  ·
                </span>
                <span>Pricing · One-time projects</span>
              </p>
            </Reveal>

            <Reveal delay={0.08}>
              <h2
                id="pricing-heading"
                className="font-heading text-[clamp(2.35rem,min(4.8vw,6.9dvh),4.5rem)] font-normal leading-[0.95] tracking-tight text-[#FBF9F5]"
              >
                Honest work. <span className="ll-remarkable-text italic">Clear pricing.</span>
              </h2>
            </Reveal>
          </div>

          <Reveal delay={0.14} className="lg:col-span-5">
            <p className="font-body text-[14.5px] font-normal leading-[1.68] text-white/80 sm:text-[15.5px]">
              No recurring retainers or surprise bundles—just straightforward starting prices for a
              website built cleanly from start to finish.
            </p>
            <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
              <LayoutGroup id="pricing-currency">
                <div
                  role="group"
                  aria-label="Primary display currency"
                  className="apple-liquid-pill inline-flex items-center rounded-full p-1"
                >
                  {(['USD', 'INR'] as const).map((curr) => {
                    const selected = primaryCurrency === curr;
                    return (
                      <button
                        key={curr}
                        type="button"
                        aria-pressed={selected}
                        onClick={() => setPrimaryCurrency(curr)}
                        className={cn(
                          'relative z-10 min-h-[44px] rounded-full px-4 py-1 font-space-mono text-[11px] tracking-[0.14em] transition-colors duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#94CAF2]',
                          selected ? 'font-medium text-[#071122]' : 'text-white/82 hover:text-white'
                        )}
                      >
                        {selected && (
                          <motion.span
                            layoutId="pricing-currency-pill"
                            transition={{ type: 'spring', stiffness: 360, damping: 30 }}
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
              <span className="sr-only" aria-live="polite">
                Primary currency set to {primaryCurrency}
              </span>

              <p className="hidden items-center gap-1.5 font-space-mono text-[11px] tracking-[0.14em] uppercase text-[#74B1E2] sm:inline-flex">
                <span>Four transparent tiers</span>
                <ArrowDownRight className="h-3.5 w-3.5" aria-hidden="true" />
              </p>
            </div>
          </Reveal>
        </div>

        {/* Aligned Cards Grid across Mobile (1), Tablet (2), Desktop (4) */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-6 xl:grid-cols-4 xl:gap-5">
          {plans.map((plan, index) => (
            <PricingCard
              key={plan.name}
              plan={plan}
              index={index}
              primaryCurrency={primaryCurrency}
              onSelect={(tierId) => onSelectPackage?.('Pricing', tierId)}
            />
          ))}
        </div>

        {/* Structured Terms & Custom Quote Bar */}
        <Reveal delay={0.16}>
          <div className="apple-liquid-glass mt-8 rounded-[24px] p-6 sm:mt-10 sm:rounded-[28px] sm:p-8">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:items-center md:gap-8">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-3 md:col-span-9 md:gap-6">
                {TERMS.map((term) => (
                  <div key={term.num} className="space-y-1.5">
                    <span className="font-space-mono text-[11px] tracking-[0.16em] uppercase text-[#94CAF2] tabular-nums">
                      {term.num}
                    </span>
                    <h3 className="font-body text-[14.5px] font-medium text-white">
                      {term.title}
                    </h3>
                    <p className="font-body text-[13.5px] leading-relaxed text-white/78">
                      {term.detail}
                    </p>
                  </div>
                ))}
              </div>

              <div className="flex flex-col items-start gap-2 border-t border-white/12 pt-5 md:col-span-3 md:items-end md:border-t-0 md:border-l md:pt-0 md:pl-8">
                <p className="font-body text-[13px] text-white/75 md:text-right">
                  Need something tailored?
                </p>
                <button
                  type="button"
                  onClick={() => onSelectPackage?.('Pricing')}
                  className="apple-liquid-pill group inline-flex min-h-[44px] items-center gap-2 rounded-full px-5 py-2 font-body text-[13.5px] font-medium text-white transition-transform hover:scale-[1.02] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <span>Ask for a custom quote</span>
                  <ArrowUpRight
                    className="h-4 w-4 text-[#74B1E2] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default PricingSection;
