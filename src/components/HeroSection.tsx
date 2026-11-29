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
      className="relative z-10 mx-auto flex min-h-0 w-full max-w-[1440px] flex-1 flex-col items-center justify-center px-5 pt-6 pb-8 text-center sm:px-8 sm:py-10 lg:px-14 [@media(max-height:580px)]:py-3 focus:outline-none"
    >
      <div className="relative z-10 flex w-full max-w-[960px] flex-col items-center">
        <div
          aria-hidden="true"
          className="ll-ambient-bloom pointer-events-none absolute -top-12 left-1/2 -z-10 h-[320px] w-[min(92vw,760px)] -translate-x-1/2 blur-2xl"
        />
        {/* Quiet Architectural Studio Eyebrow with Expanding Hairlines */}
        <motion.p
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
          transition={{ duration: 0.75, delay: 0.05, ease: EASE }}
          className="ll-hero-text-shadow mb-5 flex items-center justify-center gap-3.5 font-space-mono text-[10.5px] font-normal tracking-[0.22em] uppercase text-[#74B1E2] sm:mb-6 sm:text-[11px]"
        >
          <motion.span
            aria-hidden="true"
            initial={prefersReducedMotion ? false : { scaleX: 0 }}
            animate={ready ? { scaleX: 1 } : { scaleX: 0 }}
            transition={{ duration: 0.85, delay: 0.18, ease: EASE }}
            className="hidden h-px w-8 origin-right bg-gradient-to-r from-transparent to-[#74B1E2]/80 sm:inline-block"
          />
          <span>Ahmedabad, India · Working with clients worldwide</span>
          <motion.span
            aria-hidden="true"
            initial={prefersReducedMotion ? false : { scaleX: 0 }}
            animate={ready ? { scaleX: 1 } : { scaleX: 0 }}
            transition={{ duration: 0.85, delay: 0.18, ease: EASE }}
            className="hidden h-px w-8 origin-left bg-gradient-to-l from-transparent to-[#74B1E2]/80 sm:inline-block"
          />
        </motion.p>

        {/* Centered Editorial Headline with Calligraphic Script Focal Phrase */}
        <h1 className="flex flex-col items-center font-heading text-[clamp(2.4rem,min(5vw,6.9dvh),4.9rem)] font-normal leading-[0.94] tracking-[-0.022em] text-[#F5F8FF] [text-wrap:balance]">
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
            className="ll-script-shimmer -my-0.5 inline-block px-6 py-2.5 font-script text-[clamp(3.8rem,min(8.8vw,11.6dvh),7.75rem)] font-normal leading-[0.86] tracking-[0.01em] sm:-my-1 sm:px-10"
          >
            editorial clarity
          </motion.span>
          <motion.span
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.8, delay: 0.32, ease: EASE }}
            className="ll-hero-text-shadow text-[#F5F8FF]/92"
          >
            and quiet precision.
          </motion.span>
        </h1>

        {/* Refined Studio Descriptor */}
        <motion.p
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
          transition={{ duration: 0.78, delay: 0.4, ease: EASE }}
          className="ll-hero-text-shadow mt-5 max-w-[46ch] font-body text-[15px] font-normal leading-[1.68] tracking-[0.005em] text-white/80 sm:mt-6 sm:text-[16.5px] [@media(max-height:540px)]:mt-3"
        >
          We design and build thoughtful websites, online shops, and custom web tools for small
          teams and growing brands.
        </motion.p>

        {/* Airy Editorial Capabilities Strip (animated outward hairline top/bottom) */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
          transition={{ duration: 0.75, delay: 0.48, ease: EASE }}
          className="ll-hero-text-shadow relative mt-7 w-full max-w-[720px] py-3 sm:mt-8 [@media(max-height:540px)]:mt-4"
        >
          <motion.span
            aria-hidden="true"
            initial={prefersReducedMotion ? false : { scaleX: 0 }}
            animate={ready ? { scaleX: 1 } : { scaleX: 0 }}
            transition={{ duration: 0.95, delay: 0.52, ease: EASE }}
            className="pointer-events-none absolute inset-x-0 top-0 h-px origin-center bg-gradient-to-r from-transparent via-[#74B1E2]/42 to-transparent"
          />
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 px-2 font-space-mono text-[10.5px] tracking-[0.14em] text-white/75 tabular-nums sm:gap-x-5 sm:text-[11px]">
            <span>One-Page Sites</span>
            <span aria-hidden="true" className="text-[#74B1E2]/75">
              ·
            </span>
            <span>Business Websites</span>
            <span aria-hidden="true" className="hidden text-[#74B1E2]/75 sm:inline">
              ·
            </span>
            <span>Online Shops</span>
            <span aria-hidden="true" className="text-[#74B1E2]/75">
              ·
            </span>
            <span className="font-medium text-[#74B1E2] drop-shadow-[0_0_12px_rgba(116,177,226,0.38)]">From $249 / ₹19,999</span>
          </div>
          <motion.span
            aria-hidden="true"
            initial={prefersReducedMotion ? false : { scaleX: 0 }}
            animate={ready ? { scaleX: 1 } : { scaleX: 0 }}
            transition={{ duration: 0.95, delay: 0.56, ease: EASE }}
            className="pointer-events-none absolute inset-x-0 bottom-0 h-px origin-center bg-gradient-to-r from-transparent via-[#74B1E2]/42 to-transparent"
          />
        </motion.div>

        {/* Centered CTA Pair — luminous alabaster primary CTA with specular sweep + obsidian liquid-glass secondary */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
          animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
          transition={{ duration: 0.78, delay: 0.56, ease: EASE }}
          className="mt-8 flex flex-wrap items-center justify-center gap-3.5 sm:mt-9 sm:gap-4 [@media(max-height:540px)]:mt-4"
        >
          <motion.button
            type="button"
            whileHover={prefersReducedMotion ? undefined : { scale: 1.03, y: -1 }}
            whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 420, damping: 28 }}
            onClick={() => onOpenEnquiry('General')}
            className="group relative flex min-h-[48px] items-center gap-2.5 overflow-hidden rounded-full bg-[#F0F6FF] px-7 py-2.5 font-body text-[14px] font-medium text-[#071122] ring-1 ring-[#DCE9F9]/75 shadow-[0_14px_40px_rgba(0,0,0,0.68),0_0_32px_rgba(116,177,226,0.44)] transition-colors duration-200 hover:bg-white whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black"
          >
            {!prefersReducedMotion && ready && (
              <motion.span
                aria-hidden="true"
                animate={{ x: ['-150%', '260%'] }}
                transition={{ duration: 2.6, repeat: Infinity, repeatDelay: 2.2, ease: EASE }}
                className="pointer-events-none absolute inset-y-0 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-[#74B1E2]/20 to-transparent"
              />
            )}
            <span className="relative z-10">Book a Call</span>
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
            className="apple-liquid-pill group flex min-h-[48px] items-center gap-2.5 rounded-full px-7 py-2.5 font-body text-[14px] font-medium text-white whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black"
          >
            <span>See Pricing</span>
            <ArrowUpRight
              className="h-4 w-4 text-[#74B1E2] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white"
              aria-hidden="true"
            />
          </motion.button>
        </motion.div>

        {/* Quiet Editorial Scroll Stem with Traveling Blue Pulse */}
        <motion.button
          type="button"
          initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
          animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
          transition={{ duration: 0.78, delay: 0.68, ease: EASE }}
          onClick={() => document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' })}
          className="ll-hero-text-shadow group mt-7 inline-flex min-h-[44px] flex-col items-center gap-2 rounded-full px-4 font-space-mono text-[10px] tracking-[0.22em] uppercase text-white/60 transition-colors hover:text-[#74B1E2] cursor-pointer sm:mt-9 [@media(max-height:660px)]:hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          <span>See our work</span>
          <span
            aria-hidden="true"
            className="relative h-7 w-px overflow-hidden bg-white/[0.12] transition-all duration-300 group-hover:h-9"
          >
            {!prefersReducedMotion ? (
              <motion.span
                animate={{ y: ['-100%', '220%'] }}
                transition={{ duration: 1.9, repeat: Infinity, ease: 'easeInOut' }}
                className="block h-1/2 w-full bg-gradient-to-b from-transparent via-[#74B1E2] to-transparent"
              />
            ) : (
              <span className="block h-full w-full bg-gradient-to-b from-[#74B1E2]/75 to-transparent" />
            )}
          </span>
        </motion.button>
      </div>
    </section>
  );
}
