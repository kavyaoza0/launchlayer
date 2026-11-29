import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { useScrollToTraverse } from '../hooks/useScrollToTraverse';
import type { EnquiryTopic } from './Navbar';
import {
  Card01Discovery,
  Card02Direction,
  Card03DesignBuild,
  Card04AccessibilityLaunch,
  Card05Investment,
} from './editorial-carousel/EditorialCards';

interface StudioEditorialCarouselProps {
  onOpenEnquiry: (topic?: EnquiryTopic, tierId?: string) => void;
  requestedSlide?: { index: number; nonce: number } | null;
}

const STAGES = [
  {
    num: '01',
    badge: 'Day 1',
    title: 'Start with a quick hello',
    description:
      'Pick a start date and tell us what you do, who you want to reach, and the feel you are going for.',
  },
  {
    num: '02',
    badge: '2 to 5 days',
    title: 'Shape the pages & words',
    description:
      'We plan out each page, write clear words your visitors actually enjoy reading, and share custom looks.',
  },
  {
    num: '03',
    badge: '1 to 3 weeks',
    title: 'Design & build by hand',
    description:
      'Clean lettering, smooth motion, and dependable code that feels right at home on phones and desktops.',
  },
  {
    num: '04',
    badge: '1 to 2 days',
    title: 'Check everything & go live',
    description:
      'We check readability, speed, and keyboard access, hook up your domain, and stay on hand for 15 days.',
  },
  {
    num: '05',
    badge: 'Clear pricing',
    title: 'Honest prices & timelines',
    description:
      'Simple one-time rates with no surprises—whether you need a focused one-page site or a full online shop.',
  },
] as const;

const TOTAL_STAGES = STAGES.length;
const EASE = [0.16, 1, 0.3, 1] as const;

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

export function StudioEditorialCarousel({
  onOpenEnquiry,
  requestedSlide,
}: StudioEditorialCarouselProps) {
  const headerInnerRef = useRef<HTMLDivElement | null>(null);
  const localTrackRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);
  const rimRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const metricsRef = useRef({ contentLeft: 0, maxTravel: 0 });
  const prefersReducedMotionRef = useRef(false);
  const isCoarseOrMobileRef = useRef(false);
  const [isSectionVisible, setIsSectionVisible] = useState(false);
  const [isMobileViewport, setIsMobileViewport] = useState(false);

  // Pure compositor frame updates with zero synchronous layout reads (getComputedStyle cached via ResizeObserver)
  const handleTrackProgress = useCallback((progress: number) => {
    const track = localTrackRef.current;
    if (!track) return;

    const { contentLeft, maxTravel } = metricsRef.current;
    const t = progress / Math.max(TOTAL_STAGES - 1, 1);
    const tx = contentLeft - t * maxTravel;
    track.style.transform = `translate3d(${tx.toFixed(2)}px, 0, 0)`;

    const reduced = prefersReducedMotionRef.current;
    const isMobile = isCoarseOrMobileRef.current;
    for (let i = 0; i < TOTAL_STAGES; i++) {
      const card = cardRefs.current[i];
      if (!card) continue;

      const dist = i - progress;
      const focus = clamp(1 - Math.abs(dist), 0, 1);
      // Smoothstep easing for continuous velvety card focus entrance & exit
      const smoothFocus = focus * focus * (3 - 2 * focus);

      if (reduced) {
        card.style.transform = 'none';
        card.style.opacity = '1';
      } else if (isMobile) {
        const scale = 0.96 + 0.04 * smoothFocus;
        const opacity = 0.5 + 0.5 * smoothFocus;
        card.style.transform = `scale3d(${scale.toFixed(4)}, ${scale.toFixed(4)}, 1)`;
        card.style.opacity = opacity.toFixed(3);
      } else {
        const scale = 0.945 + 0.055 * smoothFocus;
        const rotateY = clamp(dist * -4.2, -5.5, 5.5);
        const opacity = 0.44 + 0.56 * smoothFocus;
        card.style.transform = `scale3d(${scale.toFixed(4)}, ${scale.toFixed(4)}, 1) rotateY(${rotateY.toFixed(2)}deg)`;
        card.style.opacity = opacity.toFixed(3);
      }

      const rim = rimRefs.current[i];
      if (rim) {
        rim.style.opacity = smoothFocus.toFixed(3);
      }
    }
  }, []);

  const {
    sectionRef,
    trackRef,
    progressBarRef,
    currentProgressRef,
    activeSlide,
    prefersReducedMotion,
    announceMode,
    scrollToSlide,
    setDragging,
  } = useScrollToTraverse({
    totalSlides: TOTAL_STAGES,
    onProgress: handleTrackProgress,
  });

  prefersReducedMotionRef.current = prefersReducedMotion;

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px), (pointer: coarse)');
    const syncDeviceTier = () => {
      const mobile = mq.matches;
      isCoarseOrMobileRef.current = mobile;
      setIsMobileViewport(mobile);
    };
    syncDeviceTier();
    mq.addEventListener('change', syncDeviceTier);
    return () => mq.removeEventListener('change', syncDeviceTier);
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const observer = new IntersectionObserver(
      (entries) => {
        setIsSectionVisible(Boolean(entries[0]?.isIntersecting));
      },
      { threshold: 0.01 }
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, [sectionRef]);

  // Measure header/track bounds only on mount & resize so animation frames never trigger reflow
  useEffect(() => {
    const measure = () => {
      const track = trackRef.current;
      const header = headerInnerRef.current;
      if (!track || !header) return;

      const headerRect = header.getBoundingClientRect();
      const styles = window.getComputedStyle(header);
      const padLeft = parseFloat(styles.paddingLeft) || 0;
      const padRight = parseFloat(styles.paddingRight) || 0;
      const contentWidth = Math.max(1, headerRect.width - padLeft - padRight);

      metricsRef.current = {
        contentLeft: headerRect.left + padLeft,
        maxTravel: Math.max(0, track.scrollWidth - contentWidth),
      };

      handleTrackProgress(currentProgressRef.current);
    };

    measure();
    window.addEventListener('resize', measure, { passive: true });
    const ro =
      typeof ResizeObserver !== 'undefined' ? new ResizeObserver(() => measure()) : null;
    if (ro && headerInnerRef.current) ro.observe(headerInnerRef.current);
    if (ro && trackRef.current) ro.observe(trackRef.current);

    return () => {
      window.removeEventListener('resize', measure);
      ro?.disconnect();
    };
  }, [currentProgressRef, handleTrackProgress, trackRef]);

  // Drag + inertial flick state
  const dragRef = useRef({
    active: false,
    startX: 0,
    startY: 0,
    lastX: 0,
    lastTime: 0,
    velocityPxPerMs: 0,
    lockedAxis: null as 'x' | 'y' | null,
    inertiaRaf: 0,
  });

  useEffect(() => {
    if (!requestedSlide) return;
    const clamped = clamp(requestedSlide.index, 0, TOTAL_STAGES - 1);
    scrollToSlide(clamped);
  }, [requestedSlide, scrollToSlide]);

  const stopInertia = useCallback(() => {
    if (dragRef.current.inertiaRaf) {
      window.cancelAnimationFrame(dragRef.current.inertiaRaf);
      dragRef.current.inertiaRaf = 0;
    }
  }, []);

  // Global drag tracking so horizontal dragging stays silky even if cursor leaves track bounds
  useEffect(() => {
    const onPointerMove = (e: PointerEvent) => {
      const d = dragRef.current;
      if (!d.active) return;

      const dx = e.clientX - d.startX;
      const dy = e.clientY - d.startY;

      if (!d.lockedAxis) {
        if (Math.abs(dx) < 5 && Math.abs(dy) < 5) return;
        d.lockedAxis = Math.abs(dx) >= Math.abs(dy) ? 'x' : 'y';
        if (d.lockedAxis === 'y') {
          d.active = false;
          setDragging(false);
          return;
        }
      }

      const now = performance.now();
      const dt = Math.max(1, now - d.lastTime);
      const stepDx = e.clientX - d.lastX;
      d.velocityPxPerMs = d.velocityPxPerMs * 0.55 + (stepDx / dt) * 0.45;
      d.lastX = e.clientX;
      d.lastTime = now;

      window.scrollBy({ top: -stepDx * 1.4, behavior: 'auto' });
    };

    const finishDrag = () => {
      const d = dragRef.current;
      if (!d.active) return;
      d.active = false;
      setDragging(false);

      // Gentle inertial release glide when user flicks horizontally
      let v = clamp(d.velocityPxPerMs * 18, -36, 36);
      if (Math.abs(v) > 1.2 && d.lockedAxis === 'x' && !prefersReducedMotionRef.current) {
        const glide = () => {
          v *= 0.91;
          if (Math.abs(v) < 0.35) {
            d.inertiaRaf = 0;
            return;
          }
          window.scrollBy({ top: -v, behavior: 'auto' });
          d.inertiaRaf = window.requestAnimationFrame(glide);
        };
        stopInertia();
        d.inertiaRaf = window.requestAnimationFrame(glide);
      }
      d.lockedAxis = null;
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerup', finishDrag, { passive: true });
    window.addEventListener('pointercancel', finishDrag, { passive: true });

    return () => {
      stopInertia();
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', finishDrag);
      window.removeEventListener('pointercancel', finishDrag);
    };
  }, [setDragging, stopInertia]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      if (activeSlide < TOTAL_STAGES - 1) scrollToSlide(activeSlide + 1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      if (activeSlide > 0) scrollToSlide(activeSlide - 1);
    } else if (e.key === 'Home') {
      e.preventDefault();
      scrollToSlide(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      scrollToSlide(TOTAL_STAGES - 1);
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    stopInertia();
    dragRef.current = {
      active: true,
      startX: e.clientX,
      startY: e.clientY,
      lastX: e.clientX,
      lastTime: performance.now(),
      velocityPxPerMs: 0,
      lockedAxis: null,
      inertiaRaf: 0,
    };
    setDragging(true);
  };

  const handleCardSpotlightMove = (e: React.PointerEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  return (
    <section
      id="presentation"
      ref={sectionRef}
      role="region"
      aria-roledescription="carousel"
      aria-labelledby="better-seen-heading"
      className="ll-section-seam relative w-full bg-black font-body text-white"
      style={{ height: '340dvh' }}
    >
      {/* Screen-reader live region */}
      <div className="sr-only" aria-live={announceMode} aria-atomic="true">
        Stage {activeSlide + 1} of {TOTAL_STAGES}: {STAGES[activeSlide].title} —{' '}
        {STAGES[activeSlide].description}
      </div>

      {/* Spacious Full-Viewport Sticky Showcase */}
      <div className="sticky top-0 flex min-h-dvh w-full flex-col justify-between overflow-x-clip bg-black">

        {/* Generous Top Editorial Header (with sticky header clearance) */}
        <div
          ref={headerInnerRef}
          className="relative z-10 mx-auto w-full max-w-[1440px] shrink-0 px-5 pt-20 pb-2 sm:px-8 sm:pt-24 sm:pb-3 lg:px-14 lg:pt-24 lg:pb-3 [@media(max-height:660px)]:pt-16 [@media(max-height:600px)]:pb-1.5"
        >
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: EASE }}
            className="flex flex-wrap items-end justify-between gap-4"
          >
            <div>
              <p className="mb-1.5 flex items-center gap-2 font-space-mono text-[10px] tracking-[0.2em] uppercase text-[#74B1E2] sm:text-[10.5px] [@media(max-height:600px)]:mb-1">
                <span>From first hello to launch day</span>
              </p>

              <div className="flex items-baseline gap-2.5 sm:gap-3">
                <h2
                  id="better-seen-heading"
                  className="font-heading text-[clamp(1.85rem,min(4.1vw,5.9dvh),3.6rem)] font-normal leading-[0.95] tracking-tight text-[#F5F8FF]"
                >
                  A better way <span className="ll-remarkable-text italic">to be seen</span>.
                </h2>

                <div
                  aria-hidden="true"
                  className="relative inline-flex h-[1.2em] items-center overflow-hidden font-space-mono text-[12.5px] font-medium text-[#74B1E2] tabular-nums sm:text-[13px]"
                >
                  <span>(</span>
                  <AnimatePresence mode="popLayout" initial={false}>
                    <motion.span
                      key={activeSlide}
                      initial={prefersReducedMotion ? false : { y: 10, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={prefersReducedMotion ? undefined : { y: -10, opacity: 0 }}
                      transition={{ duration: 0.18, ease: EASE }}
                      className="inline-block"
                    >
                      0{activeSlide + 1}
                    </motion.span>
                  </AnimatePresence>
                  <span>)</span>
                </div>
              </div>

              <p className="mt-1.5 max-w-[54ch] text-[13px] leading-[1.55] text-white/80 sm:mt-2 sm:text-[14px] [@media(max-height:580px)]:hidden">
                Five calm steps from your first message to going live—built with clear words,
                thoughtful craft, and care for every visitor.
              </p>
            </div>

            <span className="hidden font-space-mono text-[11px] tracking-[0.16em] uppercase text-white/65 md:inline">
              Scroll or drag
            </span>
          </motion.div>
        </div>

        {/* Spacious Horizontal Liquid-Glass Card Deck */}
        <div
          tabIndex={0}
          aria-label="Studio process stages carousel. Scroll, drag horizontally, or press left and right arrow keys to move between cards."
          onKeyDown={handleKeyDown}
          onPointerDown={handlePointerDown}
          className="relative z-10 flex w-full flex-1 cursor-grab active:cursor-grabbing items-center overflow-x-clip overflow-y-visible py-2 sm:py-3 touch-pan-y select-none [perspective:1600px] focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white/75"
        >
          <div
            aria-hidden="true"
            className="ll-ambient-bloom pointer-events-none absolute left-1/2 top-1/2 z-0 h-[78%] w-[min(92vw,960px)] -translate-x-1/2 -translate-y-1/2 blur-3xl"
          />
          <div
            ref={(el) => {
              trackRef.current = el;
              localTrackRef.current = el;
            }}
            className="flex items-stretch gap-4 will-change-transform sm:gap-7 lg:gap-8"
          >
            {STAGES.map((stage, idx) => {
              const isActive = activeSlide === idx;

              return (
                <article
                  key={stage.num}
                  ref={(el) => {
                    cardRefs.current[idx] = el;
                  }}
                  id={`carousel-panel-${idx}`}
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`Stage ${stage.num} of 0${TOTAL_STAGES}: ${stage.title}`}
                  onPointerMove={handleCardSpotlightMove}
                  onClick={() => {
                    if (!isActive) scrollToSlide(idx);
                  }}
                  className={`apple-liquid-glass group/card relative flex min-h-[350px] w-[86vw] shrink-0 flex-col justify-between rounded-[32px] transition-shadow duration-300 ease-out sm:min-h-[395px] sm:w-[68vw] sm:rounded-[36px] md:w-[54vw] md:will-change-[transform,opacity] lg:w-[44vw] max-w-[560px] ${
                    isActive
                      ? 'shadow-[0_32px_88px_rgba(0,0,0,0.88),0_0_48px_rgba(116,177,226,0.32),inset_0_1.5px_1px_rgba(220,233,249,0.56)]'
                      : 'shadow-[0_16px_42px_rgba(0,0,0,0.72),0_0_24px_rgba(116,177,226,0.14)] cursor-pointer'
                  }`}
                >
                  {/* Apple Liquid Glass Convex Optical Sheen */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 z-10 rounded-[inherit] bg-[linear-gradient(166deg,rgba(220,233,249,0.15)_0%,rgba(116,177,226,0.05)_26%,transparent_54%,rgba(116,177,226,0.07)_100%)]"
                  />

                  {/* Top Curved Specular Glass Catchlight */}
                  <span
                    ref={(el) => {
                      rimRefs.current[idx] = el;
                    }}
                    aria-hidden="true"
                    style={{ opacity: idx === 0 ? 1 : 0 }}
                    className="pointer-events-none absolute inset-x-10 top-0 z-30 h-[1.5px] rounded-full bg-gradient-to-r from-transparent via-[#74B1E2] to-transparent shadow-[0_0_14px_rgba(116,177,226,0.72)]"
                  />

                  {/* Interactive Liquid Specular Reflection Following Cursor (Desktop Active Card) */}
                  {isActive && !prefersReducedMotion && !isMobileViewport && (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-300 group-hover/card:opacity-100"
                      style={{
                        background:
                          'radial-gradient(360px circle at var(--mx, 50%) var(--my, 35%), rgba(116,177,226,0.18), transparent 68%)',
                      }}
                    />
                  )}

                  {/* Top Editorial Copy Chamber */}
                  <div className="relative z-20 flex shrink-0 flex-col gap-2 px-4 pt-4 pb-3 sm:gap-2.5 sm:px-6 sm:pt-5 sm:pb-3.5 [@media(max-height:540px)]:gap-1 [@media(max-height:540px)]:py-2.5">
                    <div className="flex items-baseline justify-between gap-4 border-b border-white/[0.08] pb-2">
                      <span
                        className={`inline-flex items-center gap-2 font-heading text-[20px] italic leading-none transition-colors duration-300 sm:text-[22px] ${
                          isActive ? 'll-remarkable-text' : 'text-white/50'
                        }`}
                      >
                        <span>{stage.num}</span>
                      </span>

                      <span className="font-space-mono text-[10px] tracking-[0.16em] uppercase text-[#74B1E2]">
                        {stage.badge}
                      </span>
                    </div>

                    <div>
                      <h3 className="font-heading text-[1.6rem] font-normal leading-none tracking-tight text-white sm:text-[1.95rem] [@media(max-height:540px)]:text-[1.35rem]">
                        {stage.title}
                      </h3>
                      <p className="mt-1.5 max-w-[44ch] text-[12.5px] leading-[1.48] text-white/82 sm:mt-2 sm:text-[13.5px] [@media(max-height:540px)]:hidden">
                        {stage.description}
                      </p>
                    </div>
                  </div>

                  {/* Bottom Inset Concentric Glass Chamber (r_inner = r_outer - padding) */}
                  <div className="ll-glass-chamber relative z-20 mx-2.5 mb-2.5 min-h-0 flex-1 overflow-hidden rounded-[22px] px-3.5 py-3 sm:mx-3 sm:mb-3 sm:rounded-[24px] sm:px-5 sm:py-3.5 [@media(max-height:540px)]:py-2">
                    <div className="relative z-10 h-full">
                      {idx === 0 && (
                        <Card01Discovery
                          isActive={isActive}
                          isVisible={isSectionVisible}
                          prefersReducedMotion={prefersReducedMotion}
                          onRequestFocus={() => {
                            if (!isActive) scrollToSlide(idx);
                          }}
                        />
                      )}
                      {idx === 1 && (
                        <Card02Direction
                          isActive={isActive}
                          isVisible={isSectionVisible}
                          prefersReducedMotion={prefersReducedMotion}
                          onRequestFocus={() => {
                            if (!isActive) scrollToSlide(idx);
                          }}
                        />
                      )}
                      {idx === 2 && (
                        <Card03DesignBuild
                          isActive={isActive}
                          isVisible={isSectionVisible}
                          prefersReducedMotion={prefersReducedMotion}
                          onRequestFocus={() => {
                            if (!isActive) scrollToSlide(idx);
                          }}
                        />
                      )}
                      {idx === 3 && (
                        <Card04AccessibilityLaunch
                          isActive={isActive}
                          isVisible={isSectionVisible}
                          prefersReducedMotion={prefersReducedMotion}
                          onRequestFocus={() => {
                            if (!isActive) scrollToSlide(idx);
                          }}
                        />
                      )}
                      {idx === 4 && (
                        <Card05Investment
                          isActive={isActive}
                          isVisible={isSectionVisible}
                          prefersReducedMotion={prefersReducedMotion}
                          onRequestFocus={() => {
                            if (!isActive) scrollToSlide(idx);
                          }}
                          onSelectPricing={(tierId) => onOpenEnquiry('Pricing', tierId)}
                        />
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* Floating Apple Liquid-Glass Progress Dock */}
        <div className="relative z-10 mx-auto flex w-full max-w-[1440px] shrink-0 flex-col items-center px-5 pt-2 pb-[max(1.25rem,calc(env(safe-area-inset-bottom)+14px))] sm:px-8 sm:pt-2.5 sm:pb-6 lg:px-14">
          <div className="apple-liquid-pill flex w-full max-w-[780px] items-center gap-3.5 rounded-full px-4 py-2 sm:gap-5 sm:px-5 sm:py-2.5">
            <span className="shrink-0 font-space-mono text-[11px] tracking-[0.12em] text-[#74B1E2] tabular-nums sm:text-[11.5px]">
              {STAGES[activeSlide].num} <span className="text-white/50">/ 0{TOTAL_STAGES}</span>
            </span>

            {/* Continuous Recessed Progress Groove */}
            <div className="relative h-[2.5px] flex-1 overflow-hidden rounded-full bg-white/14">
              <div
                ref={progressBarRef}
                className="h-full w-full origin-left rounded-full bg-gradient-to-r from-[#74B1E2] to-[#F0F6FF] shadow-[0_0_14px_rgba(116,177,226,0.68)] will-change-transform"
                style={{ transform: `scaleX(${(1 / TOTAL_STAGES).toFixed(4)})` }}
              />
            </div>

            {/* Interactive Stage Quick-Jump Dots */}
            <div className="hidden items-center gap-1 sm:flex" role="tablist" aria-label="Jump to stage">
              {STAGES.map((stage, sIdx) => {
                const selected = activeSlide === sIdx;
                return (
                  <button
                    key={stage.num}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    aria-label={`Stage ${stage.num}: ${stage.title}`}
                    onClick={() => scrollToSlide(sIdx)}
                    className={`flex h-7 w-7 items-center justify-center rounded-full font-space-mono text-[10px] transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                      selected
                        ? 'bg-[#F0F6FF] text-[#071122] font-medium shadow-[0_0_14px_rgba(116,177,226,0.45)]'
                        : 'text-white/60 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    {sIdx + 1}
                  </button>
                );
              })}
            </div>

            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span
                key={activeSlide}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, y: -4 }}
                transition={{ duration: 0.18, ease: EASE }}
                className="inline max-w-[140px] truncate pr-1 font-body text-[12px] font-medium text-white/95 sm:max-w-[190px] sm:pr-1 sm:text-[13px]"
              >
                {STAGES[activeSlide].title}
              </motion.span>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
