import { Fragment, useEffect, useRef, type PointerEvent } from 'react';
import { motion, useReducedMotion } from 'motion/react';

const STATEMENT =
  "We don't just put pages online. We shape how people feel when they meet your work, remember your name, and reach out.";

const STATEMENT_WORDS = STATEMENT.split(' ');
const EMPHASIS_INDICES = new Set([8, 9, 10, 16, 17, 18]); // "how people feel" & "remember your name,"
const BASE_OPACITY = 0.42;
const EASE = [0.16, 1, 0.3, 1] as const;

export function PhilosophyRevealSection() {
  const prefersReducedMotion = !!useReducedMotion();
  const sectionRef = useRef<HTMLElement | null>(null);
  const wordRefs = useRef<(HTMLSpanElement | null)[]>([]);

  const pointerRafRef = useRef(0);
  const pointerPosRef = useRef<{ el: HTMLDivElement; x: number; y: number } | null>(null);

  const handleGlassPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || e.pointerType === 'touch') return;
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    pointerPosRef.current = { el, x: e.clientX - rect.left, y: e.clientY - rect.top };
    if (!pointerRafRef.current) {
      pointerRafRef.current = window.requestAnimationFrame(() => {
        pointerRafRef.current = 0;
        const p = pointerPosRef.current;
        if (!p) return;
        p.el.style.setProperty('--px', `${p.x.toFixed(1)}px`);
        p.el.style.setProperty('--py', `${p.y.toFixed(1)}px`);
      });
    }
  };

  useEffect(() => {
    return () => {
      if (pointerRafRef.current) {
        window.cancelAnimationFrame(pointerRafRef.current);
      }
    };
  }, []);

  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let prefersReduced = motionQuery.matches;
    let rafId = 0;
    let lastNow = performance.now();
    const total = STATEMENT_WORDS.length;
    const currentOpacities = new Float32Array(total).fill(BASE_OPACITY);
    const writtenOpacities = new Float32Array(total).fill(-1);

    const applyReducedMotion = () => {
      for (let i = 0; i < total; i++) {
        const el = wordRefs.current[i];
        if (el && writtenOpacities[i] !== 1) {
          el.style.opacity = '1';
          currentOpacities[i] = 1;
          writtenOpacities[i] = 1;
        }
      }
    };

    const tickWords = (now: number) => {
      rafId = 0;
      if (prefersReduced) {
        applyReducedMotion();
        return;
      }

      const section = sectionRef.current;
      if (!section) return;

      const dtSec = Math.min((now - lastNow) / 1000, 0.05);
      lastNow = now;
      const damp = 1 - Math.exp(-16 * Math.max(dtSec, 0.001));

      const rect = section.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      if (rect.bottom < -120 || rect.top > vh + 120) return;

      // Illuminate smoothly as the section scrolls from lower viewport into reading center
      const startTop = vh * 0.84;
      const endTop = vh * 0.24;
      const rawProgress = (startTop - rect.top) / Math.max(startTop - endTop, 1);
      const progress = Math.max(0, Math.min(1, rawProgress));
      const windowSpan = 0.24;

      let needsNextFrame = false;

      for (let i = 0; i < total; i++) {
        const el = wordRefs.current[i];
        if (!el) continue;

        const wordStart = (i / Math.max(total - 1, 1)) * (1 - windowSpan);
        const localT = Math.max(0, Math.min(1, (progress - wordStart) / windowSpan));
        const smoothT = localT * localT * (3 - 2 * localT);
        const target = BASE_OPACITY + (1 - BASE_OPACITY) * smoothT;

        const diff = target - currentOpacities[i];
        if (Math.abs(diff) > 0.002) {
          currentOpacities[i] += diff * damp;
          needsNextFrame = true;
        } else {
          currentOpacities[i] = target;
        }

        const val = currentOpacities[i];
        if (Math.abs(val - writtenOpacities[i]) > 0.001) {
          el.style.opacity = val.toFixed(3);
          writtenOpacities[i] = val;
        }
      }

      if (needsNextFrame) {
        rafId = window.requestAnimationFrame(tickWords);
      }
    };

    const scheduleUpdate = () => {
      if (!rafId) {
        lastNow = performance.now();
        rafId = window.requestAnimationFrame(tickWords);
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

    tickWords(performance.now());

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
      className="ll-section-seam ll-section-pad relative w-full bg-black text-white"
    >
      <div className="ll-container relative z-10">
        {/* Primary Architectural Manifesto Card */}
        <div
          onPointerMove={handleGlassPointerMove}
          className="apple-liquid-glass group/philo relative rounded-[28px] p-6 sm:rounded-[34px] sm:p-10 lg:p-14 xl:p-16"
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
            {/* Left Editorial Index */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.8, ease: EASE }}
              className="relative flex flex-col justify-between pb-6 lg:col-span-3 lg:pr-8 lg:pb-0"
            >
              <div>
                <span className="ll-remarkable-text block font-heading text-[2.5rem] italic leading-none sm:text-[3rem]">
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

              <p className="mt-5 font-body text-[14.5px] leading-relaxed text-white/80 lg:mt-8">
                Calm craft, honest words, and fast websites built to hold attention.
              </p>

              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-[#74B1E2]/35 via-white/10 to-transparent lg:inset-x-auto lg:inset-y-0 lg:right-0 lg:h-auto lg:w-px lg:bg-gradient-to-b lg:from-transparent lg:via-[#74B1E2]/30 lg:to-transparent"
              />
            </motion.div>

            {/* Right Monumental Statement */}
            <div className="lg:col-span-9 lg:pl-2">
              <h2
                id="philosophy-heading"
                className="font-heading text-[clamp(2rem,min(4.7vw,6.8dvh),4.45rem)] font-normal leading-[1.08] tracking-[-0.015em] text-[#FBF9F5] [text-wrap:balance]"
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
                          opacity: prefersReducedMotion ? 1 : BASE_OPACITY,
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
                className="relative mt-8 flex w-full flex-wrap items-center justify-between gap-3 pt-5 sm:mt-12 sm:pt-6"
              >
                <motion.span
                  aria-hidden="true"
                  initial={prefersReducedMotion ? false : { scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.9, delay: 0.1, ease: EASE }}
                  className="pointer-events-none absolute inset-x-0 top-0 h-px origin-left bg-gradient-to-r from-[#74B1E2]/35 via-white/10 to-transparent"
                />
                <p className="font-space-mono text-[11px] font-normal tracking-[0.16em] uppercase text-white/76">
                  Tesselo <span aria-hidden="true" className="mx-1.5 text-[#94CAF2]">·</span> Ahmedabad{' '}
                  <span aria-hidden="true" className="mx-1.5 text-[#94CAF2]">·</span> Serving teams globally
                </p>
                <span
                  aria-hidden="true"
                  className="ll-remarkable-text hidden font-heading text-[21px] italic sm:inline"
                >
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
