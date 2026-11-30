import { ArrowUpRight } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import type { EnquiryTopic } from './Navbar';

interface HeroSectionProps {
  onOpenEnquiry: (topic?: EnquiryTopic) => void;
  entranceDone?: boolean;
}

const EASE = [0.16, 1, 0.3, 1] as const;

export function HeroSection({ onOpenEnquiry, entranceDone = true }: HeroSectionProps) {
  const prefersReducedMotion = !!useReducedMotion();
  const ready = entranceDone || prefersReducedMotion;

  return (
    <section
      id="top"
      tabIndex={-1}
      aria-label="Studio Introduction"
      className="ll-container relative z-10 flex min-h-0 flex-1 flex-col justify-between pt-8 pb-6 sm:pt-12 sm:pb-10 lg:pt-14 lg:pb-12 [@media(max-height:600px)]:pt-4 [@media(max-height:600px)]:pb-4 focus:outline-none"
    >
      {/* Top / Center Focal Statement */}
      <div className="my-auto flex w-full flex-col items-center py-4 text-center sm:py-8">
        <motion.p
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
          transition={{ duration: 0.75, delay: 0.05, ease: EASE }}
          className="ll-hero-text-shadow mb-5 flex items-center justify-center gap-3.5 font-space-mono text-[10.5px] font-normal tracking-[0.2em] uppercase text-[#74B1E2] sm:mb-7 sm:text-[11px]"
        >
          <motion.span
            aria-hidden="true"
            initial={prefersReducedMotion ? false : { scaleX: 0 }}
            animate={ready ? { scaleX: 1 } : { scaleX: 0 }}
            transition={{ duration: 0.85, delay: 0.18, ease: EASE }}
            className="hidden h-px w-10 origin-right bg-gradient-to-r from-transparent to-[#74B1E2]/80 sm:inline-block"
          />
          <span>Ahmedabad · Designing Worldwide</span>
          <motion.span
            aria-hidden="true"
            initial={prefersReducedMotion ? false : { scaleX: 0 }}
            animate={ready ? { scaleX: 1 } : { scaleX: 0 }}
            transition={{ duration: 0.85, delay: 0.18, ease: EASE }}
            className="hidden h-px w-10 origin-left bg-gradient-to-l from-transparent to-[#74B1E2]/80 sm:inline-block"
          />
        </motion.p>

        <h1 className="flex max-w-[1160px] flex-col items-center font-heading text-[clamp(2.65rem,min(6vw,7.4dvh),5.4rem)] font-normal leading-[0.9] tracking-[-0.01em] text-[#FBF9F5] [text-wrap:balance] md:leading-[0.82] md:tracking-[0.025em] lg:leading-[0.78] lg:tracking-[0.035em]">
          <motion.span
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.8, delay: 0.12, ease: EASE }}
            className="ll-hero-text-shadow"
          >
            Websites shaped with
          </motion.span>
          <motion.span
            initial={prefersReducedMotion ? false : { opacity: 0, y: 22, scale: 0.96 }}
            animate={ready ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 22, scale: 0.96 }}
            transition={{ duration: 0.95, delay: 0.22, ease: EASE }}
            className="ll-script-shimmer -my-1 inline-block px-6 py-1.5 font-script text-[clamp(4rem,min(9.6vw,12.2dvh),8.35rem)] font-normal leading-[0.82] tracking-[0.01em] sm:-my-1.5 sm:px-10 md:py-2 lg:leading-[0.78]"
          >
            editorial clarity
          </motion.span>
          <motion.span
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.8, delay: 0.32, ease: EASE }}
            className="ll-hero-text-shadow text-[#FBF9F5]/92"
          >
            and quiet precision.
          </motion.span>
        </h1>

        <motion.p
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
          transition={{ duration: 0.78, delay: 0.4, ease: EASE }}
          className="ll-hero-text-shadow mt-5 max-w-[48ch] font-body text-[15px] font-normal leading-[1.68] text-white/82 sm:mt-7 sm:text-[17px] [@media(max-height:540px)]:mt-3"
        >
          We design and build custom websites, online shops, and focused web tools for ambitious
          founders and growing teams.
        </motion.p>

        {/* Primary CTA Pair */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
          animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
          transition={{ duration: 0.78, delay: 0.5, ease: EASE }}
          className="mt-7 flex w-full max-w-md flex-col items-stretch justify-center gap-3 sm:mt-9 sm:w-auto sm:max-w-none sm:flex-row sm:items-center sm:gap-4 [@media(max-height:540px)]:mt-4"
        >
          <motion.button
            type="button"
            whileHover={prefersReducedMotion ? undefined : { scale: 1.03, y: -1 }}
            whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 420, damping: 28 }}
            onClick={() => onOpenEnquiry('General')}
            className="group relative flex min-h-[48px] items-center justify-center gap-2.5 overflow-hidden rounded-full bg-[#F0F6FF] px-7 py-2.5 font-body text-[14px] font-medium text-[#071122] shadow-[0_10px_24px_rgba(0,0,0,0.85),inset_0_0_14px_rgba(116,177,226,0.3)] transition-colors duration-200 hover:bg-white whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black"
          >
            {!prefersReducedMotion && ready && (
              <motion.span
                aria-hidden="true"
                animate={{ x: ['-150%', '260%'] }}
                transition={{ duration: 2.6, repeat: Infinity, repeatDelay: 2.2, ease: EASE }}
                className="pointer-events-none absolute inset-y-0 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-[#74B1E2]/20 to-transparent"
              />
            )}
            <span className="relative z-10">Book a Discovery Call</span>
            <ArrowUpRight
              className="relative z-10 h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </motion.button>

          <motion.button
            type="button"
            whileHover={prefersReducedMotion ? undefined : { scale: 1.03, y: -1 }}
            whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 420, damping: 28 }}
            onClick={() =>
              document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' })
            }
            className="apple-liquid-pill group flex min-h-[48px] items-center justify-center gap-2.5 rounded-full px-7 py-2.5 font-body text-[14px] font-medium text-white whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black"
          >
            <span>See Pricing</span>
            <ArrowUpRight
              className="h-4 w-4 text-[#74B1E2] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white"
              aria-hidden="true"
            />
          </motion.button>
        </motion.div>
      </div>

      {/* Bottom Architectural Studio Rail */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
        animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
        transition={{ duration: 0.78, delay: 0.62, ease: EASE }}
        className="relative mt-4 grid grid-cols-1 items-center gap-4 pt-5 sm:grid-cols-3 sm:gap-6 sm:pt-6 [@media(max-height:620px)]:hidden"
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#74B1E2]/45 to-transparent"
        />

        {/* Left: Core Deliverables */}
        <div className="ll-hero-text-shadow flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 font-space-mono text-[10.5px] tracking-[0.12em] uppercase text-white/75 sm:justify-start">
          <span>One-Page Sites</span>
          <span aria-hidden="true" className="text-[#74B1E2]">
            ·
          </span>
          <span>Business</span>
          <span aria-hidden="true" className="text-[#74B1E2]">
            ·
          </span>
          <span>Shops</span>
        </div>

        {/* Center: Scroll Prompt */}
        <div className="flex justify-center">
          <button
            type="button"
            onClick={() => document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' })}
            className="ll-hero-text-shadow group inline-flex min-h-[44px] items-center gap-2.5 rounded-full px-4 font-space-mono text-[10.5px] tracking-[0.2em] uppercase text-white/65 transition-colors hover:text-[#74B1E2] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <span>Explore Work</span>
            <span
              aria-hidden="true"
              className="relative h-5 w-px overflow-hidden bg-white/15"
            >
              {!prefersReducedMotion ? (
                <motion.span
                  animate={{ y: ['-100%', '220%'] }}
                  transition={{ duration: 1.9, repeat: Infinity, ease: 'easeInOut' }}
                  className="block h-1/2 w-full bg-gradient-to-b from-transparent via-[#74B1E2] to-transparent"
                />
              ) : (
                <span className="block h-full w-full bg-[#74B1E2]" />
              )}
            </span>
          </button>
        </div>

        {/* Right: Clear Starting Price */}
        <div className="ll-hero-text-shadow hidden items-center justify-end font-space-mono text-[10.5px] tracking-[0.12em] uppercase tabular-nums sm:flex">
          <span className="text-white/65 mr-2">Starting at</span>
          <span className="font-medium text-[#74B1E2]">$249 / ₹19,999</span>
        </div>
      </motion.div>
    </section>
  );
}
