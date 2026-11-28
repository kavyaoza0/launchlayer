import { Fragment, useEffect, useRef } from 'react';

const STATEMENT =
  "We don't just put pages online. We shape how people feel when they meet your work, remember your name, and reach out.";

const STATEMENT_WORDS = STATEMENT.split(' ');
const BASE_OPACITY = 0.34;

export function PhilosophyRevealSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const wordRefs = useRef<(HTMLSpanElement | null)[]>([]);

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
      className="ll-section-seam relative w-full bg-black pt-16 pb-20 text-white sm:pt-28 sm:pb-28 md:pt-32 md:pb-32"
    >
      {/* Soft warm champagne ambient glow behind philosophy statement (pure radial falloff, zero GPU blur pass) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-1/2 top-1/2 h-[520px] w-[1040px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(248,236,216,0.075)_0%,rgba(255,255,255,0.02)_42%,transparent_72%)]" />
      </div>

      {/* Whisper-light feathered vertical architectural hairlines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14"
      >
        <div className="grid h-full grid-cols-4 [mask-image:linear-gradient(to_bottom,transparent,black_22%,black_78%,transparent)]">
          <div className="border-x border-white/[0.045]" />
          <div className="border-r border-white/[0.045]" />
          <div className="border-r border-white/[0.045]" />
          <div className="border-r border-white/[0.045]" />
        </div>
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-14">
        <div className="grid grid-cols-4">
          <div className="col-span-4 mx-auto flex w-full max-w-[1180px] flex-col items-center text-center md:items-start md:text-left">
            <p className="mb-6 flex items-center justify-center gap-3 font-space-mono text-[11px] font-normal tracking-[0.18em] uppercase text-[#E8DAC2]/80 md:mb-7 md:justify-start">
              <span aria-hidden="true" className="hidden h-px w-9 bg-gradient-to-r from-[#E8DAC2]/70 to-transparent md:inline-block" />
              A thoughtful way to build online
            </p>

            <h2
              id="philosophy-heading"
              className="font-heading text-[clamp(1.85rem,min(4.8vw,6.5dvh),4.35rem)] font-normal leading-[1.1] tracking-[-0.015em] text-[#FBF9F5] [text-wrap:balance]"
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
                      className="will-change-[opacity]"
                    >
                      {word}
                    </span>
                    {index < STATEMENT_WORDS.length - 1 ? ' ' : null}
                  </Fragment>
                ))}
              </span>
            </h2>

            <div className="relative mt-10 flex w-full items-center justify-between border-t border-white/[0.1] pt-5 md:mt-12 md:pt-6">
              <p className="font-space-mono text-[11px] font-normal tracking-[0.18em] uppercase text-white/65">
                Tesselo · What drives our work
              </p>
              <span aria-hidden="true" className="hidden font-heading text-base italic text-[#E8DAC2]/65 sm:inline">
                Crafted for real people
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
