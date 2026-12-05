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
      className="ll-container relative z-10 flex min-h-0 flex-1 flex-col justify-between pt-5 pb-4 sm:pt-12 sm:pb-10 lg:pt-14 lg:pb-12 [@media(max-height:600px)]:pt-4 [@media(max-height:600px)]:pb-4 focus:outline-none"
    >
      {/* Top / Center Focal Statement */}
      <div className="my-auto flex w-full flex-col items-center py-3 text-center sm:py-8">
        <motion.p
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
          transition={{ duration: 0.75, delay: 0.05, ease: EASE }}
          className="ll-hero-text-shadow mb-4 flex items-center justify-center gap-3.5 font-space-mono text-[11px] font-normal tracking-[0.15em] uppercase text-[#94CAF2] sm:mb-7 sm:text-[11.5px] sm:tracking-[0.2em]"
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

        <h1 className="flex max-w-[1160px] flex-col items-center font-heading font-normal text-[#FBF9F5] [text-wrap:balance]">
          <motion.span
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.8, delay: 0.12, ease: EASE }}
            className="ll-hero-text-shadow will-change-[transform,opacity] whitespace-nowrap text-[clamp(1.72rem,8.6vw,3.3rem)] uppercase leading-[0.88] tracking-[-0.035em] [word-spacing:0.06em] sm:whitespace-normal sm:text-[clamp(2.05rem,min(5.6vw,6.9dvh),5rem)]"
          >
            Websites shaped with
          </motion.span>
          <motion.span
            initial={prefersReducedMotion ? false : { opacity: 0, y: 22, scale: 0.96 }}
            animate={ready ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 22, scale: 0.96 }}
            transition={{ duration: 0.95, delay: 0.22, ease: EASE }}
            className="ll-script-shimmer will-change-[transform,opacity] pointer-events-none relative z-10 -mt-[34px] -mb-[30px] inline-block whitespace-nowrap px-2 py-8 font-script text-[clamp(2.4rem,13.6vw,5.2rem)] font-normal leading-[0.94] tracking-[0.01em] sm:-mt-[52px] sm:-mb-[46px] sm:px-12 sm:py-12 sm:text-[clamp(3.85rem,min(9.6vw,12.2dvh),8.35rem)] md:leading-[0.9]"
          >
            editorial clarity
          </motion.span>
          <motion.span
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.8, delay: 0.32, ease: EASE }}
            className="ll-hero-text-shadow will-change-[transform,opacity] whitespace-nowrap text-[clamp(1.42rem,7vw,2.65rem)] uppercase leading-[0.9] tracking-[-0.03em] [word-spacing:0.06em] text-[#FBF9F5]/92 sm:whitespace-normal sm:text-[clamp(1.65rem,min(4.2vw,5.2dvh),3.75rem)]"
          >
            and quiet precision.
          </motion.span>
        </h1>

        <motion.p
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
          transition={{ duration: 0.78, delay: 0.4, ease: EASE }}
          className="ll-hero-text-shadow mt-4 max-w-[34ch] font-body text-[14.5px] font-normal leading-[1.6] text-white/85 sm:mt-7 sm:max-w-[48ch] sm:text-[17px] sm:leading-[1.68] sm:text-white/88 [@media(max-height:540px)]:mt-3"
        >
          We design and build custom websites, online shops, and focused web tools for ambitious
          founders and growing teams.
        </motion.p>

        {/* Primary CTA Pair */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
          animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
          transition={{ duration: 0.78, delay: 0.5, ease: EASE }}
          className="mt-5 flex w-auto flex-row flex-wrap items-center justify-center gap-2.5 sm:mt-9 sm:max-w-none sm:flex-nowrap sm:gap-4 [@media(max-height:540px)]:mt-4"
        >
          <motion.button
            type="button"
            whileHover={prefersReducedMotion ? undefined : { scale: 1.03, y: -1 }}
            whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 420, damping: 28 }}
            onClick={() => onOpenEnquiry('General')}
            className="group relative flex min-h-[44px] items-center justify-center gap-2 overflow-hidden rounded-full bg-[#F0F6FF] px-4.5 py-2 font-body text-[12.5px] font-medium text-[#071122] shadow-[0_10px_24px_rgba(0,0,0,0.85),inset_0_0_14px_rgba(116,177,226,0.3)] transition-colors duration-200 hover:bg-white whitespace-nowrap shrink-0 cursor-pointer sm:min-h-[48px] sm:gap-2.5 sm:px-7 sm:py-2.5 sm:text-[14px] focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black"
          >
            {!prefersReducedMotion && ready && (
              <motion.span
                aria-hidden="true"
                animate={{ x: ['-150%', '260%'] }}
                transition={{ duration: 3.4, repeat: Infinity, repeatDelay: 3.6, ease: EASE }}
                className="pointer-events-none absolute inset-y-0 w-1/2 -skew-x-12 will-change-transform bg-gradient-to-r from-transparent via-[#74B1E2]/14 to-transparent"
              />
            )}
            <span className="relative z-10">Book a Discovery Call</span>
            <ArrowUpRight
              className="relative z-10 h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 sm:h-4 sm:w-4"
              aria-hidden="true"
            />
          </motion.button>

          <motion.button
            type="button"
            whileHover={prefersReducedMotion ? undefined : { scale: 1.03, y: -1 }}
            whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 420, damping: 28 }}
            onClick={() =>
              document
                .getElementById('pricing')
                ?.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' })
            }
            className="apple-liquid-pill group flex min-h-[44px] items-center justify-center gap-2 rounded-full px-4.5 py-2 font-body text-[13px] font-medium text-white whitespace-nowrap shrink-0 cursor-pointer sm:min-h-[48px] sm:gap-2.5 sm:px-7 sm:py-2.5 sm:text-[14px] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#94CAF2] focus-visible:ring-offset-2 focus-visible:ring-offset-black"
          >
            <span>See Pricing</span>
            <ArrowUpRight
              className="h-3.5 w-3.5 text-[#74B1E2] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white sm:h-4 sm:w-4"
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
        className="relative mt-3 grid grid-cols-1 items-center gap-2 pt-3.5 sm:mt-4 sm:grid-cols-3 sm:gap-6 sm:pt-6 [@media(max-height:620px)]:hidden"
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#74B1E2]/45 to-transparent"
        />

        {/* Left: Core Deliverables */}
        <div className="ll-hero-text-shadow flex flex-wrap items-center justify-center gap-x-2 gap-y-1 font-space-mono text-[11px] tracking-[0.11em] uppercase text-white/82 sm:justify-start sm:gap-x-2.5 sm:text-[11px] sm:tracking-[0.12em]">
          <span>One-Page Sites</span>
          <span aria-hidden="true" className="text-[#94CAF2]">
            ·
          </span>
          <span>Business</span>
          <span aria-hidden="true" className="text-[#94CAF2]">
            ·
          </span>
          <span>Shops</span>
        </div>

        {/* Center: Scroll Prompt */}
        <div className="flex justify-center">
          <button
            type="button"
            onClick={() =>
              document
                .getElementById('work')
                ?.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' })
            }
            className="ll-hero-text-shadow group inline-flex min-h-[44px] items-center gap-2 rounded-full px-4 font-space-mono text-[11px] tracking-[0.16em] uppercase text-white/82 transition-colors hover:text-[#94CAF2] cursor-pointer sm:gap-2.5 sm:tracking-[0.2em] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#94CAF2] focus-visible:ring-offset-2 focus-visible:ring-offset-black"
          >
            <span>Explore Work</span>
            <span
              aria-hidden="true"
              className="relative h-5 w-px overflow-hidden bg-white/25"
            >
              {!prefersReducedMotion ? (
                <motion.span
                  animate={{ y: ['-100%', '220%'] }}
                  transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
                  className="block h-1/2 w-full bg-gradient-to-b from-transparent via-[#94CAF2]/90 to-transparent"
                />
              ) : (
                <span className="block h-full w-full bg-[#94CAF2]" />
              )}
            </span>
          </button>
        </div>

        {/* Right: Clear Starting Price */}
        <div className="ll-hero-text-shadow hidden items-center justify-end font-space-mono text-[11px] tracking-[0.12em] uppercase tabular-nums sm:flex">
          <span className="mr-2 text-white/80">Starting at</span>
          <span className="font-medium text-[#94CAF2]">$249 / ₹19,999</span>
        </div>
      </motion.div>
    </section>
  );
}
