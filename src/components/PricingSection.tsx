import type { PointerEvent, ReactNode } from 'react';
import { useRef, useState } from 'react';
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
    usd: '$599',
    inr: '₹44,999',
    description:
      'A complete multi-page website that explains what you do clearly, builds trust, and makes it easy for people to reach out.',
    features: [
      { text: 'Multiple custom pages', included: true },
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
    usd: '$1,199',
    inr: '₹89,999',
    description:
      'A standout custom website with real personality, refined lettering, and smooth details people actually remember.',
    features: [
      { text: 'Designed from a blank page', included: true },
      { text: 'Handcrafted interactions', included: true },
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
    usd: '$2,000+',
    inr: '₹1,50,000+',
    description:
      'A custom website or online shop built from scratch when you need extra features, custom tools, or a bigger launch.',
    features: [
      { text: 'Custom page structure', included: true },
      { text: 'Special features & tools', included: true },
      { text: 'Custom motion & polish', included: true },
      { text: 'Connects with your tools', included: true },
      { text: 'Built around your goals', included: true },
    ],
    cta: 'Talk about your project',
  },
];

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

const PRINT_GRAIN_BG = `url("data:image/svg+xml,%3Csvg viewBox='0 0 180 180' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.88' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.85'/%3E%3C/svg%3E")`;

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
  const [spot, setSpot] = useState({ x: -500, y: -500 });
  const shouldReduceMotion = !!useReducedMotion();

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (shouldReduceMotion || e.pointerType === 'touch') return;
    const rect = e.currentTarget.getBoundingClientRect();
    setSpot({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <motion.div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      initial={shouldReduceMotion ? false : { opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: shouldReduceMotion ? 0 : 0.78, delay: shouldReduceMotion ? 0 : index * 0.08, ease }}
      whileHover={
        shouldReduceMotion
          ? undefined
          : {
              y: -6,
              scale: 1.018,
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
        'apple-liquid-glass group relative flex h-full flex-col overflow-hidden rounded-[28px] p-6 will-change-transform transition-[background-color,box-shadow] duration-300 sm:p-7',
        plan.featured
          ? 'shadow-[0_28px_72px_rgba(0,0,0,0.92),0_0_52px_rgba(116,177,226,0.36)] hover:shadow-[0_36px_86px_rgba(0,0,0,0.96),0_0_64px_rgba(116,177,226,0.46)]'
          : 'shadow-[0_22px_56px_rgba(0,0,0,0.88),0_0_26px_rgba(116,177,226,0.16)] hover:shadow-[0_30px_72px_rgba(0,0,0,0.94),0_0_40px_rgba(116,177,226,0.28)]'
      )}
    >
      {/* Editorial Print Paper Micro-Grain */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.025] mix-blend-overlay transition-opacity duration-500 group-hover:opacity-[0.06]"
        style={{ backgroundImage: PRINT_GRAIN_BG }}
      />

      {/* Soft Editorial Light-Leak Wash */}
      <div
        aria-hidden="true"
        className={cn(
          'pointer-events-none absolute inset-0 transition-opacity duration-500 ease-out',
          plan.featured ? 'opacity-45 group-hover:opacity-100' : 'opacity-20 group-hover:opacity-100'
        )}
        style={{
          background:
            'radial-gradient(125% 85% at 96% -8%, rgba(116, 177, 226, 0.18) 0%, rgba(116, 177, 226, 0.06) 38%, transparent 66%), radial-gradient(95% 75% at 6% 106%, rgba(220, 233, 249, 0.1) 0%, transparent 58%), linear-gradient(128deg, rgba(255,255,255,0.065) 0%, transparent 32%, transparent 72%, rgba(116,177,226,0.06) 100%)',
        }}
      />

      {/* Top Foil Edge Hairline Illumination */}
      <span
        aria-hidden="true"
        className={cn(
          'pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent to-transparent transition-opacity duration-500',
          plan.featured
            ? 'via-[#74B1E2] opacity-90 group-hover:opacity-100'
            : 'via-[#74B1E2]/55 opacity-50 group-hover:via-[#74B1E2]/90 group-hover:opacity-100'
        )}
      />

      {/* Pointer-Follow Local Light Wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-400 group-hover:opacity-100"
        style={{
          background: `radial-gradient(360px circle at ${spot.x}px ${spot.y}px, rgba(116,177,226,0.14), transparent 64%)`,
        }}
      />

      <div className="relative flex flex-1 flex-col">
        <div className="flex items-center justify-between gap-2">
          <span
            className={cn(
              'font-heading text-[1.25rem] italic leading-none tabular-nums transition-colors duration-300',
              plan.featured ? 'll-remarkable-text' : 'text-white/60 group-hover:text-[#74B1E2]'
            )}
          >
            {plan.number}
          </span>
          {plan.featured && plan.badge ? (
            <span className="ll-remarkable-text font-space-mono text-[10px] font-medium tracking-[0.16em] uppercase">
              {plan.badge}
            </span>
          ) : (
            <span
              className={cn(
                'h-px w-8 origin-right transition-all duration-300 ease-out group-hover:w-14',
                'bg-gradient-to-l from-[#74B1E2]/45 to-transparent group-hover:from-[#74B1E2]/90'
              )}
            />
          )}
        </div>

        <div className="mt-6">
          <p className="font-body text-[13px] font-normal tracking-[0.01em] text-white/75 transition-colors duration-300 group-hover:text-white/90">
            {plan.subtitle}
          </p>
          <h3
            className={cn(
              'mt-1.5 font-heading text-3xl tracking-tight transition-transform duration-300 ease-out group-hover:translate-x-0.5 lg:text-[2.15rem] xl:text-[2.35rem]',
              plan.featured ? 'll-remarkable-text' : 'text-[#F5F8FF]'
            )}
          >
            {plan.name}
          </h3>
        </div>

        <div className="relative mt-6 pt-5">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-[#74B1E2]/40 via-white/14 to-transparent transition-opacity duration-300 group-hover:from-[#74B1E2]/70"
          />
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
                  'font-body text-[2.25rem] font-light leading-none tracking-[-0.04em] tabular-nums xl:text-[2.55rem]',
                  plan.featured ? 'll-remarkable-text' : 'text-white'
                )}
              >
                {primaryCurrency === 'USD' ? plan.usd : plan.inr}
              </span>
              <span
                className={cn(
                  'font-body text-sm font-medium tabular-nums transition-colors duration-300',
                  plan.featured ? 'text-white/90' : 'text-white/75 group-hover:text-white/90'
                )}
              >
                {primaryCurrency === 'USD' ? plan.inr : plan.usd}
              </span>
            </motion.div>
          </AnimatePresence>
          <p className="mt-2 font-space-mono text-[11px] tracking-[0.12em] uppercase text-white/75">
            Starting price · One-time fee
          </p>
        </div>

        <p className="mt-4 min-h-[72px] font-body text-[14px] font-normal leading-[1.6] text-white/85">
          {plan.description}
        </p>

        <button
          type="button"
          onClick={() => onSelect?.(plan.name.toLowerCase())}
          aria-label={`${plan.cta} — ${plan.name} website starting at ${plan.usd} or ${plan.inr}`}
          className={cn(
            'group/btn relative mt-6 flex min-h-[46px] w-full cursor-pointer items-center justify-between overflow-hidden rounded-full px-5 font-body text-[13.5px] font-medium tracking-[0.01em] transition-all duration-300 active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black',
            plan.featured
              ? 'bg-[#F0F6FF] text-[#071122] hover:bg-white shadow-[0_10px_30px_rgba(116,177,226,0.34)] group-hover:shadow-[0_12px_36px_rgba(116,177,226,0.48)]'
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

      <div className="relative mt-7 pt-5">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-[#74B1E2]/40 via-white/14 to-transparent transition-opacity duration-300 group-hover:from-[#74B1E2]/70"
        />
        <p className="mb-3.5 font-space-mono text-[11px] tracking-[0.15em] uppercase text-white/75">
          What&apos;s included
        </p>
        <ul className="space-y-3">
          {plan.features.map((feature, idx) => (
            <li
              key={feature.text}
              style={shouldReduceMotion ? undefined : { transitionDelay: `${idx * 28}ms` }}
              className={cn(
                'flex items-start gap-3 font-body text-[13px] font-normal leading-5 transition-[transform,color] duration-300 ease-out group-hover:translate-x-0.5',
                feature.included ? 'text-white/90 group-hover:text-white' : 'text-white/60'
              )}
            >
              <span
                aria-hidden="true"
                style={shouldReduceMotion ? undefined : { transitionDelay: `${idx * 28}ms` }}
                className={cn(
                  'mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border transition-colors duration-300',
                  feature.included
                    ? plan.featured
                      ? 'border-[#74B1E2]/85 text-[#74B1E2] group-hover:border-[#74B1E2] group-hover:bg-[#74B1E2]/14'
                      : 'border-[#74B1E2]/50 text-[#74B1E2] group-hover:border-[#74B1E2]/90 group-hover:bg-[#74B1E2]/12'
                    : 'border-white/25 text-white/60'
                )}
              >
                {feature.included ? <Check className="h-2.5 w-2.5 stroke-[2.5]" /> : '–'}
              </span>
              <span>{feature.text}</span>
            </li>
          ))}
        </ul>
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
      className="ll-section-seam relative w-full overflow-hidden bg-black py-14 text-white sm:py-20 md:py-24"
    >
      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        <div className="mb-10 flex flex-col justify-between gap-5 sm:mb-12 md:mb-14 md:flex-row md:items-end">
          <div className="w-full max-w-2xl">
            <Reveal>
              <div className="mb-4 flex items-center justify-between gap-3 font-space-mono text-[11px] tracking-[0.18em] uppercase text-[#74B1E2] md:justify-start">
                <span className="flex items-center gap-3">
                  <span aria-hidden="true" className="hidden h-px w-8 bg-gradient-to-r from-[#74B1E2]/85 to-transparent md:inline-block" />
                  Pricing · One-time projects
                </span>
                <span className="md:hidden text-[#74B1E2]">Fixed price</span>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <h2
                id="pricing-heading"
                className="font-heading text-[clamp(2.25rem,min(4.7vw,6.9dvh),4.4rem)] font-normal leading-[0.95] tracking-tight text-[#F5F8FF]"
              >
                Honest work.
                <br />
                <span className="ll-remarkable-text italic">Clear pricing.</span>
              </h2>
            </Reveal>
          </div>

          <Reveal delay={0.16} className="max-w-sm">
            <p className="font-body text-[14.5px] font-normal leading-7 text-white/85">
              No hidden fees or confusing bundles—just straightforward starting prices for a website
              people enjoy using.
            </p>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <LayoutGroup id="pricing-currency">
                <div
                  role="group"
                  aria-label="Primary display currency"
                  className="apple-liquid-pill inline-flex items-center p-1"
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
                          'relative z-10 min-h-[34px] rounded-full px-3.5 py-1 font-space-mono text-[11px] tracking-[0.14em] transition-colors duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white',
                          selected ? 'text-[#071122] font-medium' : 'text-white/75 hover:text-white'
                        )}
                      >
                        {selected && (
                          <motion.span
                            layoutId="pricing-currency-pill"
                            transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                            aria-hidden="true"
                            className="absolute inset-0 -z-10 rounded-full bg-[#F0F6FF] shadow-[0_2px_14px_rgba(116,177,226,0.4)]"
                          />
                        )}
                        {curr}
                      </button>
                    );
                  })}
                </div>
              </LayoutGroup>
              <p className="hidden items-center gap-1 font-space-mono text-[11px] tracking-[0.16em] text-[#74B1E2] md:inline-flex">
                <span>Four options</span>
                <ArrowDownRight className="h-3.5 w-3.5" aria-hidden="true" />
              </p>
            </div>
          </Reveal>
        </div>

        <div className="relative">
          <div
            aria-hidden="true"
            className="ll-ambient-bloom pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[86%] w-[min(94vw,1180px)] -translate-x-1/2 -translate-y-1/2 blur-3xl"
          />
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4">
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
        </div>

        <Reveal delay={0.18}>
          <div className="relative mt-9 flex flex-col justify-between gap-4 pt-6 sm:flex-row sm:items-end">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-[#74B1E2]/40 via-white/12 to-transparent"
            />
            <div>
              <p className="font-body text-[13.5px] font-normal text-white/85">
                Every quote is shaped around what you actually need.
              </p>
              <p className="mt-2 max-w-3xl font-body text-[12.5px] font-normal leading-relaxed text-white/75">
                Prices above are starting points for one-time projects. Your exact quote depends on
                how many pages and features you need. Domain names, hosting, and paid third-party
                tools are billed separately.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onSelectPackage?.('Pricing')}
              className="group inline-flex min-h-[44px] shrink-0 items-center gap-1.5 font-space-mono text-[11px] tracking-[0.14em] uppercase text-[#74B1E2] transition-colors hover:text-white cursor-pointer rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <span>Not sure which fits? Ask us</span>
              <ArrowUpRight
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default PricingSection;
