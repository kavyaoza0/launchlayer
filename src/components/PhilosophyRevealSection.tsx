import { Fragment, useEffect, useRef, type PointerEvent } from 'react';
import { motion, useReducedMotion } from 'motion/react';

const STATEMENT =
  "We don't just put pages online. We shape how people feel when they meet your work, remember your name, and reach out.";

const STATEMENT_WORDS = STATEMENT.split(' ');
const EMPHASIS_INDICES = new Set([8, 9, 10, 16, 17, 18]); // "how people feel" & "remember your name,"
const BASE_OPACITY = 0.28;
const EASE = [0.16, 1, 0.3, 1] as const;

export function PhilosophyRevealSection() {
  const prefersReducedMotion = !!useReducedMotion();
  const sectionRef = useRef<HTMLElement | null>(null);
  const wordRefs = useRef<(HTMLSpanElement | null)[]>([]);

  const handleGlassPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || e.pointerType === 'touch') return;
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--px', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--py', `${e.clientY - rect.top}px`);
  };

  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let prefersReduced = motionQuery.matches;
    let rafId = 0;

    const applyReducedMotion = () => {
      for (let i = 0; i < STATEMENT_WORDS.length; i++) {
        const el = wordRefs.current[i];
        if (el) {
          el.style.opacity = '1';
        }
      }
    };

    const updateWords = () => {
      rafId = 0;
      if (prefersReduced) {
        applyReducedMotion();
        return;
      }

      const section = sectionRef.current;
      if (!section) return;

      const rect = section.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      if (rect.bottom < -80 || rect.top > vh + 80) return;

      // Illuminate smoothly as the section scrolls from lower viewport into reading center
      const startTop = vh * 0.82;
      const endTop = vh * 0.18;
      const rawProgress = (startTop - rect.top) / Math.max(startTop - endTop, 1);
      const progress = Math.max(0, Math.min(1, rawProgress));

      const total = STATEMENT_WORDS.length;
      const windowSpan = 0.24;

      for (let i = 0; i < total; i++) {
        const el = wordRefs.current[i];
        if (!el) continue;

        const wordStart = (i / Math.max(total - 1, 1)) * (1 - windowSpan);
        const localT = Math.max(0, Math.min(1, (progress - wordStart) / windowSpan));
        const smoothT = localT * localT * (3 - 2 * localT);
        const opacity = BASE_OPACITY + (1 - BASE_OPACITY) * smoothT;

        el.style.opacity = opacity.toFixed(3);
      }
    };

    const scheduleUpdate = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateWords);
      }
    };

    const handleMotionChange = (e: MediaQueryListEvent) => {
      prefersReduced = e.matches;
      if (prefersReduced) {
        applyReducedMotion();
      } else {
        scheduleUpdate();
      }
    };

    updateWords();

    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });
    motionQuery.addEventListener('change', handleMotionChange);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      motionQuery.removeEventListener('change', handleMotionChange);
    };
  }, []);

  return (
    <section
      id="studio"
      ref={sectionRef}
      aria-labelledby="philosophy-heading"
      className="ll-section-seam relative w-full bg-black py-20 text-white sm:py-28 md:py-36"
    >
      <div
        aria-hidden="true"
        className="ll-ambient-bloom pointer-events-none absolute left-1/2 top-1/2 h-[72%] w-[min(94vw,1120px)] -translate-x-1/2 -translate-y-1/2 blur-3xl"
      />
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-14">
        <div
          onPointerMove={handleGlassPointerMove}
          className="apple-liquid-glass group/philo relative rounded-[32px] p-6 sm:p-10 lg:p-14"
        >
          {!prefersReducedMotion && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover/philo:opacity-100"
              style={{
                background:
                  'radial-gradient(460px circle at var(--px, 50%) var(--py, 40%), rgba(116,177,226,0.12), transparent 65%)',
              }}
            />
          )}
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
            {/* Left Editorial Sidebar Index */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.8, ease: EASE }}
              className="relative flex flex-col justify-between pb-6 lg:col-span-3 lg:pr-8 lg:pb-0"
            >
              <div>
                <span className="ll-remarkable-text block font-heading text-[2.5rem] italic leading-none">
                  01
                </span>
                <p className="mt-3 font-space-mono text-[10.5px] font-normal tracking-[0.22em] uppercase text-[#74B1E2]">
                  Studio Belief
                </p>
                <motion.span
                  aria-hidden="true"
                  initial={prefersReducedMotion ? false : { scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.85, delay: 0.15, ease: EASE }}
                  className="mt-4 block h-px w-10 origin-left bg-gradient-to-r from-[#74B1E2]/90 to-transparent"
                />
              </div>

              <p className="mt-6 hidden font-body text-[13.5px] leading-relaxed text-white/65 lg:block">
                Calm craft, clear language, and websites made to last.
              </p>

              {/* Subtle gradient edge instead of hard box rule */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-[#74B1E2]/35 via-white/10 to-transparent lg:inset-x-auto lg:inset-y-0 lg:right-0 lg:h-auto lg:w-px lg:bg-gradient-to-b lg:from-transparent lg:via-[#74B1E2]/30 lg:to-transparent"
              />
            </motion.div>

          {/* Right Monumental Statement */}
          <div className="lg:col-span-9 lg:pl-2">
            <h2
              id="philosophy-heading"
              className="font-heading text-[clamp(2rem,min(4.7vw,6.5dvh),4.35rem)] font-normal leading-[1.08] tracking-[-0.015em] text-[#F5F8FF] [text-wrap:balance]"
            >
              <span className="sr-only">{STATEMENT}</span>
              <span aria-hidden="true">
                {STATEMENT_WORDS.map((word, index) => (
                  <Fragment key={`${word}-${index}`}>
                    <span
                      ref={(el) => {
                        wordRefs.current[index] = el;
                      }}
                      style={{
                        opacity: BASE_OPACITY,
                        transition: 'opacity 220ms cubic-bezier(0.16, 1, 0.3, 1)',
                      }}
                      className={`will-change-[opacity] ${
                        EMPHASIS_INDICES.has(index) ? 'll-remarkable-text italic' : ''
                      }`}
                    >
                      {word}
                    </span>
                    {index < STATEMENT_WORDS.length - 1 ? ' ' : null}
                  </Fragment>
                ))}
              </span>
            </h2>

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.75, delay: 0.12, ease: EASE }}
              className="relative mt-10 flex w-full flex-wrap items-center justify-between gap-3 pt-5 md:mt-14 md:pt-6"
            >
              <motion.span
                aria-hidden="true"
                initial={prefersReducedMotion ? false : { scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.9, delay: 0.1, ease: EASE }}
                className="pointer-events-none absolute inset-x-0 top-0 h-px origin-left bg-gradient-to-r from-[#74B1E2]/35 via-white/10 to-transparent"
              />
              <p className="font-space-mono text-[10.5px] font-normal tracking-[0.18em] uppercase text-white/65 sm:text-[11px]">
                Tesselo <span className="mx-1.5 text-[#74B1E2]/85">·</span> Based in Ahmedabad{' '}
                <span className="mx-1.5 text-[#74B1E2]/85">·</span> Working worldwide
              </p>
              <span aria-hidden="true" className="ll-remarkable-text hidden font-heading text-[20px] italic sm:inline">
                Crafted for real people
              </span>
            </motion.div>
          </div>
          </div>
        </div>
      </div>
    </section>
  );
}
